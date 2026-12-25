// Bundles the calculator into <engine>.html and the course into course.html; both open with a double click.
// With --pages the same two files go to _site/ for GitHub Pages, the course as index.html.
// Modules go in dependency order. Each one becomes a function, so names do not clash.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { posix } from 'node:path';
import { COURSE } from './course/config.js';

const root = new URL('./', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');


const cmu = read('vendor/cmu/cmu.css').replace(/url\((.+?)\)/g, (_, file) => `url(data:font/woff;base64,${readFileSync(new URL(`vendor/cmu/${file}`, root)).toString('base64')})`);

const forPages = process.argv.includes('--pages');
function publish(name, text) {
  if (!forPages) { writeFileSync(new URL(name, root), text); return; }
  mkdirSync(new URL('_site/', root), { recursive: true });
  writeFileSync(new URL(`_site/${name === 'course.html' ? 'index.html' : name}`, root), text);
}

/** Adds a module and everything it imports to parts (name -> code), dependencies first. Imports are "import * as", "import { … }" or bare, each in one line, from a relative path. */
function bundle(name, parts) {
  const id = `m_${name.replace(/\W/g, '_')}`, near = (file) => bundle(posix.join(posix.dirname(name), file), parts);
  if (parts.has(name)) return id;
  parts.set(name, ''); // a circular import finds the place taken
  const names = [];
  const code = read(name)
    .replace(/^import \* as (\w+) from '(\..+?)';$/gm, (_, as, file) => `const ${as} = ${near(file)};`)
    .replace(/^import \{([^}]+)\} from '(\..+?)';$/gm, (_, list, file) => `const {${list}} = ${near(file)};`)
    .replace(/^import '(\..+?)';$/gm, (_, file) => { near(file); return ''; })
    .replace(/^export (const|function|class) (\w+)/gm, (_, kind, n) => { names.push(n); return `${kind} ${n}`; });
  if (/^(import|export) /m.test(code)) throw new Error(`Unparsed import/export in ${name}`);
  parts.delete(name); // back to the end, after the dependencies
  parts.set(name, `const ${id} = (() => {\n${code}\nreturn { ${names.join(', ')} };\n})();`);
  return id;
}

/** The whole program as one script. The tests import modules one by one; only here can a clash of names in the glued code show up. */
function script(entry) {
  const parts = new Map(); // each script is complete: both may use the same module
  bundle(entry, parts);
  const code = `'use strict';\n${[...parts.values()].join('\n')}`;
  new Function(code);
  const ready = new Set();
  for (const [name, text] of parts) {
    for (const [id] of text.matchAll(/(?<=^const .* = )m_\w+(?=;$)/gm)) if (!ready.has(id)) throw new Error(`${name} uses ${id} before it is defined`);
    ready.add(`m_${name.replace(/\W/g, '_')}`);
  }
  return code;
}
const calcScript = script('src/app.js'), siteScript = script('site/site.js');
const html = read('index.html')
  .replace('<link rel="stylesheet" href="vendor/cmu/cmu.css">', () => `<style>\n${cmu}</style>`)
  .replace('<link rel="stylesheet" href="style.css">', () => `<style>\n${read('style.css')}</style>`)
  .replace('<script type="module" src="src/app.js"></script>', () => `<script>\n${calcScript}\n</script>`);
publish(`${COURSE.engine}.html`, html);
console.log(`${COURSE.engine}.html: ${(html.length / 1024).toFixed(0)} KB`);

// ---------- the lesson site: course.html, with the calculator embedded ----------
const { readCourse } = await import('./site/course.mjs');
const course = readCourse();
const closeSafe = (text) => text.replaceAll('</script', '<\\/script');
const list = Object.fromEntries(Object.entries(course).map(([lang, all]) => [lang, all.map(({ id, title, stage, short, tasks, book, terms }) => ({ id, title, stage, short, tasks, book, terms }))]));
const texts = Object.entries(course).flatMap(([lang, all]) => all.map((l) => `<script type="text/html" data-lang="${lang}" data-id="${l.id}">${closeSafe(l.html)}</script>`)).join('\n');

const font = (file) => `url(data:font/woff2;base64,${readFileSync(new URL(`vendor/katex/${file}`, root)).toString('base64')}) format("woff2")`;
const unused = /KaTeX_(Caligraphic|Fraktur|SansSerif|Script|Typewriter)/;
const katexCss = read('vendor/katex/katex.min.css').replace(/@font-face\{[^}]*\}/g, (face) => (unused.test(face) ? ''
  : face.replace(/src:url\((fonts\/[^)]+\.woff2)\)[^}]*/, (_, file) => `src:${font(file)}`)));

const calc = html.replace('<html lang="ru">', '<html lang="ru" data-embedded="yes">');
const page = read('site/index.html')
  .replace('/*STYLE*/', () => katexCss + cmu + read('site/site.css') + read('course/map.css'))
  .replace('<!--TITLE-->', () => COURSE.ru.site)
  .replace('<!--ICON-->', () => COURSE.icon)
  .replace('<!--LESSONS-->', () => texts)
  .replace('/*LIST*/null', () => closeSafe(JSON.stringify(list)))
  .replace('<!--CALC-->', () => closeSafe(calc))
  .replace('/*KATEX*/', () => closeSafe(read('vendor/katex/katex.min.cjs')))
  .replace('/*SCRIPT*/', () => closeSafe(siteScript));
publish('course.html', page);
console.log(`course.html: ${(page.length / 1024).toFixed(0)} KB, lessons: ${course.ru.length}`);
