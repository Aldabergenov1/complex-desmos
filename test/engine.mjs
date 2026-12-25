// What scenes and answers mean in this course, for test/course.test.mjs.
import assert from 'node:assert/strict';
import { buildScene } from '../src/scene.js';
import { checkAnswer, checkScene } from '../src/answers.js';

export { checkAnswer, checkScene };

const text = (r) => (Array.isArray(r) ? r[0] : r);
export const scene = (rows) => buildScene(rows.map((r, id) => ({ id, text: text(r) })));
export const close = (v, w, msg, eps = 1e-7) => assert.ok(v && Math.hypot(v[0] - w[0], v[1] - w[1]) < eps, `${msg}: ${v} instead of ${w}`);
export const last = (...rows) => { const it = scene(rows).items.at(-1); assert.equal(it.error, undefined, `${rows}: ${it.error}`); return it; };

/** One row that solves each "do" task, by the id of the lesson; it replaces the row with the same left side. */
export const SOLUTIONS = {
  numbers: ['q = -1+i'], portraits: ['f(z) = (z-1-i)(z+2)'], mappings: ['γ = circle(0, 0.5)'], derivative: ['p = 1'],
  logarithm: ['γ = circle(1.5, 1)'], integral: ['γ = circle(0, 1, 2)'], 'cauchy-theorem': ['γ = circle(-1, 0.5)'],
  'cauchy-formula': ['p = i'], laurent: ['n = -4'], residues: ['γ = circle(1, 0.5)'], mobius: ['f(z) = (z-2i)/(z+2i)'], euler: ['c = ln(2)/(2π)+i/2'], geometry: ['c = a+(b-a)exp(πi/3)'], roots: ['c = -2'],
  'exp-cos': ['c = ln(2+sqrt(3))'], series: ['k = sqrt(3)'], inversion: ['r = sqrt(3)'], 'mobius-types': ['m = exp(πi/3)'], winding: ['γ = circle(0, 1.5)'], 'visual-derivatives': ['p = -i/2'], 'critical-points': ['c = i sqrt(3)'],
  curvature: ['q = 1'], continuation: ['c = 1-i'], maximum: ['p = exp(πi/4)'],
  'clever-contours': ['u = π/2'], 'series-sums': ['γ = circle(1.5, 0.8)'], coefficients: ['r = 5'],
  antiderivative: ['b = 0+1i'], multipoles: ['k = -2'], index: ['γ = circle(0, 2)'],
  'vector-field': ['γ = circle(-1, 0.5)'], flows: ['k = 2'], harmonic: ['k = -3'], 'riemann-surfaces': ['γ = circle(0, 2)'], 'two-periods': ['a = 2'], weierstrass: ['T = 0+1i'], 'elliptic-curves': ['p = 1.18799'], 'mittag-leffler': ['k = -1'], saddle: ['h = 2'], fourier: ['w = π'], gamma: ['x = 1.4616'], zeta: ['s = 1.7286'], 'functional-equation': ['w = 14.1347'], primes: ['T = 27'], laplace: ['p = 0+1i'], 'inverse-laplace': ['p = -1/π+2i'], transfer: ['k = ln(20)/sqrt(π^2+ln(20)^2)'], nyquist: ['k = 18'], 'sphere-geometry': ['b = exp(πi/3)'], rotations: ['p = (1+i)/(1+sqrt(3))'], 'hyperbolic-plane': ['c = 1.5'], 'hyperbolic-motions': ['R = sqrt(2-sqrt(3))'], images: ['k = 2.2sin(0.3)'], dirichlet: ['a = i(1+sqrt(2))'], 'riemann-map': ['p = (2.32-sqrt(1.3824))/2'], 'real-integrals': ['f(z) = 1/(z^2+4z+5)'],
};

/** The scene opens without errors and shows the numbers promised in expect (value of a name), expectSame (two rows), expectRow. */
export function testScene(s) {
  const built = scene(s.scene.rows);
  for (const it of built.items) {
    assert.equal(it.error, undefined, `${s.title}: ${it.text}: ${it.error}`);
    if (it.kind === 'func' && it.params.length === 1) built.plot(it);
  }
  if (s.scene.panel === 'sheets') assert.ok(built.sheets(built.items[s.scene.plot ?? 0]).count > 1, `${s.title}: one sheet only`);
  if (['image', 'relief', 'sheets'].includes(s.scene.panel)) assert.notEqual(s.scene.plot, -1, `${s.title}: the panel needs a visible portrait`);
  for (const [name, v] of Object.entries(s.expect || {})) close(built.byName.get(name).value, v, `${s.title}, ${name}`);
  if (s.expectSame) close(built.items[s.expectSame[0]].value, built.items[s.expectSame[1]].value, s.title);
  if (s.expectRow) close(built.items[s.expectRow[0]].value, s.expectRow.slice(1), s.title);
}

/** Recomputes an answer from the "verify:" line: rows separated by " | ", the last one is the answer. */
export function verify(task) {
  if (task.variable) {
    const f = last(`A(z) = ${task.answer}`).fn, g = last(`A(z) = ${task.verify}`).fn;
    for (const z of [[0.4, 0.7], [-0.6, 0.3]]) close(f([z]), g([z]), task.title, 1e-6);
  } else close(last(...task.verify.split(' | ')).value, last(task.answer).value, task.title, 1e-5);
}
