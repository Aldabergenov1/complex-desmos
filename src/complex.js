// Complex arithmetic in float64. A number is stored as [re, im].
// Principal branches everywhere: ln and sqrt are cut along the negative half-axis, where arg = +pi.

export const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
export const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
export const neg = (a) => [-a[0], -a[1]];
export const modulus = (a) => Math.hypot(a[0], a[1]);
// "+ 0" turns -0 into 0, otherwise a point on the cut lands on its lower edge.
export const phase = (a) => Math.atan2(a[1] + 0, a[0]);

export function div(a, b) {
  const m = Math.max(Math.abs(b[0]), Math.abs(b[1]));
  if (m === 0) return [NaN, NaN];
  if (m === Infinity) return [0, 0];
  const c = b[0] / m, d = b[1] / m, den = (c * c + d * d) * m;
  return [(a[0] * c + a[1] * d) / den, (a[1] * c - a[0] * d) / den];
}

export function exp(z) {
  const r = Math.exp(z[0]);
  return z[1] === 0 ? [r, 0] : [r * Math.cos(z[1]), r * Math.sin(z[1])];
}

export const ln = (z) => [Math.log(modulus(z)), phase(z)];

export function sqrt(z) {
  const r = modulus(z);
  if (r === 0) return [0, 0];
  const w = Math.sqrt((r + Math.abs(z[0])) / 2);
  if (z[0] >= 0) return [w, z[1] / (2 * w)];
  return [Math.abs(z[1]) / (2 * w), z[1] >= 0 ? w : -w];
}

export function powi(z, n) {
  if (n < 0) return div([1, 0], powi(z, -n));
  let result = [1, 0], base = z;
  for (let k = n; k > 0; k = Math.floor(k / 2)) {
    if (k % 2) result = mul(result, base);
    base = mul(base, base);
  }
  return result;
}

export function pow(z, w) {
  if (w[1] === 0 && Number.isInteger(w[0]) && Math.abs(w[0]) <= 1024) return powi(z, w[0]);
  if (z[0] === 0 && z[1] === 0) return w[0] > 0 ? [0, 0] : [NaN, NaN];
  return exp(mul(w, ln(z)));
}

export const sin = (z) => [Math.sin(z[0]) * Math.cosh(z[1]), Math.cos(z[0]) * Math.sinh(z[1])];
export const cos = (z) => [Math.cos(z[0]) * Math.cosh(z[1]), -Math.sin(z[0]) * Math.sinh(z[1])];
export const sinh = (z) => [Math.sinh(z[0]) * Math.cos(z[1]), Math.cosh(z[0]) * Math.sin(z[1])];
export const cosh = (z) => [Math.cosh(z[0]) * Math.cos(z[1]), Math.sinh(z[0]) * Math.sin(z[1])];

export function tan(z) {
  const y = Math.max(-300, Math.min(300, 2 * z[1]));
  const den = Math.cos(2 * z[0]) + Math.cosh(y);
  return den === 0 ? [NaN, NaN] : [Math.sin(2 * z[0]) / den, Math.sinh(y) / den];
}

const mulI = (z) => [-z[1], z[0]];
const divI = (z) => [z[1], -z[0]];
export const tanh = (z) => divI(tan(mulI(z)));

export const asin = (z) => divI(ln(add(mulI(z), sqrt(sub([1, 0], mul(z, z))))));
export const acos = (z) => sub([Math.PI / 2, 0], asin(z));
export function atan(z) {
  const iz = mulI(z);
  const d = sub(ln(sub([1, 0], iz)), ln(add([1, 0], iz)));
  return [-d[1] / 2, d[0] / 2];
}

const LANCZOS = [
  0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313,
  -176.61502916214059, 12.507343278686905, -0.13857109526572012,
  9.9843695780195716e-6, 1.5056327351493116e-7,
];

export function gamma(z) {
  if (z[0] < 0.5) {
    const s = sin([Math.PI * z[0], Math.PI * z[1]]);
    return div([Math.PI, 0], mul(s, gamma(sub([1, 0], z))));
  }
  const w = [z[0] - 1, z[1]];
  let x = [LANCZOS[0], 0];
  for (let k = 1; k < 9; k++) x = add(x, div([LANCZOS[k], 0], [w[0] + k, w[1]]));
  const t = [w[0] + 7.5, w[1]];
  const e = exp(sub(mul([w[0] + 0.5, w[1]], ln(t)), t));
  return mul([Math.sqrt(2 * Math.PI), 0], mul(e, x));
}

// Ratios B_2k / (2k)! of the Euler-Maclaurin formula.
const BERNOULLI = [1 / 12, -1 / 720, 1 / 30240, -1 / 1209600, 1 / 47900160, -691 / 1307674368000, 1 / 74724249600, -3617 / 10670622842880000];

/** Riemann zeta: Euler-Maclaurin for Re s >= 0, the functional equation on the left. */
export function zeta(s) {
  const power = (base, e) => exp([e[0] * Math.log(base), e[1] * Math.log(base)]);
  if (s[0] < 0) {
    const half = sin([Math.PI * s[0] / 2, Math.PI * s[1] / 2]), t = [1 - s[0], -s[1]];
    return mul(mul(power(2, s), power(Math.PI, [s[0] - 1, s[1]])), mul(half, mul(gamma(t), zeta(t))));
  }
  const n = Math.min(2000, 12 + Math.ceil(modulus(s) / 2)), minus = [-s[0], -s[1]];
  let sum = [0, 0];
  for (let k = 1; k < n; k++) sum = add(sum, power(k, minus));
  const last = power(n, minus);
  sum = add(sum, add(div([last[0] * n, last[1] * n], [s[0] - 1, s[1]]), [last[0] / 2, last[1] / 2]));
  let term = mul(last, [s[0] / n, s[1] / n]);
  BERNOULLI.forEach((b, k) => {
    sum = add(sum, [b * term[0], b * term[1]]);
    term = mul(term, mul([(s[0] + 2 * k + 1) / n, s[1] / n], [(s[0] + 2 * k + 2) / n, s[1] / n]));
  });
  return sum;
}

/** Sum over the rows of the lattice 1, T of term(pi (z + n T)); z is first moved next to zero by a period. */
function latticeRows(z, T, term) {
  if (T[1] === 0) return [NaN, NaN];
  const t = T[1] < 0 ? neg(T) : T, m = Math.round(z[1] / t[1]);
  let w = sub(z, [m * t[0], m * t[1]]);
  w = [w[0] - Math.round(w[0]), w[1]];
  let sum = [0, 0];
  for (let n = 0; Math.PI * (n - 0.5) * t[1] < 20 && n < 200; n++) {
    for (const k of n ? [n, -n] : [0]) sum = add(sum, term([Math.PI * (w[0] + k * t[0]), Math.PI * (w[1] + k * t[1])], [Math.PI * k * t[0], Math.PI * k * t[1]], k));
  }
  return sum;
}
const inverseSquare = (u) => { const s = sin(u); return div([Math.PI ** 2, 0], mul(s, s)); };

/** Weierstrass function with periods 1 and T, and its derivative in z. */
export const wp = (z, T) => latticeRows(z, T, (u, at, k) => sub(inverseSquare(u), k ? inverseSquare(at) : [Math.PI ** 2 / 3, 0]));
export const dwp = (z, T) => latticeRows(z, T, (u) => { const s = sin(u); return div(mul([-2 * Math.PI ** 3, 0], cos(u)), mul(s, mul(s, s))); });

/** Number of arguments where it is not one. */
export const ARITY = { wp: 2, dwp: 2 };

export const FUNCTIONS = {
  exp, ln, log: ln, sqrt, sin, cos, tan, sinh, cosh, tanh, asin, acos, atan, gamma, zeta, wp, dwp,
  abs: (z) => [modulus(z), 0],
  arg: (z) => [phase(z), 0],
  re: (z) => [z[0], 0],
  im: (z) => [z[1], 0],
  conj: (z) => [z[0], -z[1] + 0],
};
