// Checks course tasks with the same engine that evaluates calculator rows.
import { buildScene } from './scene.js';
import { modulus, sub } from './complex.js';
import { show } from './format.js';
import { T } from './i18n.js';

// Points for comparing functions: in general position, away from cuts and common poles.
const SAMPLES = [[0.37, 0.61], [1.43, -0.52], [-0.71, 1.17], [2.19, 0.83], [-1.31, -0.47]];

// Keyboard input: "0,5", "√3" and "I = 2πi" are understood too.
const tidy = (text) => text.trim()
  .replace(/^[^=]*=/, '')
  .replace(/(\d),(\d)/g, '$1.$2')
  .replace(/√\s*(\d+(?:\.\d+)?|\p{L}+)/gu, 'sqrt($1)');

function read(text, variable) {
  const body = tidy(text);
  if (!body.trim()) throw new Error(T`Введи ответ`);
  const [it] = buildScene([{ id: 0, text: variable ? `A(${variable}) = ${body}` : body }]).items;
  if (it.error) throw new Error(it.error);
  if (variable) return it.fn;
  if (!it.value) throw new Error(T`Нужно число, без z`);
  return it.value;
}

const same = (a, b, tolerance) => modulus(sub(a, b)) <= tolerance * Math.max(1, modulus(b));

/**
 * spec: { answer, variable?, wrong?: [{ value, say }] }
 * Returns { status: right | wrong | error, say, shown }; shown tells how the answer was read.
 */
export function checkAnswer(spec, text) {
  let given;
  try { given = read(text, spec.variable); } catch (e) { return { status: 'error', say: e.message, shown: '' }; }
  const matches = (expected) => {
    const e = read(expected, spec.variable);
    return spec.variable ? SAMPLES.every((z) => same(given([z]), e([z]), 1e-6)) : same(given, e, 2e-3);
  };
  const shown = spec.variable ? '' : show(given);
  if (matches(spec.answer)) return { status: 'right', say: '', shown };
  return { status: 'wrong', say: spec.wrong?.find((w) => matches(w.value))?.say || '', shown };
}

/**
 * A "make it happen in the calculator" task: checks such as "I = 4πi" must hold in the current scene,
 * and the rows from keep must stay untouched. Tolerance 0.02: points are moved with a mouse.
 */
export function checkScene(rows, checks, keep = []) {
  if (changedRows(rows, keep).length) return false;
  return checks.every((check) => {
    const [left, right] = check.split('=');
    const extra = [left, right].map((text, k) => ({ id: `check${k}`, text }));
    const items = buildScene([...rows.map((text, id) => ({ id, text })), ...extra]).items.slice(-2);
    return items.every((it) => !it.error && it.value) && same(items[0].value, items[1].value, 0.02);
  });
}

/** Rows from keep that are no longer in the scene. */
export function changedRows(rows, keep) {
  const bare = (s) => s.replace(/\s/g, ''), texts = rows.map(bare);
  return keep.filter((k) => !texts.includes(bare(k)));
}
