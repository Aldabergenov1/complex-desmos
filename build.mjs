// Bundles everything into a single contour.html that opens with a double click.
// Modules go in dependency order. Each one becomes a function, so names do not clash.
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('./', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const done = new Map(), calcParts = [], siteParts = [];

const cmu = read('vendor/cmu/cmu.css').replace(/url\((.+?)\)/g, (_, file) => `url(data:font/woff;base64,${readFileSync(new URL(`vendor/cmu/${file}`, root)).toString('base64')})`);

/** Adds a module and everything it imports to parts. Imports are "import * as" or "import { … }" from a neighbouring file. */
function bundle(name, parts) {
  if (done.has(name)) return done.get(name);
  const id = `m_${name.replace('.js', '').replace('/', '_')}`, folder = name.slice(0, name.indexOf('/') + 1);
  done.set(name, id);
  const names = [];
  const code = read(name)
    .replace(/^import \* as (\w+) from '\.\/(.+?)';$/gm, (_, as, file) => `const ${as} = ${bundle(folder + file, parts)};`)
    .replace(/^import \{([^}]+)\} from '\.\/(.+?)';$/gm, (_, list, file) => `const {${list}} = ${bundle(folder + file, parts)};`)
    .replace(/^export (const|function|class) (\w+)/gm, (_, kind, n) => { names.push(n); return `${kind} ${n}`; });
  if (/^(import|export) /m.test(code)) throw new Error(`Unparsed import/export in ${name}`);
  parts.push(`const ${id} = (() => {\n${code}\nreturn { ${names.join(', ')} };\n})();`);
  return id;
}

/** The whole program as one script. The tests import modules one by one; only here can a clash of names in the glued code show up. */
function script(entry, parts) {
  bundle(entry, parts);
  const code = `'use strict';\n${parts.join('\n')}`;
  new Function(code);
  return code;
}
const calcScript = script('src/app.js', calcParts), siteScript = script('site/site.js', siteParts);
const html = read('index.html')
  .replace('<link rel="stylesheet" href="vendor/cmu/cmu.css">', () => `<style>\n${cmu}</style>`)
  .replace('<link rel="stylesheet" href="style.css">', () => `<style>\n${read('style.css')}</style>`)
  .replace('<script type="module" src="src/app.js"></script>', () => `<script>\n${calcScript}\n</script>`);
writeFileSync(new URL('contour.html', root), html);
console.log(`contour.html: ${(html.length / 1024).toFixed(0)} KB`);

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
  .replace('/*STYLE*/', () => katexCss + cmu + read('site/site.css'))
  .replace('<!--LESSONS-->', () => texts)
  .replace('/*LIST*/null', () => closeSafe(JSON.stringify(list)))
  .replace('<!--CALC-->', () => closeSafe(calc))
  .replace('/*KATEX*/', () => closeSafe(read('vendor/katex/katex.min.cjs')))
  .replace('/*SCRIPT*/', () => closeSafe(siteScript));
writeFileSync(new URL('course.html', root), page);
console.log(`course.html: ${(page.length / 1024).toFixed(0)} KB, lessons: ${course.ru.length}`);
