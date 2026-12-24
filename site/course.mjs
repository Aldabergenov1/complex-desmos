// Читает уроки обоих языков. Русский задаёт сцены и ответы, английский их наследует.
// {{integral}} в тексте заменяется номером урока с этим id.
import { readFileSync, readdirSync } from 'node:fs';
import { parseLesson } from './markdown.mjs';

export function readCourse() {
  const dir = (lang) => new URL(`../lessons/${lang}/`, import.meta.url);
  const files = readdirSync(dir('ru')).filter((f) => f.endsWith('.md')).sort();
  const number = Object.fromEntries(files.map((f, k) => [f.replace(/^\d+-|\.md$/g, ''), k + 1]));
  const read = (lang, file) => readFileSync(new URL(file, dir(lang)), 'utf8').replace(/\{\{([a-z-]+)\}\}/g, (all, id) => {
    if (!number[id]) throw new Error(`${lang}/${file}: нет урока ${id}`);
    return number[id];
  });
  const load = (lang, file, base) => parseLesson(read(lang, file), file, base);
  const ru = files.map((f) => load('ru', f, null));
  const en = files.map((f, k) => load('en', f, ru[k]));
  return { ru, en };
}
