'use strict';
// Pages: #  roadmap,  #lesson/<id>  lesson,  #calc  or  #calc/<scene>  calculator.
// LESSONS: { ru: [{ id, title, stage, short, tasks }], en: […] }, the texts are in <script type="text/html">.

const TEXT = {
  ru: {
    brand: 'Контур', map: 'Дорожная карта', calc: 'Калькулятор', lesson: (n) => `Урок ${n}`,
    heading: 'Основы ТФКП за один обход', site: 'Контур: основы ТФКП',
    intro: 'Сорок пять уроков: от умножения точек плоскости до вычетов, обтекания крыла, геометрии Лобачевского и критерия Найквиста. Многие объяснения опираются на книгу Тристана Нидэма Visual Complex Analysis. Нужны производные, интегралы и немного терпения. Рядом с текстом открыт калькулятор, в нём можно всё потрогать, а в конце каждого урока есть задачи.',
    start: 'Начать', resume: 'Продолжить', repeat: 'Повторить', passed: (n, all) => `Пройдено ${n}\u00a0из\u00a0${all}`, done: 'пройден',
    where: (n, all, stage) => `Урок ${n} из ${all}. ${stage}`, contents: 'В этом уроке', ring: 'Уроки на контуре вокруг нуля',
    show: 'Показать', check: 'Проверить', again: 'Ещё раз', solution: 'Показать решение', task: (n) => `Задача ${n}`,
    right: 'Верно.', wrong: 'Пока нет.', readAs: (v) => `Прочитано как ${v}.`, solved: 'решена',
    open: 'Сцена открыта. Теперь добейся условия и проверь ещё раз.', notYet: 'Условие пока не выполнено.',
    placeholder: 'например 2πi или 1/2', placeholderF: (v) => `формула от ${v}`, tasks: (n, all) => `Решено задач: ${n} из ${all}`,
    mark: 'Отметить пройденным', unmark: 'Снять отметку', prev: 'Назад', next: (t) => `Дальше: ${t}`, toMap: 'К дорожной карте',
    theme: 'Тёмная или светлая тема', language: 'English version', answer: 'Ответ', guess: 'Сначала угадай', reply: 'Показать ответ',
    book: (s) => `Подробнее у Нидэма, Visual Complex Analysis: §${s}`,
  },
  en: {
    brand: 'Contour', map: 'Roadmap', calc: 'Calculator', lesson: (n) => `Lesson ${n}`,
    heading: 'Complex analysis in one loop', site: 'Contour: basics of complex analysis',
    intro: 'Forty-five lessons, from multiplying points of the plane to residues, the flow past a wing, hyperbolic geometry and the Nyquist criterion. Many explanations draw on Tristan Needham\'s Visual Complex Analysis. You need derivatives, integrals and some patience. A calculator sits next to the text so you can try everything, and every lesson ends with problems.',
    start: 'Start', resume: 'Continue', repeat: 'Review', passed: (n, all) => `Done: ${n}\u00a0of\u00a0${all}`, done: 'done',
    where: (n, all, stage) => `Lesson ${n} of ${all}. ${stage}`, contents: 'In this lesson', ring: 'Lessons on a contour around zero',
    show: 'Show', check: 'Check', again: 'Try again', solution: 'Show the solution', task: (n) => `Problem ${n}`,
    right: 'Correct.', wrong: 'Not yet.', readAs: (v) => `Read as ${v}.`, solved: 'solved',
    open: 'The scene is open. Now reach the goal and check again.', notYet: 'The condition is not met yet.',
    placeholder: 'for example 2πi or 1/2', placeholderF: (v) => `a formula in ${v}`, tasks: (n, all) => `Problems solved: ${n} of ${all}`,
    mark: 'Mark as done', unmark: 'Remove the mark', prev: 'Back', next: (t) => `Next: ${t}`, toMap: 'To the roadmap',
    theme: 'Dark or light theme', language: 'Русская версия', answer: 'Answer', guess: 'Guess first', reply: 'Show the answer',
    book: (s) => `More in Needham, Visual Complex Analysis: §${s}`,
  },
};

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

async function showScene(block) {
  for (const b of document.querySelectorAll('[data-scene].on')) b.classList.remove('on');
  block.classList.add('on');
  const calc = await calculator();
  if (block.classList.contains('on')) calc.lesson(JSON.parse(block.dataset.scene));
}

// ---------- roadmap ----------

const at = (k, r) => { const a = (2 * Math.PI * k) / lessons().length; return [r * Math.cos(a), -r * Math.sin(a)]; };

function drawRing() {
  const list = lessons(), total = list.length, R = 200;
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
      ${list.map((l, k) => { const [x, y] = at(k, R); return `<a class="node${marked.has(l.id) ? ' done' : ''}" href="#lesson/${l.id}" data-k="${k}" aria-label="${t().lesson(k + 1)}: ${l.title}" transform="translate(${x} ${y})"><circle r="17"/><text>${k + 1}</text></a>`; }).join('')}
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
const html = (text) => el('span', { innerHTML: text });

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
      if (!node.classList.contains('on')) { await showScene(node); verdict(result, '', t().open); return; }
      const ok = (await calculator()).checkScene(spec.checks, spec.keep);
      verdict(result, ok ? 'right' : 'wrong', ok ? t().right : t().notYet);
      if (ok) win();
    })), result);
  },
};

// ---------- lesson ----------

function openLesson(id) {
  const list = lessons(), k = list.findIndex((l) => l.id === id), lesson = list[k];
  const article = el('article', { innerHTML: document.querySelector(`script[data-lang="${lang}"][data-id="${id}"]`).textContent });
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
  for (const block of article.querySelectorAll('[data-scene]')) block.append(button(t().show, 'load', () => showScene(block)));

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
  showScene(article.querySelector('[data-scene]'));
}

// ---------- language, theme, navigation ----------

function applySettings() {
  document.documentElement.lang = lang;
  for (const frame of document.querySelectorAll('iframe')) frame.title = t().calc;
  document.documentElement.dataset.theme = theme;
  for (const node of document.querySelectorAll('[data-text]')) node.textContent = t()[node.dataset.text];
  $('lang').textContent = lang === 'en' ? 'RU' : 'EN';
  $('lang').title = t().language;
  $('theme').textContent = '◐';
  $('theme').title = t().theme;
  $('theme').setAttribute('aria-label', t().theme);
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
  const known = page === 'lesson' && lessons().some((l) => l.id === arg);
  const name = known ? 'lesson' : page === 'calc' ? 'calc' : 'map';
  document.body.dataset.page = name;
  if (known) { lastLesson = arg; store.set('contour-last', arg); }
  const n = Math.max(0, lessons().findIndex((l) => l.id === lastLesson));
  $('tab-lesson').href = `#lesson/${lessons()[n].id}`;
  $('tab-lesson').textContent = t().lesson(n + 1);
  for (const a of document.querySelectorAll('[data-tab]')) if (a.dataset.tab === name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  document.title = known ? `${lessons()[n].title}: ${t().brand}` : name === 'calc' ? `${t().calc}: ${t().brand}` : t().site;
  // When the language changes, stay at the same fraction of the page.
  const spot = sameSpot === true ? window.scrollY / Math.max(1, document.documentElement.scrollHeight) : 0;
  if (name === 'map') showMap();
  else if (known) openLesson(arg);
  else if (sameSpot !== true) { const calc = await calculator(); if (document.body.dataset.page === 'calc') calc.calculator(arg); }
  window.scrollTo({ top: spot * document.documentElement.scrollHeight, behavior: 'instant' });
}
window.addEventListener('hashchange', () => route(false));
applySettings();
route(false);
