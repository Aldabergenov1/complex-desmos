// AST -> GLSL and a library of complex functions for the shader (float32).
// Scene parameters are passed as uniforms, so a slider does not trigger recompilation.
import { FUNCTIONS } from './complex.js';
import { T } from './i18n.js';

const f32 = (x) => {
  const s = String(Math.fround(x));
  return /[.e]/.test(s) ? s : s + '.0';
};
const vec = (v) => `vec2(${f32(v[0])}, ${f32(v[1])})`;

function integerValue(n) {
  if (n.k === 'neg') { const v = integerValue(n.a); return v === null ? null : -v; }
  return n.k === 'num' && n.v[1] === 0 && Number.isInteger(n.v[0]) && Math.abs(n.v[0]) <= 64 ? n.v[0] : null;
}

/** Returns { source, uniforms: [{ glsl, value }] }; source defines vec2 F(vec2 z). */
export function emitFunction(item, byName, constant) {
  if (item.params.length !== 1) throw new Error(T`На плоскости рисуются функции одной переменной`);
  const uniforms = new Map(), functions = new Map(), code = [];

  const emit = (n, scope) => {
    switch (n.k) {
      case 'num': return vec(n.v);
      case 'neg': return `(-${emit(n.a, scope)})`;
      case 'var': {
        if (scope.includes(n.name)) return `p${scope.indexOf(n.name)}`;
        if (!uniforms.has(n.name)) uniforms.set(n.name, { glsl: `u_c${uniforms.size}`, value: constant(n.name) });
        return uniforms.get(n.name).glsl;
      }
      case 'op': {
        const a = emit(n.a, scope);
        if (n.op === '^') {
          const k = integerValue(n.b);
          if (k !== null) return `cpowi(${a}, ${k})`;
        }
        const b = emit(n.b, scope);
        if (n.op === '+' || n.op === '-') return `(${a} ${n.op} ${b})`;
        return `${{ '*': 'cmul', '/': 'cdiv', '^': 'cpow' }[n.op]}(${a}, ${b})`;
      }
      case 'call': {
        const args = n.args.map((a) => emit(a, scope)).join(', ');
        if (n.name in FUNCTIONS) return `c${n.name === 'log' ? 'ln' : n.name}(${args})`;
        return `${define(byName.get(n.name))}(${args})`;
      }
      default: throw new Error(T`Интеграл с параметром z пока не рисуется, только считается в точке`);
    }
  };

  const define = (it) => {
    if (functions.has(it)) return functions.get(it);
    const name = `fn${functions.size}`;
    functions.set(it, name);
    const body = emit(it.ast, it.params);
    code.push(`vec2 ${name}(${it.params.map((_, k) => `vec2 p${k}`).join(', ')}) { return ${body}; }`);
    return name;
  };

  const main = define(item);
  const list = [...uniforms.values()];
  return {
    source: [...list.map((u) => `uniform vec2 ${u.glsl};`), ...code, `vec2 F(vec2 z) { return ${main}(z); }`].join('\n'),
    uniforms: list,
  };
}

export const LIBRARY = `
const float PI = 3.14159265358979;
vec2 cmul(vec2 a, vec2 b) { return vec2(a.x*b.x - a.y*b.y, a.x*b.y + a.y*b.x); }
vec2 cdiv(vec2 a, vec2 b) {
  float m = max(abs(b.x), abs(b.y));
  vec2 q = b / m;
  return vec2(a.x*q.x + a.y*q.y, a.y*q.x - a.x*q.y) / (dot(q, q) * m);
}
float cmod(vec2 z) { float m = max(abs(z.x), abs(z.y)); return m == 0.0 ? 0.0 : m * length(z / m); }
float carg1(vec2 z) { return z.x == 0.0 && z.y == 0.0 ? 0.0 : atan(z.y, z.x); }
vec2 cexp(vec2 z) { return exp(min(z.x, 88.0)) * vec2(cos(z.y), sin(z.y)); }
vec2 cln(vec2 z) { return vec2(log(cmod(z)), carg1(z)); }
vec2 csqrt(vec2 z) {
  float r = cmod(z);
  if (r == 0.0) return vec2(0.0);
  float w = sqrt(0.5 * (r + abs(z.x)));
  return z.x >= 0.0 ? vec2(w, z.y / (2.0*w)) : vec2(abs(z.y) / (2.0*w), z.y >= 0.0 ? w : -w);
}
vec2 cpowi(vec2 z, int n) {
  vec2 r = vec2(1.0, 0.0), b = z;
  int k = abs(n);
  for (int i = 0; i < 7; i++) {
    if ((k & 1) == 1) r = cmul(r, b);
    k >>= 1;
    if (k == 0) break;
    b = cmul(b, b);
  }
  return n < 0 ? cdiv(vec2(1.0, 0.0), r) : r;
}
vec2 cpow(vec2 z, vec2 w) {
  if (z.x == 0.0 && z.y == 0.0) return vec2(0.0);
  return cexp(cmul(w, cln(z)));
}
vec2 ch_sh(float y) { y = clamp(y, -80.0, 80.0); return vec2(cosh(y), abs(y) < 1e-3 ? y : sinh(y)); }
vec2 csin(vec2 z) { vec2 h = ch_sh(z.y); return vec2(sin(z.x)*h.x, cos(z.x)*h.y); }
vec2 ccos(vec2 z) { vec2 h = ch_sh(z.y); return vec2(cos(z.x)*h.x, -sin(z.x)*h.y); }
vec2 csinh(vec2 z) { vec2 h = ch_sh(z.x); return vec2(h.y*cos(z.y), h.x*sin(z.y)); }
vec2 ccosh(vec2 z) { vec2 h = ch_sh(z.x); return vec2(h.x*cos(z.y), h.y*sin(z.y)); }
vec2 ctan(vec2 z) { return cdiv(csin(z), ccos(z)); }
vec2 ctanh(vec2 z) { return cdiv(csinh(z), ccosh(z)); }
vec2 casin(vec2 z) {
  vec2 w = cln(vec2(-z.y, z.x) + csqrt(vec2(1.0, 0.0) - cmul(z, z)));
  return vec2(w.y, -w.x);
}
vec2 cacos(vec2 z) { return vec2(0.5*PI, 0.0) - casin(z); }
vec2 catan(vec2 z) {
  vec2 iz = vec2(-z.y, z.x);
  vec2 d = cln(vec2(1.0, 0.0) - iz) - cln(vec2(1.0, 0.0) + iz);
  return 0.5 * vec2(-d.y, d.x);
}
vec2 lanczosSum(vec2 z) {
  vec2 w = z - vec2(1.0, 0.0);
  vec2 x = vec2(1.0, 0.0);
  x += cdiv(vec2(676.5203681, 0.0), w + vec2(1.0, 0.0));
  x += cdiv(vec2(-1259.1392167, 0.0), w + vec2(2.0, 0.0));
  x += cdiv(vec2(771.3234288, 0.0), w + vec2(3.0, 0.0));
  x += cdiv(vec2(-176.6150292, 0.0), w + vec2(4.0, 0.0));
  x += cdiv(vec2(12.5073433, 0.0), w + vec2(5.0, 0.0));
  x += cdiv(vec2(-0.1385711, 0.0), w + vec2(6.0, 0.0));
  return x;
}
vec2 lanczosExponent(vec2 z) {
  vec2 t = z + vec2(6.5, 0.0);
  return cmul(z - vec2(0.5, 0.0), cln(t)) - t;
}
vec2 gammaRight(vec2 z) { return 2.5066282746 * cmul(cexp(lanczosExponent(z)), lanczosSum(z)); }
vec2 cgamma(vec2 z) {
  if (z.x >= 0.5) return gammaRight(z);
  return cdiv(vec2(PI, 0.0), cmul(csin(PI * z), gammaRight(vec2(1.0, 0.0) - z)));
}
vec2 zetaRight(vec2 s) {
  const float N = 28.0;
  vec2 sum = vec2(1.0, 0.0);
  for (float k = 2.0; k < N; k += 1.0) sum += cexp(-s * log(k));
  vec2 last = cexp(-s * log(N));
  sum += cdiv(N * last, s - vec2(1.0, 0.0)) + 0.5 * last;
  vec2 term = cmul(last, s / N);
  sum += term / 12.0;
  term = cmul(term, cmul(s + vec2(1.0, 0.0), s + vec2(2.0, 0.0)) / (N * N));
  sum -= term / 720.0;
  term = cmul(term, cmul(s + vec2(3.0, 0.0), s + vec2(4.0, 0.0)) / (N * N));
  sum += term / 30240.0;
  term = cmul(term, cmul(s + vec2(5.0, 0.0), s + vec2(6.0, 0.0)) / (N * N));
  return sum - term / 1209600.0;
}
vec2 czeta(vec2 s) {
  if (s.x >= 0.0) return zetaRight(s);
  vec2 t = vec2(1.0, 0.0) - s;
  // Gamma and the sine overflow float32 on their own, so all large factors meet in one exponent.
  vec2 a = 0.5 * PI * s;
  float y = abs(a.y), e = exp(-2.0 * y);
  vec2 sine = 0.5 * vec2(sin(a.x) * (1.0 + e), (a.y < 0.0 ? -1.0 : 1.0) * cos(a.x) * (1.0 - e));
  vec2 scale = cexp(s * log(2.0) - t * log(PI) + lanczosExponent(t) + vec2(y, 0.0));
  return 2.5066282746 * cmul(cmul(scale, sine), cmul(lanczosSum(t), zetaRight(t)));
}
vec2 rowSin(vec2 u, out bool far) { far = abs(u.y) > 20.0; return far ? vec2(1.0, 0.0) : csin(u); }
vec2 toCell(vec2 z, inout vec2 t) {
  if (t.y < 0.0) t = -t;
  z -= floor(z.y / t.y + 0.5) * t;
  return vec2(z.x - floor(z.x + 0.5), z.y);
}
vec2 cwp(vec2 z, vec2 t) {
  z = toCell(z, t);
  vec2 sum = vec2(-PI * PI / 3.0, 0.0);
  bool far;
  for (int n = -12; n <= 12; n++) {
    vec2 s = rowSin(PI * (z + float(n) * t), far);
    if (!far) sum += PI * PI * cdiv(vec2(1.0, 0.0), cmul(s, s));
    if (n == 0) continue;
    s = rowSin(PI * float(n) * t, far);
    if (!far) sum -= PI * PI * cdiv(vec2(1.0, 0.0), cmul(s, s));
  }
  return sum;
}
vec2 cdwp(vec2 z, vec2 t) {
  z = toCell(z, t);
  vec2 sum = vec2(0.0);
  bool far;
  for (int n = -12; n <= 12; n++) {
    vec2 u = PI * (z + float(n) * t), s = rowSin(u, far);
    if (!far) sum -= 2.0 * PI * PI * PI * cdiv(ccos(u), cmul(s, cmul(s, s)));
  }
  return sum;
}
vec2 cabs(vec2 z) { return vec2(cmod(z), 0.0); }
vec2 carg(vec2 z) { return vec2(carg1(z), 0.0); }
vec2 cre(vec2 z) { return vec2(z.x, 0.0); }
vec2 cim(vec2 z) { return vec2(z.y, 0.0); }
vec2 cconj(vec2 z) { return vec2(z.x, -z.y); }
`;
