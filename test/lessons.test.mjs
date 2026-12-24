// Lesson scenes open without errors, the promised numbers are right, answers to problems are recomputed independently.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { readCourse } from '../site/course.mjs';
import { buildScene } from '../src/scene.js';
import { checkAnswer, checkScene } from '../src/answers.js';
import { imageOf } from '../src/draw.js';
import { EN } from '../src/i18n.js';
import { find, placeOf } from '../site/search.js';
import { createProgress } from '../site/progress.js';
import { layout } from '../site/spiral.js';
import { EXAMPLES } from '../src/examples.js';

const { ru, en } = readCourse();
const text = (r) => (Array.isArray(r) ? r[0] : r);
const steps = (lesson) => lesson.scenes.flatMap((s) => s.scene.rows).filter(Array.isArray);
const scene = (rows) => buildScene(rows.map((r, id) => ({ id, text: text(r) })));
const close = (v, w, msg, eps = 1e-7) => assert.ok(v && Math.hypot(v[0] - w[0], v[1] - w[1]) < eps, `${msg}: ${v} instead of ${w}`);
const last = (...rows) => { const it = scene(rows).items.at(-1); assert.equal(it.error, undefined, `${rows}: ${it.error}`); return it; };

const BEYOND = new Set(['laplace', 'inverse-laplace', 'transfer', 'nyquist', 'gamma', 'zeta', 'functional-equation', 'primes', 'riemann-surfaces', 'two-periods', 'weierstrass', 'elliptic-curves', 'mittag-leffler', 'saddle', 'fourier']); // topics the book does not cover

ru.forEach((lesson, k) => {
  test(lesson.title, () => {
    for (const s of lesson.scenes) {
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
      if (s.checks) {
        const rows = s.scene.rows.map(text);
        assert.equal(checkScene(rows, s.checks, s.keep), false, `${s.title}: the task is already done at the start`);
        for (const line of s.keep) assert.ok(rows.includes(line), `${s.title}: no row ${line}`);
      }
    }
    for (const [, min, max, step] of steps(lesson)) assert.ok(min < max && (step === undefined || step > 0));
    for (const q of lesson.quizzes) assert.equal(q.options.filter((o) => o.right).length, 1, q.title);
    for (const task of lesson.inputs) {
      assert.equal(checkAnswer(task, task.answer).status, 'right', task.title);
      for (const w of task.wrong) {
        const r = checkAnswer(task, w.value);
        assert.equal(r.status, 'wrong', `${task.title}: trap ${w.value} was accepted or cannot be read (${r.say})`);
        assert.equal(r.say, w.say, `${task.title}: trap ${w.value} shows a wrong explanation`);
      }
      if (!task.verify) continue;
      const rows = task.verify.split(' | ');
      if (task.variable) {
        const f = last(`A(z) = ${task.answer}`).fn, g = last(`A(z) = ${task.verify}`).fn;
        for (const z of [[0.4, 0.7], [-0.6, 0.3]]) close(f([z]), g([z]), task.title, 1e-6);
      } else close(last(...rows).value, last(task.answer).value, task.title, 1e-5);
    }
  });

  test(`${en[k].title}: the translation has the same structure`, () => {
    const e = en[k];
    assert.equal(e.book, lesson.book);
    assert.ok(lesson.book || BEYOND.has(lesson.id), 'book sections are missing');
    assert.equal(e.tasks, lesson.tasks);
    assert.deepEqual(e.scenes.map((s) => s.scene), lesson.scenes.map((s) => s.scene));
    assert.deepEqual(e.inputs.map((i) => [i.answer, i.variable, i.wrong.map((w) => w.value)]), lesson.inputs.map((i) => [i.answer, i.variable, i.wrong.map((w) => w.value)]));
    assert.deepEqual(e.quizzes.map((q) => q.options.map((o) => o.right)), lesson.quizzes.map((q) => q.options.map((o) => o.right)));
    for (const tag of ['<h2>', 'class="def"', 'class="example"', 'class="guess"', '<details>']) assert.equal(e.html.split(tag).length, lesson.html.split(tag).length, tag);
    assert.ok(!/[А-Яа-яЁё]/.test(e.html + e.title + e.stage + e.short), 'Cyrillic left in an English lesson');
  });
});

test('calculator tasks are solvable', () => {
  const answers = {
    numbers: ['q = -1+i'], portraits: ['f(z) = (z-1-i)(z+2)'], mappings: ['γ = circle(0, 0.5)'], derivative: ['p = 1'],
    logarithm: ['γ = circle(1.5, 1)'], integral: ['γ = circle(0, 1, 2)'], 'cauchy-theorem': ['γ = circle(-1, 0.5)'],
    'cauchy-formula': ['p = i'], laurent: ['n = -4'], residues: ['γ = circle(1, 0.5)'], mobius: ['f(z) = (z-2i)/(z+2i)'], euler: ['c = ln(2)/(2π)+i/2'], geometry: ['c = a+(b-a)exp(πi/3)'], roots: ['c = -2'],
    'exp-cos': ['c = ln(2+sqrt(3))'], series: ['k = sqrt(3)'], inversion: ['r = sqrt(3)'], 'mobius-types': ['m = exp(πi/3)'], winding: ['γ = circle(0, 1.5)'], 'visual-derivatives': ['p = -i/2'], 'critical-points': ['c = i sqrt(3)'],
    curvature: ['q = 1'], continuation: ['c = 1-i'], maximum: ['p = exp(πi/4)'],
    'clever-contours': ['u = π/2'], 'series-sums': ['γ = circle(1.5, 0.8)'], coefficients: ['r = 5'],
    antiderivative: ['b = 0+1i'], multipoles: ['k = -2'], index: ['γ = circle(0, 2)'],
    'vector-field': ['γ = circle(-1, 0.5)'], flows: ['k = 2'], harmonic: ['k = -3'], 'riemann-surfaces': ['γ = circle(0, 2)'], 'two-periods': ['a = 2'], weierstrass: ['T = 0+1i'], 'elliptic-curves': ['p = 1.18799'], 'mittag-leffler': ['k = -1'], saddle: ['h = 2'], fourier: ['w = π'], gamma: ['x = 1.4616'], zeta: ['s = 1.7286'], 'functional-equation': ['w = 14.1347'], primes: ['T = 27'], laplace: ['p = 0+1i'], 'inverse-laplace': ['p = -1/π+2i'], transfer: ['k = ln(20)/sqrt(π^2+ln(20)^2)'], nyquist: ['k = 18'], 'sphere-geometry': ['b = exp(πi/3)'], rotations: ['p = (1+i)/(1+sqrt(3))'], 'hyperbolic-plane': ['c = 1.5'], 'hyperbolic-motions': ['R = sqrt(2-sqrt(3))'], images: ['k = 2.2sin(0.3)'], dirichlet: ['a = i(1+sqrt(2))'], 'riemann-map': ['p = (2.32-sqrt(1.3824))/2'], 'real-integrals': ['f(z) = 1/(z^2+4z+5)'],
  };
  for (const lesson of ru) {
    const tasks = lesson.scenes.filter((s) => s.checks);
    assert.equal(tasks.length, answers[lesson.id].length, lesson.id);
    tasks.forEach((s, k) => {
      const line = answers[lesson.id][k], head = line.split('=')[0];
      const rows = s.scene.rows.map((r) => (text(r).startsWith(head) ? line : text(r)));
      assert.ok(checkScene(rows, s.checks, s.keep), `${lesson.id}: ${line}`);
    });
  }
});

test('answer input: different spellings of one number', () => {
  const ok = (answer, ...inputs) => { for (const i of inputs) assert.equal(checkAnswer({ answer }, i).status, 'right', i); };
  ok('2πi', '2πi', '2 pi i', '2i*pi', 'I = 2πi', '6.283i', '6,283i');
  ok('1/2', '0.5', '0,5', '1/2', '2/4');
  ok('sqrt(3)/2', '√3/2', '√(3)/2', 'sqrt(3)/2', '0.866');
  assert.equal(checkAnswer({ answer: '2z', variable: 'z' }, 'f(z) = z+z').status, 'right');
  assert.equal(checkAnswer({ answer: '1' }, '').status, 'error');
  assert.equal(checkAnswer({ answer: '1' }, 'z').status, 'error');
  assert.equal(checkAnswer({ answer: '1' }, '1/0').status, 'error');
  assert.equal(checkAnswer({ answer: '1' }, '(1').status, 'error');
});

test('claims made in the experiments', () => {
  const turns = (f, c) => { const s = scene([`f(z) = ${f}`, `γ = ${c}`]); return imageOf((z) => s.items[0].fn([z]), s.items[1].contour).turns; };
  assert.equal(turns('z^2', 'circle(0.5, 1)'), 2);
  assert.equal(turns('z^2', 'circle(1.5, 1)'), 0);
  assert.deepEqual([0.4, 0.8, 1.5].map((r) => turns('(z-1)(z+1)/(z-0.6i)', `circle(0, ${r})`)), [0, -1, 1]);
  assert.equal(turns('ln(z)', 'circle(0, 1)'), null);
  assert.deepEqual([0.1, 10].map((r) => turns('z^5+z^2', `circle(0, ${r})`)), [2, 5]);
  assert.deepEqual([1, 1.2, 2].map((r) => turns('z^5+3z+1', `circle(0, ${r})`)), [1, 1, 5]);
  assert.equal(turns('z^5+3z+1 ', 'circle(0, 1.5)'), 5);
  const zero = (...rows) => close(last(...rows).value, [0, 0], rows.at(-1));
  zero('f(z) = sqrt(z^2-1)', 'g(z) = sqrt(z-1)sqrt(z+1)', 'f(-2+i)+g(-2+i)');
  zero('f(z) = sqrt(z^2-1)', 'g(z) = sqrt(z-1)sqrt(z+1)', 'f(2+i)-g(2+i)');
  zero('γ = circle(0, 4)', '∮_γ 2/(i(z^2+4z+1)) dz');
  zero('γ = circle(0, 2)', '∮_γ z^4/(z^5-1) dz - 2πi');
  zero('P(z) = z+1/z-2i ln(z)', "P'(i)");                                     // the stagnation points have merged
  zero('P(z) = z+1/z', "|P'(i)| - 2");
  zero('g(z) = z + sqrt(z-1)sqrt(z+1)', '|g((1.5exp(0.7i)+exp(-0.7i)/1.5)/2)| - 1.5'); // an ellipse goes to a circle
  zero('f(z) = 1/conj(z)', '|f(1+0.5i+0.5exp(1.1i)) - (1+0.5i)| - 0.5');       // an orthogonal circle goes to itself
  zero('T(z) = arg(i(1+z)/(1-z))/π', 'T(exp(2i)) - 1');
  // Curvature of an image: finite-difference check of the formula for e^z and the circle in the experiment
  close(last('f(z) = exp(z)', 'u = 1.1', 'h = 0.001', 'a = f(0.3+0.6i-h exp(i u))', 'b = f(0.3+0.6i)', 'c = f(0.3+0.6i+h exp(i u))', 'v = (c-a)/(2h)', 'im((c-2b+a)/h^2 conj(v))/|v|^3 - exp(-0.3)sin(1.1)').value, [0, 0], 'curvature', 1e-4);
  // Square of the spring ellipse: the sum of distances to 0 and 4pq is 2(p^2+q^2)
  zero('w = (1.2exp(0.7i)+0.5exp(-0.7i))^2', '|w| + |w-4*1.2*0.5| - 2(1.2^2+0.5^2)');
  // The Schwarz function of an ellipse equals conj(z) on it
  zero('S(z) = (5z - 4sqrt(z-sqrt(3))sqrt(z+sqrt(3)))/3', 'p = 2cos(2.5)+i sin(2.5)', 'S(p) - conj(p)');
  zero('S(z) = (5z - 4sqrt(z-sqrt(3))sqrt(z+sqrt(3)))/3', 'p = 2cos(0.4)-i sin(0.4)', 'S(p) - conj(p)');
  // The inscribed ellipse touches the other two sides too: their midpoints have the same sum of distances to the foci
  zero('a = -1.6-1i', 'b = 1.7-0.8i', 'c = 0.1+1.6i', 's = (a+b+c)/3', 'd = sqrt(s^2-(a b+b c+c a)/3)', '|(a+b)/2-s-d|+|(a+b)/2-s+d|-|(b+c)/2-s-d|-|(b+c)/2-s+d|');
  // The broken line of an integral is the image under an antiderivative; merging dipoles; index of a source in a flow
  zero('γ = curve((1.1+0.3sin(5t))exp(it), 0, 2)', 'a = 1.1', 'b = (1.1+0.3sin(10))exp(2i)', '∮_γ z^2 dz - (b^3-a^3)/3');
  zero('h = 0.7', 'z1(z) = (1/(z-h)^2-1/(z+h)^2)/(2h)', 'z1(0.4+2i) - 2(0.4+2i)/((0.4+2i)^2-h^2)^2');
  zero('f(z) = 1+1/z', 'γ = circle(0, 2)', "∮_γ f'/f dz");
  for (const [n, sum, err] of [[8, 6.123, 0.16], [16, 6.243, 0.04], [32, 6.273, 0.01]]) {
    const s = 2 * n * Math.sin(Math.PI / n);
    assert.ok(Math.abs(s - sum) < 6e-4 && Math.abs(2 * Math.PI - s - err) < 6e-4, `n=${n}`);
  }
  // A pole removes one turn; the series of the logarithm; Pick's lemma
  assert.deepEqual([1, 2].map((r) => turns('(z-0.5)(z+0.4i)/(z-1.3)', `circle(0, ${r})`)), [2, 1]);
  zero('|(9/16-1/4)/(1-9/64)| - 4/11');
  // The broken line of the exponential series arrives at exp(ia)
  for (const a of [0, 2, 3.2]) {
    const it = last(`a = ${a}`, 'sums((i a)^n/gamma(n+1), 0, 20)');
    close(it.contour.end, [Math.cos(a), Math.sin(a)], 'sums');
  }
  // Laurent ring, Binet's formula, the broken line of the logarithm
  zero('n = 60', 'S(z) = -(1-z^(-n))/(z-1) - (1-(z/2)^(n+1))/(2-z)', 'S(1.4i) - 1/((1-1.4i)(2-1.4i))');
  zero('q = (1+sqrt(5))/2', '(q^10-(-1/q)^10)/sqrt(5) - 55');
  close(last('a = 1', 'sums(exp(i n a)/n, 1, 500)').contour.end, last('-ln(1-exp(i))').value, 'logarithm', 4e-3);
  zero('γ = circle(i, 0.5)', '-2∮_γ π cos(πz)/(sin(πz)(z^2+1)) dz/(2πi) - π cosh(π)/sinh(π)');
  // Addition on an elliptic curve is addition of parameters; a chord gives a third point of the curve
  zero('T = 0.3+1.2i', 'u = 0.2+0.3i', 'v = 0.45+0.15i', 'wp(u+v, T) - ((dwp(u,T)-dwp(v,T))/(wp(u,T)-wp(v,T)))^2/4 + wp(u,T) + wp(v,T)');
  zero('r = -1.324717957244746', 'X(s) = r+s^2', 'Y(s) = s sqrt(X(s)^2 + r X(s) + r^2 - 1)', 'p = 0.6', 'q = 1.4', 'm = (Y(q)-Y(p))/(X(q)-X(p))', 'x = m^2-X(p)-X(q)', 'y = m(X(p)-x)-Y(p)', 'y^2 - x^3 + x - 1');
  // Expansion of the tangent, the harmonic numbers; Stirling; the Airy integral and its saddle; the spectrum of a bell
  close(last('sums(1/n-1/(n+4), 1, 500)').contour.end, [25 / 12, 0], 'harmonic', 0.01);
  close(last('sums(1/((4n+1)(4n+3)), 0, 480)').contour.end, [Math.PI / 8, 0], 'tangent at 1/4', 2e-4);
  close(last('sqrt(20π) (10/exp(1))^10').value, [3598695.6, 0], 'Stirling', 1);
  close(last('γ = path(5exp(5πi/6), i, 5exp(πi/6))', '∮_γ exp(i(z^3/3+z))/(2π) dz').value, [0.1352924163, 0], 'Airy', 1e-8);
  close(last('γ = segment(-60, 60)', '∮_γ exp(-i z)/(1+z^2) dz').value, [Math.PI / Math.E, 0], 'spectrum of a fraction', 1e-3);
  // Reflection formulas of gamma and zeta, the explicit formula at x = 12 with ten zeros
  zero('q = 0.3+0.4i', 'gamma(q) gamma(1-q) - π/sin(π q)');
  zero('L(z) = π^(-z/2) gamma(z/2) zeta(z)', 'p = 0.3+5i', 'L(p) - L(1-p)');
  const waves = '14.134725 21.02204 25.010858 30.424876 32.935062 37.586178 40.918719 43.327073 48.005151 49.773832'.split(' ').map((r) => `W(${r}, 12)`).join('+');
  close(last('W(r, x) = 2re(x^(0.5+i r)/(0.5+i r))', `12 - ln(2π) - 0.5ln(1-1/144) - (${waves})`).value, [10.23, 0], 'explicit formula', 0.3);
  // Unstable poles of a closed loop: Nyquist count on both sides of the critical gain, and with an unstable plant
  for (const [L, turns] of [['4/(z+1)^3', 0], ['12/(z+1)^3', -2], ['0.5/(z-1)', 0], ['2/(z-1)', 1]])
    zero(`f(z) = 1+${L}`, 'γ = polygon(-20i, 20i, 20+20i, 20-20i)', `∮_γ f'/f dz/(2πi) - (${turns})`);
  zero('|18/((1+i sqrt(5))^2 (2+i sqrt(5))) + 1|');
  // Great circle contains antipodes; composition of rotations; hyperbolic distance is the length of the arc; square with angle π/3
  zero('a = 1+0.5i', 'b = -0.3+0.8i', 'c = -i((|a|^2-1)b - (|b|^2-1)a)/(2im(conj(a) b))', '|b-c|-|a-c| + ||-1/conj(b)-c|-|a-c||');
  zero('X(z) = (z+i)/(i z+1)', 'Y(z) = (z-1)/(z+1)', 'C(z) = Y(X(z))', 'p = (1+i)/(1+sqrt(3))', 'C(p)-p');
  zero('γ = segment(π/4, 3π/4)', '∮_γ 1/sin(z) dz - 2ln(1+sqrt(2))');
  zero('p = (2.32-sqrt(1.3824))/2', '|(p-0.2)/(1-0.2p)| - |(0.8-p)/(1-0.8p)|');
  // Images: no flow through a wall or a cylinder; Schwarz's chord rule; Green's function is symmetric
  zero('p = 0.7+i', 'f(z) = 1/(z-p)+1/(z-conj(p))', 'im(f(1.3))');
  zero('p = 2+i', 'f(z) = 1/(z-p)+1/(z-1/conj(p))-1/z', 're(f(exp(i))exp(i))');
  zero('a = 0.3+0.4i', 'M(z) = (a-z)/(1-conj(a) z)', 'im((M(exp(i))-a)/(exp(i)-a))');
  zero('p = 0.5', 'q = -0.3+0.4i', '|(q-p)/(1-conj(p) q)| - |(p-q)/(1-conj(q) p)|');
  // Spiral: the hundredth derivative of e^x sin x is -2^50 e^x sin x
  zero('(1+i)^100/2^50 + 1');
  // Cosine: the image of a horizontal line lies on an ellipse with semi-axes cosh and sinh
  zero('w = cos(0.7+0.6i)', '(re(w)/cosh(0.6))^2 + (im(w)/sinh(0.6))^2 - 1');
  zero('w = cos(0.7+0.6i)', '(re(w)/cos(0.7))^2 - (im(w)/sin(0.7))^2 - 1');
  // Pappus chain: the image of the circle |z-1.5-2i|=1/2 is 4 radii high
  zero('d = 1.5^2+2^2-0.25', '2/d - 4*0.5/d');
  zero('f(z) = 1/conj(z)', 'd = 1.5^2+2^2-0.25', '|f(1.5+2i+0.5exp(0.4i)) - (1.5+2i)/d| - 0.5/d');
  // Möbius: multiplier, period, parabolic iterations
  zero('F(z) = (z-1)/(z+1)', 'G(z) = (1+z)/(1-z)', 'm = exp(πi/3)', 'M(z) = G(m F(z))', 'M(M(M(M(M(M(0.3+2i)))))) - 0.3 - 2i');
  zero('M(z) = z/(z+1)', 'p = 0.4+1i', 'M(M(M(p))) - p/(3p+1)');
  zero('f(z) = (z-a)/(1-conj(a)z)', 'a = 0.4+0.2i', '|f(exp(1.3i))| - 1');
  zero('T(z) = arg(i(1+z)/(1-z))/π', 'T(exp(-2i))');
  zero('γ = circle(0, 2)', '∮_γ 1/(z^2-1) dz');
  zero('γ = circle(0, 2)', '∮_γ cos(z)/(z(z-3)) dz + 2πi/3');
  zero('γ = circle(0, 1)', '∮_γ exp(3z)/z^3 dz - 9πi');
  zero('γ = curve(3exp(it), 0, π)', 'σ = segment(-3, 3)', '∮_γ 1/(1+z^4) dz + ∮_σ 1/(1+z^4) dz - π/sqrt(2)');
});

test('a distance between points is not drawn as a point, a product of points is', () => {
  const { byName } = scene(['p = 1+i', 'q = 1-i', 'w = p q', 'r = |p-q|', 'u = p/|p|']);
  assert.deepEqual(['w', 'r', 'u'].map((n) => byName.get(n).derivedPoint), [true, false, true]);
});

test('search: word forms, order of the results, index entries', () => {
  const plain = (html) => html.replace(/<(\w+) class="tex[^>]*>[^<]*<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ');
  const parts = [{ title: 'Поток', text: 'Здесь пригодится лемма Жордана.', kind: 'text' }, { title: 'Лемма Жордана', text: 'Дуга исчезает', kind: 'def' }, { title: 'Леммы', text: 'Имени Жордана тут нет, лемма другая', kind: 'text' }];
  for (const q of ['лемма Жордана', 'лемме жордана', 'Жордан лемма']) assert.equal(find(q, parts)[0].title, 'Лемма Жордана', q);
  assert.equal(find('лемма Жордана', parts)[1].title, 'Поток');
  assert.deepEqual([find('', parts), find('матрица', parts)], [[], []]);
  assert.equal(placeOf('леммой Жордана', parts[0].text), 17);
  ru.forEach((lesson, k) => {
    assert.equal(lesson.terms.length, en[k].terms.length, lesson.id);
    for (const l of [lesson, en[k]]) for (const term of l.terms) assert.ok(find(term, [{ title: '', text: plain(l.html), kind: 'text' }]).length, `${l.id}: ${term}`);
  });
});

test('every interface string has a translation', () => {
  const dir = new URL('../src/', import.meta.url);
  for (const file of readdirSync(dir)) {
    const code = readFileSync(new URL(file, dir), 'utf8');
    for (const m of code.matchAll(/\bT`((?:[^`$]|\$\{(?:[^{}]|\{[^}]*\})*\})*)`/g)) {
      const key = m[1].replace(/\$\{(?:[^{}]|\{[^}]*\})*\}/g, '{}');
      if (/[А-Яа-я]/.test(key) && file !== 'i18n.js') assert.ok(key in EN, `${file}: ${key}`);
    }
  }
  for (const e of EXAMPLES) assert.ok(e.title in EN && e.hint in EN, e.title);
  const page = readFileSync(new URL('../index.html', import.meta.url), 'utf8').replace(/<(\w+)[^>]*data-raw[^>]*>[^<]*<\/\1>/g, '');
  const texts = [...page.matchAll(/>([^<>]+)</g), ...page.matchAll(/(?:title|aria-label)="([^"]+)"/g)].map((m) => m[1].trim());
  for (const s of texts) if (/[А-Яа-я]/.test(s)) assert.ok(s in EN, `index.html: ${s}`);
});

test('formulas are sent to the browser as TeX: ready-made ones weigh 18 MB, and phones close such a page', () => {
  const pages = [...ru, ...en].map((l) => l.html);
  assert.ok(pages.every((html) => html.includes('class="tex"') && !html.includes('class="katex"')));
  assert.ok(pages.join('').length < 3e6);
});

const memory = (data = {}) => ({
  get: (key, fallback) => data[key] ?? fallback, set: (key, value) => { data[key] = String(value); },
  json: (key, fallback) => { try { return JSON.parse(data[key]) ?? fallback; } catch { return fallback; } },
});

test('progress: where to continue, a link to another device', () => {
  const p = createProgress(memory(), ru);
  assert.deepEqual([p.empty, p.next()], [true, { id: 'numbers', kind: 'start' }]);
  p.visit('cauchy-theorem');
  assert.deepEqual(p.next(), { id: 'cauchy-theorem', kind: 'resume' }); // the lesson left, although the first one is not finished
  for (let n = 0; n < ru.find((l) => l.id === 'cauchy-theorem').tasks; n++) p.solve('cauchy-theorem', n);
  p.solve('euler', 1); p.setPlace('euler', 7);
  assert.deepEqual([p.isDone('cauchy-theorem'), p.isDone('euler'), p.place('euler'), p.next().id], [true, false, 7, 'cauchy-formula']);

  const other = createProgress(memory(), ru);
  other.solve('roots', 0); other.mark('roots', true);
  const gift = other.read(p.code());
  assert.deepEqual([gift.lessons, gift.tasks], [1, p.solvedIn('cauchy-theorem').size + 1]);
  assert.equal(other.isDone('cauchy-theorem'), false); // nothing changes before the consent
  gift.apply();
  assert.deepEqual([other.isDone('cauchy-theorem'), other.isDone('roots'), [...other.solvedIn('euler')], other.last], [true, true, [1], 'cauchy-theorem']);
  assert.deepEqual((({ lessons, tasks }) => [lessons, tasks])(other.read(p.code())), [0, 0]);
  const code = (v) => Buffer.from(JSON.stringify(v)).toString('base64url');
  for (const bad of ['', '%%%', 'abc', code(5), code({ d: 1 })]) assert.equal(other.read(bad), null, bad);
  assert.deepEqual((({ lessons, tasks }) => [lessons, tasks])(other.read(code({ d: ['nope', '<b>'], s: { euler: 1 << 30, nope: 1, roots: 'x' }, l: 'nope' }))), [0, 0]);
  for (const l of ru) p.mark(l.id, true);
  assert.equal(p.next().kind, 'repeat');
  assert.equal(createProgress(memory({ 'contour-done': '7', 'contour-solved': '[1]', 'contour-places': 'x' }), ru).empty, true);
});

test('spiral: lessons do not touch each other for any length of the course', () => {
  for (const n of [1, 2, 20, 56, 90]) {
    const { points, size } = layout(n);
    assert.equal(points.length, n);
    points.forEach((p, i) => {
      assert.ok(Math.hypot(...p) + 1.15 * size < 260);
      points.slice(0, i).forEach((q) => assert.ok(Math.hypot(p[0] - q[0], p[1] - q[1]) > 2.2 * size, `${n} lessons`));
    });
  }
});
