// State, rows, mouse. Data flows one way: state.rows -> buildScene -> drawing.
import { buildScene } from './scene.js';
import { riemannSum } from './contour.js';
import { Portrait } from './portrait.js';
import { Plane, drawContour, drawCross, drawImage, drawTrace, fitTrace, imageBounds, imageOf, niceStep } from './draw.js';
import { applyDrag, digitsFor, handles, hit, simplify } from './edit.js';
import { round, show, showPi, write } from './format.js';
import { modulus, sub } from './complex.js';
import { EXAMPLES } from './examples.js';
import { T, getLang, setLang, tr, translatePage } from './i18n.js';
import { applyTheme, colors, systemTheme } from './theme.js';
import { checkAnswer, checkScene } from './answers.js';
import { Flow } from './flow.js';
import { drawSphere } from './sphere.js';
import { drawRelief } from './relief.js';
import { drawSheets, lift } from './sheets.js';

const $ = (id) => document.getElementById(id);
const STORE = 'contour-scene';
let nextId = 1;
const makeRow = (text = '', min = -5, max = 5, step = 0) => ({ id: nextId++, text, min, max, step }); // step 0: the step is chosen automatically

const state = { rows: [], view: { x: 0, y: 0, size: 2.5 }, mode: 1, plotId: null, traceId: null, tool: 'move', s: 1, steps: 0, hint: '', panel: 'sum', field: false };
const turn = { yaw: -0.5, tilt: 0.35 };
let persist = true, compact = false;
let scene, grips = [], plotError = null, draft = null, playing = 0;

const portrait = new Portrait($('gl'));
const plane = new Plane($('over'));
const trace = new Plane($('trace'));
const traceFit = { scale: 0 };
const flow = new Flow($('flow'), plane);

// ---------- scene ----------

function recompute() {
  scene = buildScene(state.rows);
  grips = handles(scene);
  const ok = (id, test) => scene.items.some((it) => it.id === id && test(it));
  const isPlot = (it) => it.kind === 'func' && it.params.length === 1;
  const isTrace = (it) => Boolean(it.trace);
  // -1 means "portrait switched off by hand". A row with a typo is kept: it is probably being edited.
  if (state.plotId !== -1 && !ok(state.plotId, (it) => isPlot(it) || it.error)) state.plotId = scene.items.find((it) => isPlot(it) && !it.error)?.id ?? null;
  if (!ok(state.traceId, (it) => isTrace(it) || it.error)) state.traceId = scene.items.find(isTrace)?.id ?? null;
  updateRows();
  requestDraw();
  save();
}

const itemOf = (id) => scene.items.find((it) => it.id === id);
const activeTrace = () => itemOf(state.traceId)?.trace || null;

// ---------- drawing ----------

let queued = false;
function requestDraw() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => { queued = false; draw(); });
}

// Phones have a density of 3 and more: beyond 2 the eye sees no gain, but the shader has twice the work.
const density = () => Math.min(2, window.devicePixelRatio || 1);

function fitCanvas(canvas, target) {
  const box = canvas.parentElement.getBoundingClientRect(), dpr = density();
  const w = Math.max(1, Math.round(box.width * dpr)), h = Math.max(1, Math.round(box.height * dpr));
  if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  if (target) { target.w = box.width; target.h = box.height; }
}

function draw() {
  const dpr = density();
  // In a lesson the second plane is visible only when it has something to show.
  document.documentElement.classList.toggle('no-panel', compact && state.panel === 'sum' && !activeTrace());
  if (!$('plane').clientWidth || $('plane').clientHeight < 20) return; // the page is hidden or folded
  fitCanvas($('gl')); fitCanvas($('flow')); fitCanvas($('over'), plane); fitCanvas($('trace'), trace);
  plane.view = { x: state.view.x, y: state.view.y, scale: (2 * state.view.size) / Math.min(plane.w, plane.h) };

  const plotted = itemOf(state.plotId);
  const before = plotError;
  plotError = null;
  let plot = null;
  try { if (plotted?.fn) plot = scene.plot(plotted); portrait.draw(plot, plane.view, state.mode, dpr); } catch (e) { plotError = e.message; plot = null; portrait.gl && portrait.draw(null, plane.view, 0, dpr); }
  if (before !== plotError) updateRows();

  const fieldOn = state.field && plot && !plotted.error;
  $('gl').classList.toggle('dim', Boolean(fieldOn));
  flow.show(fieldOn ? (z) => plotted.fn([z]) : null, dpr);

  plane.begin(dpr);
  plane.bare = !plot; // without a portrait there is a white or dark sheet under the lines
  plane.axes(plot && !fieldOn
    ? { line: 'rgba(255,255,255,.28)', axis: 'rgba(255,255,255,.95)', text: '#fff', halo: 'rgba(16,23,34,.7)' }
    : { line: colors.grid, axis: colors.axis, text: colors.label });
  const t = activeTrace();
  for (const it of scene.items) if (it.contour) drawContour(plane, it.contour, it.name, t?.contour === it.contour);
  if (draft) drawContour(plane, draft, '', true);
  for (const g of grips) if (g.z) { plane.dot(g.z, g.mode === 'radius' ? 4.5 : 5.5, '#fff'); if (g.label) plane.tag(g.label, g.z, 10, -12); }
  for (const it of scene.items) if (it.trace) for (const z of [...it.trace.singular, ...it.trace.jumps]) drawCross(plane, z, '#d92d20');

  for (const it of shownPoints()) if (it.kind === 'const') { plane.dot(it.value, 5.5, '#101722', '#fff', 2); plane.tag(it.name, it.value, 10, -12); }

  trace.begin(dpr);
  if (state.panel === 'image') drawImages(plotted); else if (state.panel === 'sphere') drawBall(plot && plotted); else if (state.panel === 'relief') drawLand(plot && plotted); else if (state.panel === 'sheets') drawSurface(plot && plotted); else drawIntegral(t);
}

const contoursOf = () => scene.items.filter((it) => it.contour);
const canPlay = () => (state.panel === 'relief' ? false : state.panel !== 'sum' ? contoursOf().length > 0 : Boolean(activeTrace()));

function drawLand(plotted) {
  $('controls').hidden = true;
  $('trace-empty').textContent = plotted ? '' : T`Включи портрет функции, и здесь появится рельеф её модуля.`;
  $('trace-title').textContent = T`Рельеф |f|, его можно вращать`;
  if (plotted) drawRelief(trace, (z) => plotted.fn([z]), state.view, turn);
}

function drawSurface(plotted) {
  const list = contoursOf();
  $('controls').hidden = !plotted || !list.length;
  $('steps').parentElement.hidden = true;
  $('trace-empty').textContent = plotted ? '' : T`Включи портрет функции, и здесь появятся все её ветви.`;
  $('trace-title').textContent = '';
  if (!plotted) return;
  let surface;
  try { surface = scene.sheets(plotted); } catch (e) { $('trace-empty').textContent = e.message; $('controls').hidden = true; return; }
  const paths = list.map((it) => lift(surface, it.contour));
  const height = drawSheets(trace, surface, paths, state.view, turn, state.s);
  const round = list.length === 1 && list[0].contour.closed && paths[0].length ? paths[0] : null;
  $('trace-title').textContent = round
    ? T`После обхода ${list[0].name || ''}: ${show(round[0].v, 1e-6, 4)} → ${show(round.at(-1).v, 1e-6, 4)}`
    : T`Листов: ${surface.count}, высота ${height} ${plotted.name || 'f'}`;
  if (state.s < 1) for (const it of list) plane.dot(it.contour.at(state.s), 7, '#f97316', '#fff', 2.5);
}

// Points visible both on the plane and on the sphere: given and computed ones.
const shownPoints = () => scene.items.filter((it) => it.value && it.name && !it.integral && !it.error &&
  (it.kind === 'point' || (it.kind === 'const' && (it.derivedPoint || Math.abs(it.value[1]) > 1e-12))));

function drawBall(plotted) {
  const list = contoursOf();
  $('controls').hidden = !list.length;
  $('steps').parentElement.hidden = true;
  $('trace-empty').textContent = '';
  $('trace-title').textContent = T`Сфера Римана, её можно вращать`;
  drawSphere(trace, list, shownPoints(), plotted ? (z) => plotted.fn([z]) : null, state.s, turn);
  if (state.s < 1) for (const it of list) plane.dot(it.contour.at(state.s), 7, '#f97316', '#fff', 2.5);
}

function drawImages(plotted) {
  const list = plotted?.fn && !plotted.error ? contoursOf() : [];
  $('controls').hidden = !list.length;
  $('steps').parentElement.hidden = true;
  $('trace-empty').textContent = list.length ? '' : T`Нужны функция с включённым портретом и контур. Здесь появится образ контура.`;
  const f = (z) => plotted.fn([z]), fname = plotted?.name || 'f';
  const images = list.map((it) => imageOf(f, it.contour));
  const turns = images.length === 1 ? images[0].turns : null;
  $('trace-title').textContent = turns === null ? T`Плоскость w = f(z)` : T`Плоскость w, оборотов вокруг нуля: ${turns}`.replace('-', '−');
  if (!list.length) return;
  fitTrace(trace, imageBounds(images), traceFit);
  trace.axes({ line: colors.grid, axis: colors.axis, text: colors.label });
  images.forEach((m, k) => drawImage(trace, m, state.s, list[k].name && `${fname}(${list[k].name})`));
  trace.dot([0, 0], 3.5, colors.ink, null);
  if (state.s < 1) for (const it of list) plane.dot(it.contour.at(state.s), 7, '#f97316', '#fff', 2.5);
}

function drawIntegral(t) {
  const usable = t && t.status !== 'singular';
  $('steps').parentElement.hidden = false;
  $('controls').hidden = !usable;
  $('trace-empty').textContent = usable ? ''
    : t ? T`Контур проходит через особенность. Интеграл расходится, сдвинь контур.`
      : T`Нарисуй контур на плоскости. Здесь появится сумма шагов f(z)·dz: её конец и есть интеграл.`;
  const it = itemOf(state.traceId);
  $('trace-title').textContent = !t ? T`Плоскость интеграла`
    : t.isWhole ? it.text.trim() : T`Сам интеграл из строки ${it.name || it.text.trim()}, без множителей`;
  if (!usable) return;
  const riemann = state.steps ? riemannSum(t.f, t.contour, state.steps) : null;
  if (riemann) $('trace-title').textContent = T`Сумма из ${state.steps} шагов: ${show(riemann.at(-1).w, 1e-9, 4)}`;
  fitTrace(trace, [...t.leaves, ...(riemann || [])].map((l) => l.w), traceFit);
  trace.axes({ line: colors.grid, axis: colors.axis, text: colors.label });
  drawTrace(trace, t, state.s, riemann);
  if (riemann) for (const p of riemann) plane.dot(p.z, 3, '#fff');
  if (state.s < 1 || playing) plane.dot(t.contour.at(state.s), 7, '#f97316', '#fff', 2.5);
}

// ---------- rows ----------

const rowNodes = new Map();

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function buildRow(row) {
  const mark = el('button', { className: 'mark', type: 'button', onclick: () => clickMark(row) }, el('i'));
  const text = el('input', {
    className: 'text', value: row.text, spellcheck: false, autocomplete: 'off',
    oninput: () => { row.text = text.value; recompute(); },
    onkeydown: (e) => rowKey(e, row, text),
  });
  text.setAttribute('aria-label', T`Формула`);
  const del = el('button', { className: 'del', type: 'button', textContent: '✕', title: T`Удалить строку`, onclick: () => removeRow(row) });
  const range = el('input', {
    type: 'range', oninput: () => {
      const it = itemOf(row.id);
      row.text = `${row.text.slice(0, it.rhsStart)} ${range.value}`;
      recompute();
    },
  });
  range.setAttribute('aria-label', T`Значение`);
  const bound = (key, label) => {
    const n = el('input', { type: 'number', step: 'any', value: row[key], onchange: () => { if (n.value !== '' && Number.isFinite(+n.value)) row[key] = +n.value; recompute(); } });
    n.setAttribute('aria-label', label);
    return n;
  };
  const min = bound('min', T`Минимум`), max = bound('max', T`Максимум`);
  const slider = el('div', { className: 'slider' }, min, range, max);
  const info = el('div', { className: 'info' });
  const root = el('div', {}, mark, text, del, slider, info);
  return { root, mark, text, slider, range, min, max, info };
}

function renderRows() {
  const live = new Set(state.rows.map((r) => r.id));
  for (const id of rowNodes.keys()) if (!live.has(id)) rowNodes.delete(id);
  $('rows').replaceChildren(...state.rows.map((r) => {
    if (!rowNodes.has(r.id)) rowNodes.set(r.id, buildRow(r));
    return rowNodes.get(r.id).root;
  }));
}

function updateRows() {
  state.rows.forEach((row, k) => {
    const n = rowNodes.get(row.id), it = scene.items[k];
    if (!n) return;
    if (n.text.value !== row.text) n.text.value = row.text;
    const on = it.id === state.plotId || it.id === state.traceId;
    n.root.className = `row kind-${it.kind} ${it.trace ? 'has-trace' : ''} ${on ? 'on' : ''}`;
    n.mark.title = it.kind === 'func' ? T`Показать портрет этой функции` : it.trace ? T`Показать ломаную этого интеграла` : '';
    n.mark.tabIndex = n.mark.title ? 0 : -1;
    n.slider.hidden = it.kind !== 'slider' || Boolean(it.error);
    if (!n.slider.hidden) {
      const v = it.value[0];
      if (document.activeElement !== n.range) { // the bounds expand to fit the typed number
        if (v < row.min) row.min = Math.floor(v);
        if (v > row.max) row.max = Math.ceil(v);
      }
      n.min.value = n.range.min = row.min;
      n.max.value = n.range.max = row.max;
      n.range.step = row.step || 10 ** Math.floor(Math.log10(Math.max(1e-9, row.max - row.min) / 100) + 1e-9);
      n.range.value = v;
    }
    n.info.replaceChildren(...describe(it));
  });
}

function describe(it) {
  const line = (className, text) => el('div', { className, textContent: text });
  if (it.error) return [line('bad', it.error)];
  if (it.id === state.plotId && plotError) return [line('bad', plotError)];
  const t = it.trace, out = [];
  if (t?.status === 'singular') return [line('bad', T`Контур проходит через особенность ${show(t.singular[0], 1e-7, 4)}: интеграл расходится`)];
  if (it.kind === 'const' || it.kind === 'value') {
    const err = t?.err || 0, exact = showPi(it.value), approx = show(it.value, err);
    out.push(line('value', exact ? `= ${exact} ≈ ${approx}` : `= ${approx}`));
    if (t?.isWhole && t.contour.closed && t.status === 'ok') {
      out.push(line('sub', `I/2πi = ${show([it.value[1] / (2 * Math.PI), -it.value[0] / (2 * Math.PI)], err)}`));
    }
    if (state.field && t?.isWhole) out.push(line('sub', T`работа ${show([it.value[0], 0], err, 4)}, поток ${show([it.value[1], 0], err, 4)}`));
    if (t?.status === 'jump') out.push(line('bad', T`f рвётся на контуре в точке ${show(t.jumps[0], 1e-7, 4)}, похоже на разрез. Теорема о вычетах неприменима`));
    if (t?.status === 'slow') out.push(line('bad', T`Функция слишком быстро меняется на контуре, значение неточное`));
  }
  return out;
}

function clickMark(row) {
  const it = itemOf(row.id);
  if (it.kind === 'func') state.plotId = state.plotId === row.id ? -1 : row.id;
  else if (it.trace) { state.traceId = row.id; traceFit.scale = 0; } else return;
  recompute();
}

function rowKey(e, row, input) {
  const k = state.rows.indexOf(row);
  if (e.key === 'Enter') { insertRow(makeRow(), k + 1, true); e.preventDefault(); }
  else if (e.key === 'Backspace' && !input.value && state.rows.length > 1) { removeRow(row); e.preventDefault(); }
  else if (e.key === 'ArrowUp' && k > 0) focusRow(state.rows[k - 1]);
  else if (e.key === 'ArrowDown' && k < state.rows.length - 1) focusRow(state.rows[k + 1]);
}

const focusRow = (row) => rowNodes.get(row.id)?.text.focus();

function insertRow(row, at, focus) {
  state.rows.splice(at, 0, row);
  renderRows(); recompute();
  if (focus) focusRow(row);
}

function removeRow(row) {
  const k = state.rows.indexOf(row);
  state.rows.splice(k, 1);
  if (!state.rows.length) state.rows.push(makeRow());
  renderRows(); recompute();
  focusRow(state.rows[Math.max(0, k - 1)]);
}

// Inserts a symbol into the row where the cursor was.
let lastInput = null;
$('rows').addEventListener('focusin', (e) => { if (e.target.classList.contains('text')) lastInput = e.target; });
for (const [label, insert] of [['∮', '∮_γ f dz'], ['γ', 'γ'], ['π', 'π'], ['√', 'sqrt('], ['z̄', 'conj('], ['|z|', '|z|']]) {
  const b = el('button', { type: 'button', textContent: label, title: insert });
  b.onpointerdown = (e) => e.preventDefault();
  b.onclick = () => {
    if (!lastInput?.isConnected) focusRow(state.rows.at(-1));
    lastInput.focus();
    lastInput.setRangeText(insert, lastInput.selectionStart, lastInput.selectionEnd, 'end');
    lastInput.dispatchEvent(new Event('input'));
  };
  $('keys').append(b);
}
$('add').onclick = () => insertRow(makeRow(), state.rows.length, true);

// ---------- mouse on the plane ----------

const over = $('over');
let drag = null, pinch = null;
const fingers = new Map(); // pointerId -> position, for two-finger zoom
const pointer = (e) => { const r = over.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };

// Snapping to grid nodes within 6 px. Alt turns it off.
const snapper = (e) => (z) => {
  if (e.altKey) return z;
  const step = niceStep(plane.view.scale) / 2;
  return z.map((x) => { const g = Math.round(x / step) * step; return Math.abs(x - g) < 6 * plane.view.scale ? g : x; });
};

const MIN_SIZE = 2e-4, MAX_SIZE = 1e4;
function spread() {
  const [a, b] = [...fingers.values()];
  return { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, span: Math.max(12, Math.hypot(a[0] - b[0], a[1] - b[1])) };
}
/** The point that was between the fingers stays between them. */
function movePinch() {
  const now = spread();
  const size = Math.max(MIN_SIZE, Math.min(MAX_SIZE, (pinch.size * pinch.span) / now.span)), scale = (2 * size) / Math.min(plane.w, plane.h);
  state.view = { x: pinch.z[0] - (now.x - plane.w / 2) * scale, y: pinch.z[1] + (now.y - plane.h / 2) * scale, size };
  requestDraw();
}

over.addEventListener('pointerdown', (e) => {
  if (e.button !== 0) return;
  over.setPointerCapture(e.pointerId);
  const [x, y] = pointer(e), z = plane.at(x, y);
  fingers.set(e.pointerId, [x, y]);
  if (fingers.size === 2) {
    finishDrag(true);
    const s = spread();
    pinch = { span: s.span, z: plane.at(s.x, s.y), size: state.view.size };
  }
  if (fingers.size > 1) return;
  toggleTools(false);
  if (state.tool !== 'move') { drag = { kind: 'draw', from: snapper(e)(z), pts: [[x, y]] }; return; }
  const grip = hit(grips, plane, x, y, e.pointerType === 'touch' ? 22 : 12);
  if (grip) {
    const ids = new Set(grip.edits.map((g) => g.rowId));
    drag = { kind: 'grip', grip, from: z, originals: new Map(state.rows.filter((r) => ids.has(r.id)).map((r) => [r.id, r.text])) };
  } else drag = { kind: 'pan', x, y, view: { ...state.view } };
});

over.addEventListener('pointermove', (e) => {
  const [x, y] = pointer(e), z = plane.at(x, y);
  if (fingers.has(e.pointerId)) fingers.set(e.pointerId, [x, y]);
  if (pinch) { if (fingers.size === 2) movePinch(); return; }
  readout(z);
  if (!drag) {
    over.style.cursor = state.tool !== 'move' ? 'crosshair' : hit(grips, plane, x, y, 12) ? 'grab' : 'default';
    return;
  }
  if (drag.kind === 'pan') {
    state.view.x = drag.view.x - (x - drag.x) * plane.view.scale;
    state.view.y = drag.view.y + (y - drag.y) * plane.view.scale;
    requestDraw();
  } else if (drag.kind === 'grip') {
    const texts = applyDrag(drag.grip, drag.originals, drag.from, z, plane.view.scale, snapper(e));
    for (const r of state.rows) if (texts.has(r.id)) r.text = texts.get(r.id);
    recompute();
  } else {
    drag.pts.push([x, y]);
    drag.text = drawnContour(drag, snapper(e)(z));
    draft = drag.text ? buildScene([{ id: 0, text: drag.text }]).items[0].contour : null;
    requestDraw();
  }
});

function finishDrag(cancelled) {
  if (!drag) return;
  const done = drag;
  drag = draft = null;
  if (done.kind === 'draw' && done.text && !cancelled) addContour(done.text);
  if (done.kind === 'pan') save();
  requestDraw();
}
const letGo = (cancelled) => (e) => {
  fingers.delete(e.pointerId);
  if (pinch) { if (!fingers.size) { pinch = null; save(); } return; }
  finishDrag(cancelled);
};
over.addEventListener('pointerup', letGo(false));
over.addEventListener('pointercancel', letGo(true));
over.addEventListener('pointerleave', () => { if (!drag) $('readout').textContent = ''; });

over.addEventListener('wheel', (e) => {
  e.preventDefault();
  const [x, y] = pointer(e), z = plane.at(x, y);
  const size = Math.max(MIN_SIZE, Math.min(MAX_SIZE, state.view.size * Math.exp(Math.max(-60, Math.min(60, e.deltaY)) * 0.0022)));
  const k = size / state.view.size;
  state.view = { x: z[0] + (state.view.x - z[0]) * k, y: z[1] + (state.view.y - z[1]) * k, size };
  requestDraw(); save();
}, { passive: false });

function drawnContour(d, to) {
  const digits = digitsFor(plane.view.scale), num = (z) => write(z, digits);
  if (modulus(sub(to, d.from)) < 4 * plane.view.scale && d.pts.length < 8) return null;
  if (state.tool === 'circle') return `circle(${num(d.from)}, ${round(modulus(sub(to, d.from)), digits)})`;
  if (state.tool === 'segment') return `segment(${num(d.from)}, ${num(to)})`;
  const a = d.pts[0], b = d.pts.at(-1);
  const size = Math.max(...d.pts.map((p) => Math.hypot(p[0] - a[0], p[1] - a[1])));
  const pts = simplify(d.pts, 0.8);
  const closed = pts.length > 3 && Math.hypot(a[0] - b[0], a[1] - b[1]) < Math.max(18, 0.12 * size);
  return `${closed ? 'polygon' : 'path'}(${pts.map((p) => num(plane.at(...p))).join(', ')})`;
}

function addContour(text) {
  const free = (base) => { let n = base; for (let k = 1; scene.byName.has(n); k++) n = base + k; return n; };
  const gamma = free('γ'), f = itemOf(state.plotId);
  while (state.rows.length && !state.rows.at(-1).text.trim()) state.rows.pop();
  state.rows.push(makeRow(`${gamma} = ${text}`));
  if (f && !f.error && f.name) {
    const row = makeRow(`${free('I')} = ∮_${gamma} ${f.name} dz`);
    state.rows.push(row);
    state.traceId = row.id;
  }
  traceFit.scale = 0;
  setTool('move');
  renderRows(); recompute();
  $('rows').lastElementChild.scrollIntoView({ block: 'nearest' });
}

function readout(z) {
  const it = itemOf(state.plotId), digits = 4;
  let text = `z = ${show(z, plane.view.scale / 8, digits)}`;
  if (it?.fn && !it.error && it.params.length === 1) {
    const w = it.fn([z]);
    text += `\n${it.name || 'f'}(z) = ${Number.isFinite(w[0]) && Number.isFinite(w[1]) ? show(w, 0, digits) : '∞'}`;
  }
  $('readout').textContent = text;
}

// ---------- buttons ----------

function setTool(tool) {
  state.tool = tool;
  for (const b of document.querySelectorAll('[data-tool]')) { b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', b.dataset.tool === tool); }
  labelMore();
}
// On a phone the buttons over the plane are folded into one, which also names the chosen tool.
function labelMore() {
  const chosen = document.querySelector(`[data-tool=${state.tool}]`);
  $('more').textContent = state.tool === 'move' ? T`Инструменты` : chosen.textContent;
  $('more').classList.toggle('busy', state.tool !== 'move');
}
function toggleTools(open) {
  document.documentElement.classList.toggle('tools-open', open);
  $('more').setAttribute('aria-expanded', open);
}
$('more').onclick = () => toggleTools(!document.documentElement.classList.contains('tools-open'));
function setMode(mode) {
  state.mode = mode;
  for (const b of document.querySelectorAll('[data-mode]')) { b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', +b.dataset.mode === mode); }
}
for (const b of document.querySelectorAll('[data-tool]')) b.onclick = () => { setTool(b.dataset.tool); toggleTools(false); };
for (const b of document.querySelectorAll('[data-mode]')) b.onclick = () => { setMode(+b.dataset.mode); requestDraw(); save(); };
function setField(on) {
  state.field = on;
  $('field').setAttribute('aria-checked', on);
}
$('field').onclick = () => { setField(!state.field); updateRows(); requestDraw(); save(); };

let spin = null;
const TURNS = ['sphere', 'relief', 'sheets']; // panels with a body that can be turned
$('trace').addEventListener('pointerdown', (e) => { if (TURNS.includes(state.panel)) { spin = [e.clientX, e.clientY, turn.yaw, turn.tilt]; $('trace').setPointerCapture(e.pointerId); } });
$('trace').addEventListener('pointermove', (e) => {
  if (!spin) return;
  turn.yaw = spin[2] + (e.clientX - spin[0]) / 120;
  turn.tilt = Math.max(-1.5, Math.min(1.5, spin[3] + (e.clientY - spin[1]) / 120));
  requestDraw();
});
for (const end of ['pointerup', 'pointercancel']) $('trace').addEventListener(end, () => { spin = null; });

$('home').onclick = () => { state.view = { x: 0, y: 0, size: 2.5 }; requestDraw(); save(); };
window.addEventListener('keydown', (e) => { if (e.key === 'Escape') { finishDrag(true); setTool('move'); } });

function stop() { cancelAnimationFrame(playing); playing = 0; $('play').textContent = T`Обход`; }
$('play').onclick = () => {
  if (playing) { stop(); return; }
  if (state.s >= 1) state.s = 0;
  $('play').textContent = T`Пауза`;
  let last = performance.now();
  const tick = (now) => {
    state.s = Math.min(1, state.s + (now - last) / 5000);
    last = now;
    $('s').value = state.s;
    if (state.s >= 1 || !canPlay()) stop(); else playing = requestAnimationFrame(tick);
    requestDraw();
  };
  playing = requestAnimationFrame(tick);
};
// On a phone formulas and the second plane share one place, and tabs switch between them.
function showRows(on) {
  document.documentElement.classList.toggle('formulas', on);
  $('rows-tab').setAttribute('role', 'radio');
  $('rows-tab').setAttribute('aria-checked', on);
}
$('rows-tab').onclick = () => { showRows(true); requestDraw(); };
function setPanel(panel) {
  $('trace').classList.toggle('ball', TURNS.includes(panel));
  state.panel = panel;
  traceFit.scale = 0;
  for (const b of document.querySelectorAll('[data-panel]')) { b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', b.dataset.panel === panel); }
}
for (const b of document.querySelectorAll('[data-panel]')) b.onclick = () => { setPanel(b.dataset.panel); showRows(false); requestDraw(); save(); };
$('s').oninput = () => { stop(); state.s = +$('s').value; requestDraw(); };
$('steps').onchange = () => { state.steps = +$('steps').value; requestDraw(); };

// ---------- saving and links ----------

const PANELS = ['sum', 'image', 'sphere', 'relief', 'sheets'];

function pack() {
  const index = (id) => (id === -1 ? -1 : state.rows.findIndex((r) => r.id === id));
  const { x, y, size } = state.view;
  const data = {
    r: state.rows.map((r) => (r.min === -5 && r.max === 5 && !r.step ? r.text : [r.text, r.min, r.max, r.step])),
    v: [x, y, size].map((n) => +n.toPrecision(7)), m: state.mode, p: index(state.plotId), t: index(state.traceId), h: state.hint, i: PANELS.indexOf(state.panel), n: state.steps, w: state.field ? 1 : 0,
  };
  const bytes = new TextEncoder().encode(JSON.stringify(data));
  return btoa(Array.from(bytes, (b) => String.fromCharCode(b)).join('')).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function unpack(code) {
  const bytes = Uint8Array.from(atob(code.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
  const d = JSON.parse(new TextDecoder().decode(bytes));
  load({ rows: d.r, x: d.v[0], y: d.v[1], size: d.v[2], mode: d.m, plot: d.p, trace: d.t, hint: d.h, panel: PANELS[d.i], steps: d.n, field: d.w === 1 });
}

function load({ rows, x = 0, y = 0, size = 2.5, mode = 1, plot, trace: t, hint = '', panel = 'sum', steps = 0, field = false }) {
  stop();
  state.rows = rows.map((r) => (Array.isArray(r) ? makeRow(String(r[0]), +r[1], +r[2], +r[3] || 0) : makeRow(String(r))));
  if (!state.rows.length) state.rows.push(makeRow());
  state.view = { x: +x || 0, y: +y || 0, size: +size > 0 ? +size : 2.5 };
  state.plotId = plot === -1 ? -1 : state.rows[plot]?.id ?? null;
  state.traceId = state.rows[t]?.id ?? null;
  state.s = 1; $('s').value = 1;
  state.hint = String(hint || '');
  $('hint').textContent = tr(state.hint); $('hint').hidden = !state.hint;
  traceFit.scale = 0;
  state.steps = [4, 8, 16, 32, 64].includes(steps) ? steps : 0; $('steps').value = state.steps;
  setPanel(PANELS.includes(panel) ? panel : 'sum');
  showRows(state.panel === 'sum');
  setField(field === true);
  flow.reset();
  Object.assign(turn, { yaw: -0.5, tilt: 0.35 });
  setTool('move');
  setMode([0, 1, 2].includes(mode) ? mode : 1);
  renderRows(); recompute();
}

const embedded = document.documentElement.dataset.embedded === 'yes'; // inside the lesson site
let saveTimer = 0;
function save() {
  clearTimeout(saveTimer);
  if (!persist) return; // lesson scenes do not overwrite the user's own scene
  saveTimer = setTimeout(() => { try { localStorage.setItem(STORE, pack()); } catch { /* private mode */ } }, 300);
}

$('share').onclick = async () => {
  const page = embedded ? window.parent : window;
  const url = `${page.location.href.split('#')[0]}#${embedded ? 'calc/' : ''}${pack()}`;
  page.history.replaceState(null, '', url);
  let done = true;
  try { await navigator.clipboard.writeText(url); } catch { done = false; }
  $('share').textContent = done ? T`Скопировано` : T`В адресе`;
  setTimeout(() => { $('share').textContent = T`Ссылка`; }, 1600);
};

function restore() {
  let stored = null;
  try { stored = localStorage.getItem(STORE); } catch { /* storage is blocked */ }
  for (const code of [embedded ? '' : location.hash.slice(1), stored]) {
    if (!code) continue;
    try { unpack(code); return; } catch (e) { console.warn('Could not read the scene', e); }
  }
  load(EXAMPLES[0]);
}
window.addEventListener('hashchange', restore);

$('examples').append(el('option', { value: '', textContent: 'Примеры' }), el('option', { value: 'new', textContent: 'Пустая сцена' }),
  ...EXAMPLES.map((e, k) => el('option', { value: k, textContent: e.title })));
$('examples').onchange = () => {
  const v = $('examples').value;
  if (v === 'new') load({ rows: [''] }); else if (v !== '') load(EXAMPLES[+v]);
  $('examples').value = '';
};

// ---------- language and theme ----------

const setting = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
const remember = (key, value) => { try { localStorage.setItem(key, value); } catch { /* storage is blocked */ } };

function useLang(lang) {
  setLang(lang);
  document.documentElement.lang = getLang();
  $('lang').textContent = getLang() === 'en' ? 'RU' : 'EN';
  translatePage(document.body);
  document.title = T`Контур: комплексный калькулятор`;
  rowNodes.clear();
  labelMore();
  if (!scene) return;
  $('hint').textContent = tr(state.hint);
  stop(); renderRows(); recompute();
}
function useTheme(name) { applyTheme(name); requestDraw(); }

$('lang').onclick = () => { useLang(getLang() === 'en' ? 'ru' : 'en'); remember('contour-lang', getLang()); };
$('theme').onclick = () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  useTheme(next); remember('contour-theme', next);
};

setTool('move');
useTheme(setting('contour-theme') || systemTheme());
useLang(setting('contour-lang') || 'ru');
restore();

/** Control from the course page. */
window.kontur = {
  lesson(scene) { persist = false; compact = true; document.documentElement.classList.add('compact'); load(scene); },
  calculator(code) {
    clearTimeout(saveTimer);
    persist = true; compact = false;
    document.documentElement.classList.remove('compact', 'no-panel');
    if (code) { try { unpack(code); return; } catch (e) { console.warn('Could not read the link', e); } }
    restore();
  },
  code: pack,
  lang: useLang,
  theme: useTheme,
  checkAnswer,
  checkScene: (checks, keep) => checkScene(state.rows.map((r) => r.text), checks, keep),
};
new ResizeObserver(requestDraw).observe($('plane'));
new ResizeObserver(requestDraw).observe($('trace').parentElement);

// Canvas labels are drawn before the font loads, so redraw once it has.
Promise.all(['16px', 'italic 16px'].map((f) => document.fonts.load(`${f} "CMU Serif"`))).then(requestDraw, () => {});
