// node --test test/
import test from 'node:test';
import assert from 'node:assert/strict';
import { lift } from '../src/sheets.js';
import { Portrait } from '../src/portrait.js';
import { createHistory } from '../src/history.js';
import { imageOfRegion } from '../src/region.js';
import { buildScene } from '../src/scene.js';
import { riemannSum } from '../src/contour.js';
import * as C from '../src/complex.js';

const scene = (...texts) => buildScene(texts.map((text, id) => ({ id, text })));
const last = (...texts) => scene(...texts).items.at(-1);
const near = (item, re, im, eps = 1e-9) => {
  assert.equal(item.error, undefined, item.error);
  assert.ok(item.value && Math.hypot(item.value[0] - re, item.value[1] - im) < eps, `got ${item.value}, expected ${re}+${im}i`);
};
const PI = Math.PI;

test('precedence and implicit multiplication', () => {
  near(last('-2^2'), -4, 0);
  near(last('2^3^2'), 512, 0);
  near(last('2^-1'), 0.5, 0);
  near(last('2(1+i)i'), -2, 2);
  near(last('a = 2', '3a^2'), 12, 0);
  near(last('|3+4i|'), 5, 0);
  near(last('2|3+4i|+|-1|'), 11, 0);
  near(last('e^(iπ)'), -1, 0);
  near(last('exp(ipi/2)'), 0, 1);
  near(last('(1+i)²'), 0, 2);
  near(last('1/2i'), 0, 0.5);
  near(last('√(-1)'), 0, 1);
  near(last('2e3 + 1'), 2001, 0);
});

test('references between rows in any order', () => {
  near(last('g(w) = f(w)+b', 'f(z) = z^2', 'b = a+1', 'a = 1', 'g(2i)'), -2, 0);
  near(last('f(z,w) = z w', 'f(2, 3i)'), 0, 6);
});

test('row kinds', () => {
  const kinds = scene('', 'f(z)=z', '1/z', 'a=2', 'p=1+2i', 'b=a+1', 'γ=circle(p,a)', '2+2').items.map((x) => x.kind);
  assert.deepEqual(kinds, ['empty', 'func', 'func', 'slider', 'point', 'const', 'contour', 'value']);
});

test('clear error messages', () => {
  const err = (...t) => last(...t).error || '';
  assert.match(err('f(z) = (z'), /скобка/);
  assert.match(err('f(z) = q z'), /«q»/);
  assert.match(err('a = b', 'b = a'), /сам|строке/);
  assert.match(err('f(z) = f(z)+1'), /само на себя/);
  assert.match(err('a = 1', 'a = 2'), /занято/);
  assert.match(err('∮_γ z dz'), /Нет контура/);
  assert.match(err('γ = circle(0,1)', '∮_γ z'), /dz/);
  assert.match(err('γ = circle(0,1)', 'γ + 1'), /контур/);
  assert.match(err('z = 3'), /z занято/);
  assert.match(err('sin z'), /скобки/);
  assert.match(err('1/0'), /не определено/);
  assert.match(err('γ = circle(0, 0)'), /больше нуля/);
});

test('residues', () => {
  const g = 'γ = circle(0, 1)';
  near(last(g, '∮_γ 1/z dz'), 0, 2 * PI);
  near(last(g, '∮_γ dz/z'), 0, 2 * PI);
  near(last(g, '∮_γ dw/(w-2)'), 0, 0);
  near(last(g, '∮_γ dz'), 0, 0);
  near(last(g, '∮_γ z^2 dz'), 0, 0);
  near(last(g, '∮_γ exp(1/z) dz'), 0, 2 * PI);
  near(last(g, '∮_γ 1/z dz/(2πi)'), 1, 0);
  near(last('γ = circle(0, 1, -2)', '∮_γ 1/z dz'), 0, -4 * PI);
  near(last('f(z) = 1/(z^2+a)', 'a = 1', 'γ = circle(i, 0.5)', '∮_γ f dz'), PI, 0);
  near(last('f(z) = 1/(z^2+1)', 'γ = circle(0, 3)', 'int(f, γ)'), 0, 0);
  near(last('γ = polygon(-1-i, 1-i, 1+i, -1+i)', '∮_γ 1/z dz'), 0, 2 * PI);
  near(last('γ = curve(2exp(it), 0, 2π)', '∮_γ 1/z dz'), 0, 2 * PI, 1e-8);
  near(last('γ = circle(-1, 0.5)', '∮_γ gamma(z) dz'), 0, -2 * PI);
  near(last('γ = circle(0, 1)', '∮_γ exp(z)/z^4 dz'), 0, 2 * PI / 6);
});

test('a pole close to the contour', () => {
  near(last('γ = circle(0, 1)', '∮_γ 1/(z-1.0001) dz'), 0, 0, 1e-8);
  near(last('γ = circle(0, 1)', '∮_γ 1/(z-0.9999) dz'), 0, 2 * PI, 1e-8);
});

test('path dependence for a non-analytic function', () => {
  near(last('γ = circle(0, 2)', '∮_γ conj(z) dz'), 0, 8 * PI);
  near(last('γ = segment(0, 1+i)', '∮_γ conj(z) dz'), 1, 0);
  near(last('γ = path(0, 1, 1+i)', '∮_γ conj(z) dz'), 1, 1);
});

test('Cauchy formula: an integral with a parameter', () => {
  near(last('γ = circle(0, 2)', 'F(w) = ∮_γ sin(z)/(z-w) dz/(2πi)', 'F(1) - sin(1)'), 0, 0);
});

test('a contour through a pole diverges', () => {
  for (const g of ['segment(-1, 1)', 'circle(1, 1)', 'segment(-1, 2)', 'circle(-1, 1)', 'segment(0, 1)', 'circle(i, 1)']) {
    const it = last(`γ = ${g}`, '∮_γ 1/z dz');
    assert.equal(it.trace.status, 'singular', g);
    assert.ok(C.modulus(it.trace.singular[0]) < 1e-6);
    assert.equal(it.value, null);
  }
});

test('an integrable singularity and a removable point', () => {
  const it = last('γ = segment(0, 1)', '∮_γ 1/sqrt(z) dz');
  assert.notEqual(it.trace.status, 'singular');
  near(it, 2, 0, 1e-5);
  near(last('γ = segment(-1, 1)', '∮_γ sin(z)/z dz'), 1.8921661407343662, 0);
});

test('a contour across a cut', () => {
  for (const g of ['circle(0, 1)', 'circle(0.3, 1.1)', 'segment(-1-i, -1+i)', 'segment(-1-i, -1+2i)']) {
    const it = last(`γ = ${g}`, '∮_γ sqrt(z) dz');
    assert.equal(it.trace.status, 'jump', g);
    assert.equal(it.trace.jumps.length, 1, g);
    const p = it.trace.jumps[0];
    assert.ok(p[0] < 0 && Math.abs(p[1]) < 1e-6, String(p));
  }
  near(last('γ = circle(0, 1)', '∮_γ sqrt(z) dz'), 0, -4 / 3);
  assert.equal(last('γ = circle(2, 1)', '∮_γ sqrt(z) dz').trace.status, 'ok');
  assert.equal(last('γ = circle(0, 1)', '∮_γ 1/(z-0.999999) dz').trace.status, 'ok');
});

test('the Riemann sum converges to the integral', () => {
  const t = last('γ = circle(0, 1)', '∮_γ 1/z dz').trace;
  assert.ok(Math.abs(riemannSum(t.f, t.contour, 400).at(-1).w[1] - 2 * PI) < 1e-3);
  assert.deepEqual(t.leaves.at(-1).w, t.value);
});

test('special values', () => {
  near(last('gamma(5)'), 24, 0, 1e-10);
  near(last('gamma(0.5)^2'), PI, 0, 1e-10);
  near(last('zeta(2)'), PI ** 2 / 6, 0, 1e-12);
  near(last('zeta(0)'), -0.5, 0, 1e-12);
  near(last('zeta(-1)'), -1 / 12, 0, 1e-12);
  near(last('zeta(-4)'), 0, 0, 1e-12);
  near(last('zeta(0.5)'), -1.4603545088095868, 0, 1e-11);
  near(last('zeta(0.5+14.134725141734693i)'), 0, 0, 1e-10);
  near(last('zeta(0.5+101.31785100573139i)'), 0, 0, 1e-9);
  near(last('zeta(-0.001+20i) - zeta(0.001+20i)'), 0, 0, 2e-2);
  near(last('γ = circle(1, 0.5)', '∮_γ zeta(z) dz'), 0, 2 * PI);
  near(last('tan(1+i) - sin(1+i)/cos(1+i)'), 0, 0);
  near(last('sin(asin(2+i))'), 2, 1);
  near(last('tan(atan(0.5+0.2i))'), 0.5, 0.2);
  near(last('tanh(0.3-i) - sinh(0.3-i)/cosh(0.3-i)'), 0, 0);
});

test('Weierstrass function', () => {
  near(last('wp(0.5, i)'), 6.875185818020372, 0, 1e-10);            // Gamma(1/4)^4 / (8 pi)
  near(last('T = 0.3+1.2i', 'z1 = 0.21+0.4i', 'wp(z1+3-2T, T) - wp(z1, T)'), 0, 0, 1e-8);
  near(last('T = 0.3+0.4i', 'wp(0.001, T) - 10^6'), 0, 0, 1e-3);
  const e = ['T = 0.3+1.2i', 'a = wp(1/2, T)', 'b = wp(T/2, T)', 'c = wp((1+T)/2, T)', 'z1 = 0.21+0.4i'];
  near(last(...e, 'a+b+c'), 0, 0, 1e-9);
  near(last(...e, 'dwp(z1, T)^2 - 4(wp(z1, T)-a)(wp(z1, T)-b)(wp(z1, T)-c)'), 0, 0, 1e-6);
  near(last('f(z) = wp(z, i)', "f'(0.3+0.1i) - dwp(0.3+0.1i, i)"), 0, 0);
  assert.match(last('wp(1)').error, /2/);
});

test('sheets: all branches and continuation along a contour', () => {
  const surface = (...rows) => { const s = scene(...rows), f = s.items.find((it) => it.kind === 'func'); return [s.sheets(f), s.items.at(-1).contour]; };
  const after = (...rows) => { const path = lift(...surface(...rows)); return [path[0].v, path.at(-1).v]; };
  const ends = (rows, a, b) => { const [p, q] = after(...rows); assert.ok(Math.hypot(p[0] - a[0], p[1] - a[1]) + Math.hypot(q[0] - b[0], q[1] - b[1]) < 1e-9, `${rows}: ${p} -> ${q}`); };
  assert.equal(surface('f(z) = z^(2/3)')[0].count, 3);
  assert.equal(surface('f(z) = sqrt(z) + 1/sqrt(z)')[0].count, 2);
  assert.equal(surface('f(z) = z^2')[0].count, 1);
  ends(['f(z) = sqrt(z)', 'circle(0, 1)'], [1, 0], [-1, 0]);
  ends(['f(z) = sqrt(z)', 'circle(0, 1, 2)'], [1, 0], [1, 0]);
  ends(['f(z) = ln(z)', 'circle(0, 1)'], [0, 0], [0, 2 * PI]);
  ends(['f(z) = sqrt(z^2-1)', 'circle(0, 2)'], [Math.sqrt(3), 0], [Math.sqrt(3), 0]);
  ends(['f(z) = sqrt(z^2-1)', 'circle(1, 1)'], [Math.sqrt(3), 0], [-Math.sqrt(3), 0]);
});

test('derivative', () => {
  const at = (f, p = '0.7+0.4i') => {
    const exact = last(`f(z) = ${f}`, `f'(${p})`), h = 1e-5;
    const approx = last(`f(z) = ${f}`, `(f(${p}+${h})-f(${p}-${h}))/${2 * h}`);
    near(exact, ...approx.value, 1e-7);
  };
  for (const f of ['z^3-2z', '1/z', 'exp(2z)', 'sin(z)/z', 'ln(z)^2', 'sqrt(z)', 'tan(z)', 'z^z', '2^z', 'z^(1/3)', 'atan(z)+asin(z)-acos(z)', 'cosh(z)tanh(z)-sinh(z)', '-z', '3']) at(f);
  near(last('g(w) = w^2', 'f(z) = g(sin(z))', "f'(1)"), Math.sin(2), 0);
  near(last('f(z) = z^5', "f'''(2)"), 240, 0);
  near(last('f(z) = z^2+1', 'γ = circle(0, 3)', "∮_γ f'/f dz/(2πi)"), 2, 0);
  near(last('a = 2', 'f(z) = a z^2', "f'(3)"), 12, 0);
  assert.match(last('f(z) = conj(z)', "f'(1)").error, /conj/);
  assert.match(last("f(z) = f'(z)").error, /само на себя|производных/);
  assert.match(last("sin'(1)").error, /своей функции/);
  const s = scene('f(z) = z^3', "g(z) = f'(z)/f(z)");
  assert.match(s.plot(s.items[1]).source, /cpowi/);
});

test('Riemann sphere', async () => {
  const { lift, drop } = await import('../src/sphere.js');
  for (const z of [[0, 0], [1, 0], [-0.3, 2], [40, -7]]) { const p = lift(z), q = drop(p); assert.ok(Math.abs(Math.hypot(...p) - 1) < 1e-12 && Math.hypot(q[0] - z[0], q[1] - z[1]) < 1e-9); }
  // The line Re z = 1 lies on a plane through the north pole: x + h = 1.
  for (const y of [-5, 0, 0.3, 90]) { const p = lift([1, y]); assert.ok(Math.abs(p[0] + p[2] - 1) < 1e-12); }
});

test('shader: parameters go to uniforms', () => {
  const a = scene('f(z) = z^2 + a', 'a = 1'), b = scene('f(z) = z^2 + a', 'a = 3');
  const pa = a.plot(a.items[0]), pb = b.plot(b.items[0]);
  assert.equal(pa.source, pb.source);
  assert.deepEqual(pb.uniforms[0].value, [3, 0]);
});

test('portrait survives the loss of the GPU without a reload', () => {
  let lost = false, compiled = 0, drawn = 0, asked = 0;
  const known = { isContextLost: () => lost, createProgram: () => { compiled++; return {}; }, getProgramParameter: () => !lost, drawArrays: () => { drawn++; } };
  const gl = new Proxy({}, { get: (_, name) => known[name] ?? (() => ({})) });
  const canvas = Object.assign(new EventTarget(), { width: 10, height: 10, getContext: () => gl });
  const portrait = new Portrait(canvas, () => { asked++; });
  const s = scene('f(z) = z^2'), plot = s.plot(s.items[0]), draw = () => portrait.draw(plot, { x: 0, y: 0, scale: 1 }, 1, 1);
  draw(); draw();
  assert.deepEqual([compiled, drawn], [1, 2]);
  const loss = new Event('webglcontextlost', { cancelable: true });
  lost = true; canvas.dispatchEvent(loss); draw();
  assert.ok(loss.defaultPrevented);
  assert.deepEqual([compiled, drawn], [1, 2]);
  lost = false; canvas.dispatchEvent(new Event('webglcontextrestored')); draw();
  assert.deepEqual([asked, compiled, drawn], [1, 2, 3]);
});

test('undo and redo', () => {
  const h = createHistory(3), at = (key) => ({ key });
  h.reset(at('a'));
  assert.equal(h.undo(), null);
  for (const k of ['b', 'b', 'c']) h.record(at(k));
  assert.deepEqual([h.undo().key, h.undo().key, h.canUndo, h.redo().key, h.canRedo], ['b', 'a', false, 'b', true]);
  h.record(at('d'));
  assert.equal(h.redo(), null);
  for (const k of ['e', 'f', 'g']) h.record(at(k));
  assert.deepEqual([h.undo().key, h.undo().key, h.undo().key, h.undo()], ['f', 'e', 'd', null]);
});

test('image of a region: only the inside, a hole stays a hole, a cut and a pole tear the mesh', () => {
  const region = (kind, f, ...rows) => {
    const s = scene(`f(z) = ${f}`, ...rows), view = { x: 0, y: 0, size: 2 };
    return imageOfRegion((z) => s.items[0].fn([z]), kind, s.items.slice(1).map((it) => it.contour), view);
  };
  const area = (tiles, side) => tiles.reduce((sum, t) => {
    const p = t[side];
    return sum + Math.abs(p.reduce((a, z, k) => { const w = p[(k + 1) % p.length]; return a + (z[0] * w[1] - w[0] * z[1]) / 2; }, 0));
  }, 0);
  const near = (a, b, part = 0.01) => assert.ok(Math.abs(a - b) < part * b, `${a} instead of ${b}`);
  for (const kind of ['cells', 'rays']) {
    const disk = region(kind, 'z^2', 'circle(0, 1)');
    near(area(disk.tiles, 'from'), Math.PI);
    near(area(disk.tiles, 'to'), 2 * Math.PI, 0.02); // the disk is covered twice
    near(area(region(kind, '2z', 'circle(0, 2)', 'circle(0, 1, -1)').tiles, 'to'), 12 * Math.PI);
  }
  near(area(region('cells', 'z').tiles, 'from'), 16);
  // The image of ln has no tile across the cut, the image of 1/z none around the pole
  for (const { to } of region('cells', 'ln(z)', 'circle(0.03, 1.51)').tiles) assert.ok(Math.max(...to.map((w) => w[1])) - Math.min(...to.map((w) => w[1])) < 3.2);
  const pole = region('cells', '1/(z-0.03-0.02i)', 'circle(0, 1)');
  assert.ok(pole.tiles.length > 100 && pole.tiles.every(({ from }) => !(Math.min(...from.map((z) => z[0])) < 0.03 && Math.max(...from.map((z) => z[0])) > 0.03 && Math.min(...from.map((z) => z[1])) < 0.02 && Math.max(...from.map((z) => z[1])) > 0.02)));
});
