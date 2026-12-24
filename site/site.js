// Pages: #  roadmap,  #lesson/<id>  or  #lesson/<id>/<block>  lesson,  #calc  or  #calc/<scene>  calculator,  #index  search and cheat sheet.
// The build puts next to this script: LESSONS: { ru: [{ id, title, stage, short, tasks, terms }], en: […] }, the lesson texts
// in <script type="text/html">, and katex.

import { TEXT } from './text.js';
import { createSheet } from './sheet.js';
import { createGuide } from './guide.js';

const $ = (id) => document.getElementById(id);
const store = {
  get(key, fallback) { try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* storage is blocked */ } },
  json(key, fallback) { try { return JSON.parse(this.get(key, '')) ?? fallback; } catch { return fallback; } },
};
function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

let lang = store.get('contour-lang', 'ru') === 'en' ? 'en' : 'ru';
let theme = store.get('contour-theme', null) || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
const t = () => TEXT[lang];
const lessons = () => LESSONS[lang];

const marked = new Set(store.json('contour-done', []));   // marked by hand or fully solved
const solved = store.json('contour-solved', {});          // lesson id -> numbers of solved problems
let lastLesson = store.get('contour-last', '');

// ---------- calculator: one for the whole site, only its scene and place change ----------

let calcReady = null;
function calculator() {
  calcReady ??= new Promise((resolve) => {
    const frame = document.createElement('iframe');
    frame.title = t().calc;
    frame.allow = 'clipboard-write';
    frame.onload = () => {
      const kontur = frame.contentWindow.kontur;
      kontur.lang(lang); kontur.theme(theme);
      resolve(kontur);
    };
    frame.srcdoc = $('calc-source').textContent.replaceAll('<\\/script', '</script');
    $('calc').append(frame);
  });
  return calcReady;
}

// On a phone the calculator lies in a folding sheet. A folded one does not load scenes: the last one waits in `waiting`.
const narrow = matchMedia('(max-width: 1000px)');
let waiting = null;

const sheet = createSheet((folded) => {
  if (!folded) loadWaiting();
  sleepOrWake();
});
const hidden = () => narrow.matches && sheet.folded && document.body.dataset.page === 'lesson';
const sleepOrWake = () => calcReady?.then((calc) => calc.sleep(hidden()));

async function loadWaiting() {
  const block = waiting;
  waiting = null;
  if (!block) return;
  const calc = await calculator();
  if (block.classList.contains('on')) calc.lesson(JSON.parse(block.dataset.scene));
}

/** Makes the scene of the block current. asked: the reader pressed a button, so a folded sheet opens. */
async function showScene(block, asked = false) {
  for (const b of document.querySelectorAll('[data-scene].on')) b.classList.remove('on');
  block.classList.add('on');
  $('sheet-title').textContent = block.querySelector('h3')?.textContent || t().calc;
  waiting = block;
  if (asked && narrow.matches) { sheet.open(); block.scrollIntoView({ block: 'start' }); }
  if (!hidden()) await loadWaiting();
}

narrow.addEventListener('change', () => { sheet.fold(); if (!hidden()) loadWaiting(); sleepOrWake(); });
// Typing an answer needs the text, not the calculator: together with the keyboard they do not fit.
$('text').addEventListener('focusin', (e) => { if (e.target.matches('input') && narrow.matches) sheet.fold(); });

// ---------- roadmap ----------

const at = (k, r) => { const a = (2 * Math.PI * k) / lessons().length; return [r * Math.cos(a), -r * Math.sin(a)]; };

function drawRing() {
  const list = lessons(), total = list.length, R = 200, r = Math.min(17, (0.94 * Math.PI * R) / total);
  const light = theme === 'dark' ? '0.62 0.115' : '0.74 0.125';
  const stops = Array.from({ length: 25 }, (_, k) => `oklch(${light} ${28.6 - k * 15}) ${k * 15}deg`);
  const rings = [100, 50, 25, 12.5, 6.25].map((p) => `rgb(20 28 40 / .0) ${p / 2}%, rgb(20 28 40 / .2) ${p}%`).reverse();
  let reached = 0;
  while (reached < total && marked.has(list[reached].id)) reached++;
  const [ex, ey] = at(reached, R), [ax, ay] = at(0.5, R);
  const arc = reached === 0 ? '' : reached === total ? `<circle r="${R}" class="path"/>`
    : `<path d="M ${R} 0 A ${R} ${R} 0 ${reached / total > 0.5 ? 1 : 0} 0 ${ex} ${ey}" class="path"/>`;
  $('ring').innerHTML = `<div class="disc" style="background: radial-gradient(circle closest-side, ${rings.join(', ')}), conic-gradient(from 90deg, ${stops.join(', ')})"></div>
    <svg viewBox="-260 -260 520 520" role="group" aria-label="${t().ring}">
      <circle r="${R}" fill="none" stroke="rgb(16 23 34 / .7)" stroke-width="8"/><circle r="${R}" fill="none" stroke="#fff" stroke-width="4"/>${arc}
      <path d="M -9 7 L 0 -11 L 9 7 Z" fill="#fff" stroke="#1b2330" stroke-width="1.5" transform="translate(${ax} ${ay}) rotate(${-180 / total})"/>
      <circle r="112" class="hub"/><text class="center" id="center"></text>
      ${list.map((l, k) => { const [x, y] = at(k, R); return `<a class="node${marked.has(l.id) ? ' done' : ''}" href="#lesson/${l.id}" data-k="${k}" aria-label="${t().lesson(k + 1)}: ${l.title}" transform="translate(${x} ${y})"><circle r="${r}"/><text style="font-size: ${1.05 * r}px">${k + 1}</text></a>`; }).join('')}
    </svg>`;
  const say = (text) => {
    const lines = [''];
    for (const w of text.split(' ')) if (lines.at(-1) && (lines.at(-1) + ' ' + w).length > 15) lines.push(w); else lines[lines.length - 1] = `${lines.at(-1)} ${w}`.trim();
    $('center').replaceChildren(...lines.map((line, k) => {
      const span = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
      span.setAttribute('x', 0); span.setAttribute('y', 8 + 30 * (k - (lines.length - 1) / 2)); span.textContent = line;
      return span;
    }));
  };
  const rest = t().passed(marked.size, total);
  say(rest);
  for (const n of $('ring').querySelectorAll('.node')) {
    n.onpointerenter = n.onfocus = () => say(list[n.dataset.k].title);
    n.onpointerleave = n.onblur = () => say(rest);
  }
}

function showMap() {
  const list = lessons();
  drawRing();
  $('stages').replaceChildren(...[...new Set(list.map((l) => l.stage))].flatMap((stage) => [
    el('h2', { textContent: stage }),
    el('ol', {}, ...list.flatMap((l, k) => (l.stage !== stage ? [] : [el('li', {},
      el('a', { href: `#lesson/${l.id}`, className: marked.has(l.id) ? 'done' : '' },
        el('span', { className: 'n', textContent: k + 1 }),
        el('span', {}, el('b', { textContent: l.title }), marked.has(l.id) ? ` (${t().done})` : '', el('small', { textContent: l.short })),
      ))]))),
  ]));
  const next = list.find((l) => !marked.has(l.id)) || list[0];
  $('go').href = `#lesson/${next.id}`;
  $('go').textContent = `${marked.size === 0 ? t().start : marked.size === list.length ? t().repeat : t().resume}: ${next.title}`;
}

// ---------- problems ----------

const button = (text, className, onclick) => el('button', { type: 'button', textContent: text, className, onclick });

function verdict(box, kind, ...content) {
  box.className = `verdict ${kind}`;
  box.replaceChildren(...content);
  box.hidden = false;
}
const html = (text) => typeset(el('span', { innerHTML: text }));

/** Renders the formulas that site/markdown.mjs left as TeX. */
function typeset(root) {
  for (const node of root.querySelectorAll('.tex')) katex.render(node.textContent, node, { displayMode: node.classList.contains('display'), strict: false });
  return root;
}

const setup = {
  // One choice per attempt: after an answer the options are locked until "Try again" is pressed.
  quiz(node, win) {
    const options = [...node.querySelectorAll('.option')];
    const reset = button(t().again, 'plain', () => {
      for (const o of options) { o.disabled = false; o.classList.remove('right', 'wrong'); o.nextElementSibling.hidden = true; }
      reset.hidden = true;
      options[0].focus();
    });
    reset.hidden = true;
    node.append(reset);
    for (const o of options) {
      o.onclick = () => {
        const right = o.dataset.right === 'true';
        for (const other of options) other.disabled = true;
        o.classList.add(right ? 'right' : 'wrong');
        o.nextElementSibling.hidden = false;
        reset.hidden = right;
        if (right) win();
      };
    }
  },

  input(node, win) {
    const spec = JSON.parse(node.dataset.spec), solution = node.querySelector('.solution'), hint = node.querySelector('.hint');
    const field = el('input', { type: 'text', autocomplete: 'off', spellcheck: false, placeholder: spec.variable ? t().placeholderF(spec.variable) : t().placeholder });
    field.setAttribute('aria-label', t().answer);
    const result = el('div', { hidden: true });
    result.setAttribute('role', 'status');
    const reveal = button(t().solution, 'plain', () => { solution.hidden = false; reveal.hidden = true; });
    reveal.hidden = true;
    const form = el('form', {}, field, el('button', { textContent: t().check, className: 'main' }));
    form.onsubmit = async (e) => {
      e.preventDefault();
      const r = (await calculator()).checkAnswer(spec, field.value);
      const readAs = r.shown ? ` ${t().readAs(r.shown)}` : '';
      if (r.status === 'error') { verdict(result, 'wrong', r.say); return; }
      if (r.status === 'right') {
        verdict(result, 'right', t().right + readAs);
        solution.hidden = false; reveal.hidden = true;
        if (hint) hint.hidden = true;
        win();
        return;
      }
      verdict(result, 'wrong', t().wrong + readAs + ' ', html(r.say));
      if (hint) hint.hidden = false;
      reveal.hidden = !solution.hidden;
    };
    node.querySelector('h3').after(form, result);
    node.append(reveal);
  },

  do(node, win) {
    const spec = JSON.parse(node.dataset.spec), result = el('div', { hidden: true });
    result.setAttribute('role', 'status');
    node.append(el('div', { className: 'actions' }, button(t().check, 'main', async () => {
      if (!node.classList.contains('on') || waiting === node) { await showScene(node, true); verdict(result, '', t().open); return; }
      const ok = (await calculator()).checkScene(spec.checks, spec.keep);
      verdict(result, ok ? 'right' : 'wrong', ok ? t().right : t().notYet);
      if (ok) win();
    })), result);
  },
};

// ---------- search and cheat sheet ----------

const lessonSource = (id) => document.querySelector(`script[data-lang="${lang}"][data-id="${id}"]`).textContent;

const guides = {}; // one for a language, built at the first visit
function showGuide() {
  if (!guides[lang]) {
    const box = el('div');
    guides[lang] = { box, show: createGuide({ page: box, el, typeset, lessons: lessons(), source: lessonSource, t: t() }) };
  }
  $('index').replaceChildren(guides[lang].box);
  guides[lang].show();
}
window.addEventListener('keydown', (e) => {
  if (e.key !== '/' || e.ctrlKey || e.metaKey || e.target.closest?.('input, textarea, select')) return;
  e.preventDefault();
  location.hash = 'index';
});

// ---------- lesson ----------

/** block: number of the block to stop at, when the reader comes from the search. */
function openLesson(id, block) {
  const list = lessons(), k = list.findIndex((l) => l.id === id), lesson = list[k];
  const article = typeset(el('article', { innerHTML: lessonSource(id) }));
  const target = article.children[block]; // before anything is added to the article
  const count = el('p', { className: 'count' });
  const mark = button('', 'mark-done', () => { if (marked.has(id)) marked.delete(id); else marked.add(id); progress(); });

  const mine = () => new Set(solved[id] || []);
  function progress() {
    const done = mine();
    count.textContent = t().tasks(done.size, lesson.tasks);
    mark.textContent = marked.has(id) ? t().unmark : t().mark;
    for (const node of article.querySelectorAll('.task')) node.classList.toggle('solved', done.has(+node.dataset.task));
    store.set('contour-done', JSON.stringify([...marked]));
  }

  for (const node of article.querySelectorAll('.task')) {
    const n = +node.dataset.task;
    node.prepend(el('p', { className: 'label' }, t().task(n + 1), el('span', { className: 'badge', textContent: t().solved })));
    setup[node.dataset.kind](node, () => {
      solved[id] = [...mine().add(n)];
      store.set('contour-solved', JSON.stringify(solved));
      if (solved[id].length === lesson.tasks) marked.add(id);
      progress();
    });
  }
  for (const node of article.querySelectorAll('.guess')) {
    const reply = node.querySelector('.reply'), show = button(t().reply, 'plain', () => { reply.hidden = false; show.remove(); });
    node.prepend(el('p', { className: 'label', textContent: t().guess }));
    node.append(show);
  }
  for (const block of article.querySelectorAll('[data-scene]')) block.append(button(t().show, 'load', () => showScene(block, true)));

  const heads = [...article.querySelectorAll('h2')];
  article.prepend(
    el('p', { className: 'where', textContent: t().where(k + 1, list.length, lesson.stage) }),
    el('h1', { textContent: lesson.title }),
    el('details', { className: 'contents' }, el('summary', { textContent: t().contents }),
      el('ol', {}, ...heads.map((h) => el('li', {}, button(h.textContent, '', () => h.scrollIntoView({ block: 'start' })))))),
  );
  const link = (to, text, className = '') => el('a', { href: to ? `#lesson/${to.id}` : '#', textContent: text, className });
  const end = el('div', { className: 'end' }, count);
  if (k > 0) end.append(link(list[k - 1], t().prev));
  end.append(mark, list[k + 1] ? link(list[k + 1], t().next(list[k + 1].title), 'next') : link(null, t().toMap, 'next'));
  if (lesson.book) article.append(el('p', { className: 'book', textContent: t().book(lesson.book) }));
  article.append(end);
  progress();
  $('text').replaceChildren(article);
  sheet.fold();
  showScene(target?.dataset.scene ? target : article.querySelector('[data-scene]'));
  return target;
}

// ---------- language, theme, navigation ----------

const phone = matchMedia('(max-width: 520px)');
phone.addEventListener('change', () => applySettings());

function applySettings() {
  document.documentElement.lang = lang;
  for (const frame of document.querySelectorAll('iframe')) frame.title = t().calc;
  document.documentElement.dataset.theme = theme;
  for (const node of document.querySelectorAll('[data-text]')) node.textContent = t()[node.dataset.text];
  document.querySelector('[data-tab=map]').textContent = phone.matches ? t().mapShort : t().map;
  $('lang').textContent = lang === 'en' ? 'RU' : 'EN';
  $('lang').title = t().language;
  $('find').title = t().guide;
  $('find').setAttribute('aria-label', t().guide);
  $('theme').textContent = '◐';
  $('theme').title = t().theme;
  $('theme').setAttribute('aria-label', t().theme);
  sheet.translate(t());
  calcReady?.then((kontur) => { kontur.lang(lang); kontur.theme(theme); });
}

$('lang').onclick = () => { lang = lang === 'en' ? 'ru' : 'en'; store.set('contour-lang', lang); applySettings(); route(true); };
$('theme').onclick = () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  store.set('contour-theme', theme);
  applySettings();
  if (document.body.dataset.page === 'map') drawRing();
};

async function route(sameSpot) {
  const [page, ...tail] = location.hash.slice(1).split('/'), arg = tail.join('/');
  const id = tail[0], known = page === 'lesson' && lessons().some((l) => l.id === id);
  const name = known ? 'lesson' : ['calc', 'index'].includes(page) ? page : 'map';
  document.body.dataset.page = name;
  sleepOrWake();
  if (known) { lastLesson = id; store.set('contour-last', id); }
  const n = Math.max(0, lessons().findIndex((l) => l.id === lastLesson));
  $('tab-lesson').href = `#lesson/${lessons()[n].id}`;
  $('tab-lesson').textContent = t().lesson(n + 1);
  for (const a of document.querySelectorAll('[data-tab]')) if (a.dataset.tab === name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  if (name === 'index') $('find').setAttribute('aria-current', 'page'); else $('find').removeAttribute('aria-current');
  document.title = name === 'index' ? `${t().guide}: ${t().brand}` : known ? `${lessons()[n].title}: ${t().brand}` : name === 'calc' ? `${t().calc}: ${t().brand}` : t().site;
  // When the language changes, stay at the same fraction of the page.
  const spot = sameSpot === true ? window.scrollY / Math.max(1, document.documentElement.scrollHeight) : 0;
  if (name === 'map') showMap();
  else if (name === 'index') showGuide();
  else if (known) {
    const target = openLesson(id, sameSpot === true ? undefined : tail[1]);
    if (target) {
      if (target.tagName === 'DETAILS') target.open = true;
      target.classList.add('target');
      target.scrollIntoView({ block: 'start', behavior: 'instant' });
      return;
    }
  }
  else if (sameSpot !== true) { const calc = await calculator(); if (document.body.dataset.page === 'calc') calc.calculator(arg); }
  window.scrollTo({ top: spot * document.documentElement.scrollHeight, behavior: 'instant' });
}
window.addEventListener('hashchange', () => route(false));
applySettings();
route(false);
