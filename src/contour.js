// Contours and integration along them.
//
// A contour is a list of smooth pieces { z(t), dz(t), s0, s1 }, t in [0,1]; s0..s1 is the fraction of the full length.
// Integrals use adaptive Gauss-Kronrod (7-15). Besides the number, the result contains
// the accumulated values along the contour (the broken line is drawn from them) and the problem points:
//   singular: the contour passes through a pole, the integral diverges;
//   jumps: the integrand is discontinuous on the contour (usually a branch cut).
import { modulus, mul, sub, add } from './complex.js';
import { T } from './i18n.js';

const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

function segmentPiece(a, b) {
  const d = sub(b, a);
  return { z: (t) => lerp(a, b, t), dz: () => d, len: modulus(d) };
}

function arcPiece(c, r, t0, t1) {
  const w = t1 - t0;
  return {
    z: (t) => [c[0] + r * Math.cos(t0 + w * t), c[1] + r * Math.sin(t0 + w * t)],
    dz: (t) => [-r * w * Math.sin(t0 + w * t), r * w * Math.cos(t0 + w * t)],
    len: Math.abs(r * w),
  };
}

function curvePiece(fn, t0, t1) {
  const w = t1 - t0, h = 1e-3;
  const z = (t) => fn([t0 + w * t, 0]);
  const dz = (t) => { // 4th order central difference
    const a = z(t + h), b = z(t - h), c = z(t + 2 * h), d = z(t - 2 * h);
    return [0, 1].map((k) => (8 * (a[k] - b[k]) - (c[k] - d[k])) / (12 * h));
  };
  return { z, dz, len: 1 };
}

/** args: numbers [re,im]; for curve and sums the first argument is a function. */
export function makeContour(type, args) {
  const real = (v, what) => {
    if (Math.abs(v[1]) > 1e-12 || !Number.isFinite(v[0])) throw new Error(T`${what}: нужно вещественное число`);
    return v[0];
  };
  let pieces = [];
  if (type === 'circle') {
    const r = real(args[1], T`Радиус`);
    const turns = args[2] ? real(args[2], T`Число оборотов`) : 1;
    if (r <= 0) throw new Error(T`Радиус должен быть больше нуля`);
    if (turns === 0 || Math.abs(turns) > 50) throw new Error(T`Число оборотов: от -50 до 50, кроме нуля`);
    const n = Math.ceil(Math.abs(turns) * 4);
    for (let k = 0; k < n; k++) pieces.push(arcPiece(args[0], r, (2 * Math.PI * turns * k) / n, (2 * Math.PI * turns * (k + 1)) / n));
  } else if (type === 'curve') {
    pieces.push(curvePiece(args[0], real(args[1], 't0'), real(args[2], 't1')));
  } else {
    let pts = type === 'polygon' ? [...args, args[0]] : args;
    if (type === 'sums') { // the broken line 0, a(n0), a(n0)+a(n0+1), …
      const from = real(args[1], 'n0'), to = real(args[2], 'n1');
      if (!Number.isInteger(from) || !Number.isInteger(to) || to < from || to - from > 500) throw new Error(T`Номера слагаемых: целые, не больше 500 штук`);
      pts = [[0, 0]];
      for (let n = from; n <= to; n++) pts.push(add(pts.at(-1), args[0]([n, 0])));
    }
    for (let k = 1; k < pts.length; k++) if (modulus(sub(pts[k], pts[k - 1])) > 0) pieces.push(segmentPiece(pts[k - 1], pts[k]));
  }
  if (!pieces.length) throw new Error(T`Контур стянут в точку`);

  const total = pieces.reduce((s, p) => s + p.len, 0);
  let s = 0;
  for (const p of pieces) { p.s0 = s / total; s += p.len; p.s1 = s / total; }
  pieces.at(-1).s1 = 1;

  const start = pieces[0].z(0), end = pieces.at(-1).z(1);
  const at = (u) => {
    const p = pieces.find((q) => u <= q.s1) || pieces.at(-1);
    return p.z(Math.min(1, Math.max(0, (u - p.s0) / (p.s1 - p.s0))));
  };
  const size = Math.max(1e-12, ...Array.from({ length: 9 }, (_, k) => modulus(sub(at(k / 8), start))));
  if (!Number.isFinite(size)) throw new Error(T`Контур уходит в бесконечность`);
  return { type, pieces, at, start, end, closed: modulus(sub(start, end)) < 1e-9 * size };
}

/** Points for drawing. */
export function outline(contour) {
  const pts = [contour.start];
  for (const p of contour.pieces) {
    const n = contour.type === 'circle' ? 40 : contour.type === 'curve' ? 400 : 1;
    for (let k = 1; k <= n; k++) pts.push(p.z(k / n));
  }
  return pts;
}

const XK = [0.9914553711208126, 0.9491079123427585, 0.8648644233597691, 0.7415311855993945, 0.5860872354676911, 0.4058451513773972, 0.2077849550078985, 0];
const WK = [0.0229353220105292, 0.0630920926299786, 0.1047900103222502, 0.1406532597159259, 0.1690047266392679, 0.1903505780647854, 0.2044329400752989, 0.2094821410847278];
const WG = [0, 0.1294849661688697, 0, 0.2797053914892767, 0, 0.3818300505051189, 0, 0.4179591836734694];

function gk15(g, a, b) {
  const c = (a + b) / 2, h = (b - a) / 2;
  const K = [0, 0], G = [0, 0];
  let abs = 0;
  for (let j = 0; j < 8; j++) {
    for (const x of j === 7 ? [c] : [c - h * XK[j], c + h * XK[j]]) {
      const v = g(x);
      K[0] += WK[j] * v[0]; K[1] += WK[j] * v[1];
      G[0] += WG[j] * v[0]; G[1] += WG[j] * v[1];
      abs += WK[j] * modulus(v);
    }
  }
  return { value: [K[0] * h, K[1] * h], err: Math.hypot(K[0] - G[0], K[1] - G[1]) * Math.abs(h), abs: abs * Math.abs(h) };
}

const MAX_DEPTH = 34;       // a leaf is about 4e-13 of the original piece wide
const MAX_EVALS = 80000;
const BASE_LEAVES = 160;    // the broken line has at least this many links

export function integrate(f, contour) {
  const leaves = [{ s: 0, z: contour.start, w: [0, 0] }];
  const singular = [], jumps = [];
  let sum = [0, 0], err = 0, evals = 0, slow = false;

  for (const p of contour.pieces) {
    const g = (t) => { evals++; return mul(f(p.z(t)), p.dz(t)); };
    const accept = (a, b, r) => {
      sum = add(sum, r.value); err += r.err;
      leaves.push({ s: p.s0 + (p.s1 - p.s0) * b, z: p.z(b), w: sum });
    };
    const refine = (a, b, depth) => {
      const r = gk15(g, a, b);
      const finite = Number.isFinite(r.err) && Number.isFinite(r.abs);
      if (finite && r.err <= 1e-12 + 1e-11 * r.abs) {
        if (depth > 18 && jumpInside(f, p, a, b)) addPoint(jumps, p.z((a + b) / 2));
        return accept(a, b, r);
      }
      if (depth >= MAX_DEPTH) {
        // The contribution of a tiny leaf must vanish. If it does not, the integral diverges.
        if (!finite || r.abs > 1e-5) { addPoint(singular, p.z((a + b) / 2)); return accept(a, b, { value: [0, 0], err: 0 }); }
        if (jumpInside(f, p, a, b)) addPoint(jumps, p.z((a + b) / 2));
        return accept(a, b, r);
      }
      if (evals > MAX_EVALS) { slow = true; return accept(a, b, finite ? r : { value: [0, 0], err: 0 }); }
      const c = (a + b) / 2;
      refine(a, c, depth + 1);
      refine(c, b, depth + 1);
    };
    const n = Math.max(1, Math.round(BASE_LEAVES * (p.s1 - p.s0)));
    for (let k = 0; k < n; k++) refine(k / n, (k + 1) / n, 0);
  }
  if (!singular.length) for (const z of boundaryJumps(f, contour, leaves)) addPoint(jumps, z);

  const status = singular.length ? 'singular' : slow ? 'slow' : jumps.length ? 'jump' : 'ok';
  return { value: sum, err, leaves, singular, jumps, status };
}

function addPoint(list, z) {
  if (!list.some((p) => modulus(sub(p, z)) < 1e-6 * (1 + modulus(z)))) list.push(z);
}

// Unlike a steep but smooth stretch, a jump does not shrink under bisection.
function jumpInside(f, p, a, b) {
  const F = (t) => f(p.z(t));
  let fa = F(a), fb = F(b);
  const d0 = modulus(sub(fa, fb));
  if (!(d0 > 1e-6 * (modulus(fa) + modulus(fb)))) return false;
  for (let k = 0; k < 7; k++) {
    const c = (a + b) / 2, fc = F(c);
    if (modulus(sub(fa, fc)) > modulus(sub(fc, fb))) { b = c; fb = fc; } else { a = c; fa = fc; }
  }
  return modulus(sub(fa, fb)) > 0.5 * d0;
}

// A cut may fall exactly on a joint between leaves (for example, z = -1 on the unit circle):
// the quadrature would miss it, so joints are checked separately.
function boundaryJumps(f, contour, leaves) {
  const found = [];
  const test = (before, after, z) => {
    const gap = (h) => {
      const u = f(before(h)), v = f(after(h));
      return [modulus(sub(u, v)), modulus(u) + modulus(v)];
    };
    const [near, scale] = gap(1e-10);
    if (near > 1e-6 * scale && near > 0.5 * gap(1e-7)[0]) found.push(z);
  };
  const ps = contour.pieces;
  ps.forEach((p, k) => {
    const q = ps[k + 1] || (contour.closed ? ps[0] : null);
    if (q) test((h) => p.z(1 - h), (h) => q.z(h), p.z(1));
    for (const leaf of leaves) {
      const t = (leaf.s - p.s0) / (p.s1 - p.s0);
      if (t > 1e-6 && t < 1 - 1e-6) test((h) => p.z(t - h), (h) => p.z(t + h), leaf.z);
    }
  });
  return found;
}

/** Riemann sum of n steps: vertices of the broken line sum f(midpoint) dz. */
export function riemannSum(f, contour, n) {
  const points = [{ z: contour.start, w: [0, 0] }];
  let w = [0, 0];
  for (let k = 0; k < n; k++) {
    const a = contour.at(k / n), b = contour.at((k + 1) / n);
    w = add(w, mul(f(contour.at((k + 0.5) / n)), sub(b, a)));
    points.push({ z: b, w });
  }
  return points;
}
