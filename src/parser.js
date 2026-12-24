// Row text -> AST. Nodes:
//   num{v}  var{name}  call{name,args}  op{op,a,b}  neg{a}
//   int{body, varName, contour}
//   cref{name}  contour{type, args, spans, varName}
// spans keeps the bounds of arguments in the source text: dragging rewrites numbers there.
import { ARITY, FUNCTIONS } from './complex.js';
import { T, tr } from './i18n.js';

export const CONSTANTS = {
  i: [0, 1], e: [Math.E, 0], pi: [Math.PI, 0], 'π': [Math.PI, 0], tau: [2 * Math.PI, 0], 'τ': [2 * Math.PI, 0],
};

export const CONTOUR_TYPES = {
  circle: { min: 2, max: 3, usage: 'circle(центр, радиус) или circle(центр, радиус, обороты)' },
  segment: { min: 2, max: 2, usage: 'segment(a, b)' },
  polygon: { min: 3, max: Infinity, usage: 'polygon(a, b, c, …)' },
  path: { min: 2, max: Infinity, usage: 'path(a, b, …)' },
  curve: { min: 3, max: 3, usage: 'curve(z(t), t0, t1)' },
  sums: { min: 3, max: 3, usage: 'sums(a(n), n0, n1)' },
};
/** Own variable in the first argument: t for curve, the term number n for sums. */
export const CONTOUR_VAR = { curve: 't', sums: 'n' };

const RESERVED = new Set([...Object.keys(CONSTANTS), ...Object.keys(FUNCTIONS), ...Object.keys(CONTOUR_TYPES), 'int', 'z']);
export const isReserved = (name) => RESERVED.has(name);

export class ParseError extends Error {}
const fail = (msg) => { throw new ParseError(msg); };

const IDENT = /^\p{L}+(?:_[\p{L}\d]+|\d+)?/u;
const NUMBER = /^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/;
const SAME = { '−': '-', '–': '-', '—': '-', '·': '*', '×': '*', '⋅': '*', '{': '(', '}': ')', ';': ',' };
const DIFFERENTIAL = /d(\p{L})$/u;

export function tokenize(text, offset = 0) {
  const tokens = [];
  let i = 0;
  const push = (t, v, len) => { tokens.push({ t, v, s: offset + i, e: offset + i + len }); i += len; };
  while (i < text.length) {
    const c = text[i];
    if (/\s/.test(c)) { i++; continue; }
    const rest = text.slice(i);
    let m;
    if ((m = NUMBER.exec(rest))) {
      // In "2exp(z)" and "2e" the letter e is not part of the number: NUMBER requires a digit after e.
      push('num', parseFloat(m[0]), m[0].length);
    } else if ((m = IDENT.exec(rest))) {
      const primes = /^['′’]+/.exec(rest.slice(m[0].length))?.[0].length || 0;
      push('id', m[0] + "'".repeat(primes), m[0].length + primes);
    } else if (c === '√') push('id', 'sqrt', 1);
    else if (c === '²' || c === '³') {
      tokens.push({ t: '^', v: '^', s: offset + i, e: offset + i });
      push('num', c === '²' ? 2 : 3, 1);
    } else if (c === '∮' || c === '∫') push('∮', '∮', 1);
    else if (rest.startsWith('**')) push('^', '^', 2);
    else {
      const k = SAME[c] || c;
      if (!'+-*/^(),|_'.includes(k)) fail(T`Непонятный символ «${c}»`);
      push(k, k, 1);
    }
  }
  return tokens;
}

/**
 * @param ctx { functions: Map name -> number of arguments, contours: Set, vars: Set }
 * @param locals names of the function parameters
 */
export function parse(text, ctx, locals = [], offset = 0) {
  const p = new Parser(tokenize(text, offset), ctx, locals);
  const node = p.top();
  if (p.pos < p.tokens.length) fail(p.peek() === ')' ? T`Лишняя закрывающая скобка` : T`Не понимаю «${p.tokens[p.pos].v}» в этом месте`);
  return node;
}

class Parser {
  constructor(tokens, ctx, locals) {
    this.tokens = tokens; this.ctx = ctx; this.locals = [...locals];
    this.pos = 0; this.bars = 0; this.dvars = [];
  }

  peek(k = 0) { const t = this.tokens[this.pos + k]; return t ? t.t : null; }
  next() { return this.tokens[this.pos++]; }
  expect(t, msg) { if (this.peek() !== t) fail(msg || T`Ожидалось «${t}»`); return this.next(); }

  top() {
    const t = this.tokens[0];
    if (!t) fail(T`Пустое выражение`);
    if (t.t === 'id' && CONTOUR_TYPES[t.v]) return this.contourCall();
    return this.sum();
  }

  sum() {
    let a = this.product();
    while (this.peek() === '+' || this.peek() === '-') {
      const op = this.next().t;
      a = { k: 'op', op, a, b: this.product() };
    }
    return a;
  }

  product() {
    let a = this.unary();
    for (;;) {
      const t = this.peek();
      if (t === '*' || t === '/') { this.next(); a = { k: 'op', op: t, a, b: this.unary() }; }
      else if (this.startsFactor()) a = { k: 'op', op: '*', a, b: this.power() };
      else return a;
    }
  }

  // Does a factor without a multiplication sign start here: 2z, 3(z+1), z|z|.
  startsFactor() {
    const t = this.peek();
    if (t === '(' || t === '∮') return true;
    if (t === '|') return this.bars === 0;
    if (t !== 'id') return false;
    this.splitIdent();
    return !this.atDifferential();
  }

  atDifferential() {
    const t = this.tokens[this.pos];
    return this.dvars.length > 0 && t?.t === 'id' && t.v === 'd' + this.dvars.at(-1);
  }

  unary() {
    if (this.peek() === '-') { this.next(); return { k: 'neg', a: this.unary() }; }
    if (this.peek() === '+') { this.next(); return this.unary(); }
    return this.power();
  }

  power() {
    const base = this.primary();
    if (this.peek() !== '^') return base;
    this.next();
    return { k: 'op', op: '^', a: base, b: this.unary() };
  }

  primary() {
    const t = this.tokens[this.pos];
    if (!t) fail(T`Выражение обрывается`);
    if (t.t === 'num') { this.next(); return { k: 'num', v: [t.v, 0] }; }
    if (t.t === '(') {
      this.next();
      const bars = this.bars; this.bars = 0;
      const e = this.sum();
      this.bars = bars;
      this.expect(')', T`Не закрыта скобка`);
      return e;
    }
    if (t.t === '|') {
      this.next(); this.bars++;
      const e = this.sum();
      this.bars--;
      this.expect('|', T`Не закрыт модуль |…|`);
      return { k: 'call', name: 'abs', args: [e] };
    }
    if (t.t === '∮') return this.integral();
    if (t.t !== 'id') fail(T`Не хватает выражения перед «${t.v}»`);
    if (this.atDifferential()) fail(T`Под интегралом пусто`);
    this.splitIdent();
    return this.identifier();
  }

  knows(name) {
    const c = this.ctx;
    if (name.endsWith("'")) return c.functions.has(name.replace(/'+$/, ''));
    return this.locals.includes(name) || name in CONSTANTS || name in FUNCTIONS || name === 'int' ||
      c.functions.has(name) || c.vars.has(name) || c.contours.has(name);
  }

  // "iz" -> i·z, "zdz" -> z dz. Known whole names always win over splitting.
  splitIdent() {
    const t = this.tokens[this.pos];
    if (!t || t.t !== 'id' || this.knows(t.v) || CONTOUR_TYPES[t.v]) return;
    const d = this.dvars.length ? 'd' + this.dvars.at(-1) : null;
    if (t.v === d) return;
    const split = (s) => {
      if (!s) return [];
      for (let n = s.length; n > 0; n--) {
        const head = s.slice(0, n);
        if (!(this.knows(head) || head === d)) continue;
        const tail = split(s.slice(n));
        if (tail) return [head, ...tail];
      }
      return null;
    };
    const parts = split(t.v);
    if (!parts) return;
    let s = t.s;
    this.tokens.splice(this.pos, 1, ...parts.map((v) => ({ t: 'id', v, s, e: (s += v.length) })));
  }

  identifier() {
    const name = this.next().v;
    if (name.endsWith("'")) {
      const base = name.replace(/'+$/, '');
      if (this.ctx.functions.get(base) !== 1) fail(T`Производная берётся у своей функции одной переменной: f(z) = …, потом f'(z)`);
      return this.call(name, 1);
    }
    if (this.locals.includes(name)) return { k: 'var', name };
    if (name in CONSTANTS) return { k: 'num', v: CONSTANTS[name] };
    if (name === 'int') return this.intCall();
    const arity = name in FUNCTIONS ? ARITY[name] || 1 : this.ctx.functions.get(name);
    if (arity !== undefined) return this.call(name, arity);
    if (this.ctx.contours.has(name)) fail(T`${name} — контур, числом его подставить нельзя`);
    if (this.ctx.vars.has(name)) return { k: 'var', name };
    if (CONTOUR_TYPES[name]) fail(T`${name}(…) задаёт контур: вынеси его в отдельную строку`);
    if (name === 'z') fail(T`Здесь нет переменной z: нужна функция, например f(z) = …`);
    if (DIFFERENTIAL.test(name)) fail(T`«${name}» без знака ∮`);
    return fail(T`Не знаю, что такое «${name}»`);
  }

  call(name, arity) {
    if (this.peek() !== '(') {
      // Under an integral "f dz" means f(z) dz.
      if (this.dvars.length && arity === 1) return { k: 'call', name, args: [{ k: 'var', name: this.dvars.at(-1) }] };
      fail(name in ARITY ? T`${name} берёт две величины: ${name}(z, T), периоды 1 и T` : T`После ${name} нужны скобки: ${name}(z)`);
    }
    this.next();
    const args = this.args(() => this.sum()).nodes;
    if (args.length !== arity) fail(T`${name}: аргументов должно быть ${arity}, а не ${args.length}`);
    return { k: 'call', name, args };
  }

  args(parseOne) {
    const nodes = [], spans = [];
    const bars = this.bars; this.bars = 0;
    do {
      const s = this.tokens[this.pos]?.s;
      nodes.push(parseOne(nodes.length));
      spans.push([s, this.tokens[this.pos - 1].e]);
    } while (this.peek() === ',' && this.next());
    this.bars = bars;
    this.expect(')', T`Не закрыта скобка`);
    return { nodes, spans };
  }

  withVar(name, isDifferential, fn) {
    this.locals.push(name);
    if (isDifferential) this.dvars.push(name);
    const result = fn();
    this.locals.pop();
    if (isDifferential) this.dvars.pop();
    return result;
  }

  // ∮_γ f(z) dz
  integral() {
    this.next();
    if (this.peek() === '_') this.next();
    const contour = this.contourRef();
    const varName = this.findDifferential();
    const body = this.withVar(varName, true, () => {
      if (this.atDifferential()) { // ∮_γ dz or ∮_γ dz/z
        this.next();
        const one = { k: 'num', v: [1, 0] };
        if (this.peek() !== '/') return one;
        this.next();
        return { k: 'op', op: '/', a: one, b: this.unary() };
      }
      const e = this.sum();
      if (!this.atDifferential()) fail(T`Не хватает d${varName} в конце интеграла`);
      this.next();
      return e;
    });
    return { k: 'int', body, varName, contour };
  }

  findDifferential() {
    let nested = 0;
    for (let k = this.pos; k < this.tokens.length; k++) {
      const t = this.tokens[k];
      if (t.t === '∮') nested++;
      const m = t.t === 'id' && !this.knows(t.v) && DIFFERENTIAL.exec(t.v);
      if (m && nested-- === 0) return m[1];
    }
    return fail(T`В интеграле не хватает dz`);
  }

  // int(f(z), γ): the same without special symbols.
  intCall() {
    this.expect('(', T`Пиши int(f(z), γ)`);
    const body = this.withVar('z', true, () => this.sum());
    this.expect(',', T`Пиши int(f(z), γ)`);
    const contour = this.contourRef();
    this.expect(')', T`Не закрыта скобка`);
    return { k: 'int', body, varName: 'z', contour };
  }

  contourRef() {
    const paren = this.peek() === '(';
    if (paren) this.next();
    const t = this.tokens[this.pos];
    if (!t || t.t !== 'id') fail(T`После ∮ нужен контур: ∮_γ f dz`);
    let node;
    if (CONTOUR_TYPES[t.v]) node = this.contourCall();
    else {
      // "∮_γf dz" without a space: cut off the longest known contour name.
      const name = [...this.ctx.contours].filter((c) => t.v.startsWith(c)).sort((a, b) => b.length - a.length)[0];
      if (!name) fail(T`Нет контура «${t.v}». Задай его строкой ${t.v} = circle(0, 1)`);
      if (name === t.v) this.next();
      else this.tokens[this.pos] = { ...t, v: t.v.slice(name.length), s: t.s + name.length };
      node = { k: 'cref', name };
    }
    if (paren) this.expect(')', T`Не закрыта скобка`);
    return node;
  }

  contourCall() {
    const type = this.next().v;
    const spec = CONTOUR_TYPES[type];
    this.expect('(', T`Пиши ${tr(spec.usage)}`);
    const one = (k) => (CONTOUR_VAR[type] && k === 0 ? this.withVar(CONTOUR_VAR[type], false, () => this.sum()) : this.sum());
    const { nodes, spans } = this.args(one);
    if (nodes.length < spec.min || nodes.length > spec.max) fail(T`Пиши ${tr(spec.usage)}`);
    return { k: 'contour', type, args: nodes, spans };
  }
}

/** A literal number (2, -1.5, 1+2i): it can be changed by a slider or a mouse. */
export function isLiteral(n) {
  if (n.k === 'num') return true;
  if (n.k === 'neg') return isLiteral(n.a);
  return n.k === 'op' && n.op !== '^' && isLiteral(n.a) && isLiteral(n.b);
}

/** Tree traversal; subtrees for which skip(n) is true are skipped. */
export function walk(n, visit, skip) {
  if (skip?.(n)) return;
  visit(n);
  if (n.args) n.args.forEach((a) => walk(a, visit, skip));
  for (const key of ['a', 'b', 'body', 'contour']) if (n[key]) walk(n[key], visit, skip);
}
