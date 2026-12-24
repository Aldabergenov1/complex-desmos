// Проверка заданий курса тем же движком, который считает строки калькулятора.
import { buildScene } from './scene.js';
import { modulus, sub } from './complex.js';
import { show } from './format.js';
import { T } from './i18n.js';

// Точки для сравнения функций: общего положения, вдали от разрезов и обычных полюсов.
const SAMPLES = [[0.37, 0.61], [1.43, -0.52], [-0.71, 1.17], [2.19, 0.83], [-1.31, -0.47]];

// Ввод с клавиатуры: "0,5", "√3" и "I = 2πi" тоже понятны.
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
 * Возвращает { status: right | wrong | error, say, shown }; shown показывает, как ответ прочитан.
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
 * Задание "добейся в калькуляторе": checks вида "I = 4πi" должны выполняться в текущей сцене,
 * а строки из keep остаться нетронутыми. Допуск 2%: точки двигают мышкой.
 */
export function checkScene(rows, checks, keep = []) {
  const texts = rows.map((r) => r.replace(/\s/g, ''));
  if (!keep.every((k) => texts.includes(k.replace(/\s/g, '')))) return false;
  return checks.every((check) => {
    const [left, right] = check.split('=');
    const extra = [left, right].map((text, k) => ({ id: `check${k}`, text }));
    const items = buildScene([...rows.map((text, id) => ({ id, text })), ...extra]).items.slice(-2);
    return items.every((it) => !it.error && it.value) && same(items[0].value, items[1].value, 0.02);
  });
}
