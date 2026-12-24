// List of rows -> scene. Rows may refer to one another in any order.
// The scene is rebuilt from scratch on every change: it is cheap and never goes out of sync.
import * as C from './complex.js';
import { CONTOUR_VAR, parse, isLiteral, isReserved, walk, CONTOUR_TYPES, ParseError } from './parser.js';
import { makeContour, integrate } from './contour.js';
import { emitFunction } from './glsl.js';
import { diff } from './diff.js';
import { branches } from './sheets.js';
import { T } from './i18n.js';

const DEF = /^\s*(\p{L}+(?:_[\p{L}\d]+|\d+)?)\s*(?:\(([^()]*)\))?\s*=/u;
const CONTOUR_RHS = new RegExp(`^\\s*(${Object.keys(CONTOUR_TYPES).join('|')})\\s*\\(`);

/**
 * rows: [{ id, text }]. Returns { items, byName, plot(id) }.
 * item.kind: empty | func | slider | point | const | value | contour | error
 */
export function buildScene(rows) {
  const items = rows.map(readHead);
  const byName = new Map();
  for (const it of items) {
    if (!it.name || it.error) continue;
    if (byName.has(it.name)) it.error = T`Имя ${it.name} уже занято`;
    else byName.set(it.name, it);
  }

  const ctx = { functions: new Map(), contours: new Set(), vars: new Set() };
  for (const it of byName.values()) {
    if (it.params) ctx.functions.set(it.name, it.params.length);
    else if (it.isContour) ctx.contours.add(it.name);
    else ctx.vars.add(it.name);
  }

  for (const it of items) if (!it.error && it.text.trim()) attempt(it, () => parseItem(it, ctx));
  const derived = addDerivatives(items, byName);
  checkCycles([...items, ...derived], byName);
  // A number computed from points of the plane (w = p q) is itself drawn as a point.
  // The length |p-q|, an angle and a coordinate do not count as points.
  const measures = (n) => n.k === 'call' && ['abs', 'arg', 're', 'im'].includes(n.name);
  const usesPoint = (it) => it.kind === 'point' || (it.kind === 'const' && !it.integral && [...references(it, byName, measures)].some((d) => !d.error && usesPoint(d)));
  for (const it of items) if (!it.error && it.kind === 'const') it.derivedPoint = usesPoint(it);
  const evaluator = new Evaluator(byName);
  for (const it of items) if (!it.error && it.ast) attempt(it, () => evaluator.evaluate(it));

  return {
    items, byName,
    /** Shader and parameter values for the function of this row. */
    plot(item) { return emitFunction(item, byName, (name) => evaluator.constant(name)); },
    /** Riemann surface of the function of this row. */
    sheets(item) { return branches(item, byName, (name) => evaluator.constant(name)); },
  };
}

function attempt(it, fn) {
  try { fn(); } catch (e) {
    it.error = e.message || T`Ошибка`;
    if (!(e instanceof ParseError) && e.name !== 'Error') console.error(e);
  }
}

function readHead(row) {
  const it = { id: row.id, text: row.text, kind: 'empty', name: null, params: null, rhsStart: 0 };
  const m = DEF.exec(row.text);
  if (m) {
    it.name = m[1];
    it.rhsStart = m[0].length;
    if (m[2] !== undefined) {
      it.params = m[2].split(',').map((s) => s.trim());
      if (it.params.some((p) => !/^\p{L}+\d*$/u.test(p) || p in { i: 1, e: 1, pi: 1, 'π': 1 })) it.error = T`Параметры функции: имена через запятую, например f(z)`;
    }
    if (isReserved(it.name)) it.error = it.name === 'z' ? T`z занято: это точка плоскости. Возьми другое имя` : T`Имя ${it.name} занято`;
  } else if (row.text.includes('=')) it.error = T`Слева от «=» должно быть имя: f(z) = … или a = …`;
  it.isContour = CONTOUR_RHS.test(row.text.slice(it.rhsStart));
  if (it.isContour && it.params) it.error = T`Контур не может зависеть от аргумента`;
  return it;
}

function parseItem(it, ctx) {
  const rhs = it.text.slice(it.rhsStart);
  // A row without a name ("1/z") is first read as a function of z.
  it.ast = parse(rhs, ctx, it.params || (it.name ? [] : ['z']), it.rhsStart);
  if (it.isContour) it.kind = 'contour';
  else if (it.params) it.kind = 'func';
  else if (!it.name) {
    if (dependsOn(it.ast, 'z')) { it.kind = 'func'; it.params = ['z']; it.anonymous = true; } else it.kind = 'value';
  } else if (isLiteral(it.ast)) it.kind = /i/.test(rhs) ? 'point' : 'slider';
  else it.kind = 'const';
  walk(it.ast, (n) => { if (n.k === 'int' && !it.integral) it.integral = n; });
}

// Is the variable free: in ∮_γ z dz the letter z is bound.
function dependsOn(n, name) {
  if (n.k === 'var') return n.name === name;
  if (n.k === 'int') return (n.varName !== name && dependsOn(n.body, name)) || dependsOn(n.contour, name);
  return (n.args || []).some((a) => dependsOn(a, name)) || ['a', 'b'].some((k) => n[k] && dependsOn(n[k], name));
}

// Every f' that occurs gets a hidden function. A derivative may itself refer to g', g''.
function addDerivatives(items, byName) {
  const queue = items.filter((it) => it.ast), derived = [];
  while (queue.length) {
    walk(queue.pop().ast, (n) => {
      if (n.k !== 'call' || !n.name.endsWith("'") || byName.has(n.name)) return;
      const base = byName.get(n.name.slice(0, -1));
      const it = { id: n.name, name: n.name, text: n.name, kind: 'func', params: base?.params || ['z'], derived: true };
      byName.set(n.name, it);
      derived.push(it);
      if (n.name.length > 14) { it.error = T`Слишком много производных`; return; }
      if (!base) { // order above one: the previous derivative is needed first
        it.pending = n.name.slice(0, -1);
        queue.push({ ast: { k: 'call', name: it.pending, args: [] } });
      } else build(it, base);
    });
    for (const it of derived) if (it.pending && byName.get(it.pending)?.ast) { const base = byName.get(it.pending); delete it.pending; build(it, base); }
  }
  return derived;
  function build(it, base) {
    if (base.error || !base.ast) { it.error = base.derived ? base.error : T`Ошибка в строке ${base.name}`; return; }
    it.params = base.params;
    attempt(it, () => { it.ast = diff(base.ast, base.params[0]); queue.push(it); });
  }
}

function references(it, byName, skip) {
  const out = new Set();
  walk(it.ast, (n) => {
    if (n.k !== 'var' && n.k !== 'call' && n.k !== 'cref') return;
    if (n.k === 'var' && it.params?.includes(n.name)) return;
    if (byName.has(n.name)) out.add(byName.get(n.name));
  }, skip);
  return out;
}

function checkCycles(items, byName) {
  const state = new Map(); // 1 in progress, 2 done
  const visit = (it) => {
    if (state.get(it) === 2 || !it.ast) return;
    if (state.get(it) === 1) { it.error = T`Определение ссылается само на себя`; return; }
    state.set(it, 1);
    for (const dep of references(it, byName)) {
      visit(dep);
      if (dep.error && !it.error) it.error = dep.derived ? dep.error : T`Ошибка в строке ${dep.name}`;
    }
    state.set(it, 2);
  };
  items.forEach(visit);
}

class Evaluator {
  constructor(byName) { this.byName = byName; this.compiled = new Map(); }

  evaluate(it) {
    if (it.done) return;
    it.done = true;
    if (it.kind === 'func') it.fn = this.func(it);
    else if (it.kind === 'contour') it.contour = this.contour(it.ast, {})([]);
    else {
      it.value = this.compile(it.ast, {})([]);
      if (it.integral) this.traceIntegral(it);
    }
    if (it.value && !it.trace && !(Number.isFinite(it.value[0]) && Number.isFinite(it.value[1]))) throw new Error(T`Значение не определено`);
  }

  // For a row with an integral: the contour itself, the integrand and the trace of the broken line.
  traceIntegral(it) {
    const n = it.integral;
    if (!this.closedNode(n)) return;
    const body = this.compile(n.body, { [n.varName]: 0 });
    const contour = this.contour(n.contour, {})([]);
    const f = (z) => body([z]);
    it.trace = { contour, f, contourName: n.contour.name || null, isWhole: it.ast === n, ...integrate(f, contour) };
    if (it.trace.status === 'singular') it.value = null;
  }

  // Does it contain variables of an outer integral.
  closedNode(n) {
    let ok = true;
    const bound = [n.varName, ...(CONTOUR_VAR[n.contour.type] ? [CONTOUR_VAR[n.contour.type]] : [])];
    walk(n, (m) => {
      if (m.k === 'int') bound.push(m.varName);
      if (m.k === 'var' && !bound.includes(m.name) && !this.byName.has(m.name)) ok = false;
    });
    return ok;
  }

  constant(name) {
    const it = this.byName.get(name);
    if (it.error) throw new Error(T`Ошибка в строке ${name}`);
    this.evaluate(it);
    if (!it.value) throw new Error(T`${name} не определено`);
    return it.value;
  }

  func(it) {
    if (!this.compiled.has(it)) {
      const scope = Object.fromEntries(it.params.map((p, k) => [p, k]));
      this.compiled.set(it, this.compile(it.ast, scope));
    }
    return this.compiled.get(it);
  }

  /** AST -> (frame) => [re, im]; scope maps a local name to an index in frame. */
  compile(n, scope) {
    switch (n.k) {
      case 'num': return () => n.v;
      case 'neg': { const a = this.compile(n.a, scope); return (fr) => C.neg(a(fr)); }
      case 'var': {
        if (n.name in scope) { const k = scope[n.name]; return (fr) => fr[k]; }
        const v = this.constant(n.name);
        return () => v;
      }
      case 'op': {
        const a = this.compile(n.a, scope), b = this.compile(n.b, scope);
        const op = { '+': C.add, '-': C.sub, '*': C.mul, '/': C.div, '^': C.pow }[n.op];
        return (fr) => op(a(fr), b(fr));
      }
      case 'call': {
        const args = n.args.map((a) => this.compile(a, scope));
        const builtin = C.FUNCTIONS[n.name];
        if (builtin) return args.length > 1 ? (fr) => builtin(...args.map((a) => a(fr))) : (fr) => builtin(args[0](fr));
        const body = this.func(this.byName.get(n.name));
        return (fr) => body(args.map((a) => a(fr)));
      }
      case 'int': {
        const slot = Object.keys(scope).length;
        const body = this.compile(n.body, this.extend(scope, n.varName, slot));
        const contour = this.contour(n.contour, scope);
        return (fr) => {
          const frame = fr.slice();
          return integrate((z) => { frame[slot] = z; return body(frame); }, contour(fr)).value;
        };
      }
      default: throw new Error(T`Контур нельзя использовать как число`);
    }
  }

  // A new slot even for a name already taken: the inner variable shadows the outer one.
  extend(scope, name, slot) {
    const next = { ...scope };
    if (name in next) { next[`${name}#${slot}`] = next[name]; }
    next[name] = slot;
    return next;
  }

  contour(n, scope) {
    if (n.k === 'cref') {
      const it = this.byName.get(n.name);
      if (it.error) throw new Error(T`Ошибка в строке ${n.name}`);
      this.evaluate(it);
      if (!it.contour) throw new Error(T`Ошибка в строке ${n.name}`);
      return () => it.contour;
    }
    const slot = Object.keys(scope).length;
    const args = n.args.map((a, k) => this.compile(a, CONTOUR_VAR[n.type] && k === 0 ? this.extend(scope, CONTOUR_VAR[n.type], slot) : scope));
    return (fr) => makeContour(n.type, args.map((a, k) => {
      if (CONTOUR_VAR[n.type] && k === 0) return (t) => { const frame = fr.slice(); frame[slot] = t; return a(frame); };
      return a(fr);
    }));
  }
}
