// Symbolic derivative of an AST in one variable. f'(z) in the text becomes a call of the function "f'".
import { T } from './i18n.js';

const num = (x) => ({ k: 'num', v: [x, 0] });
const ZERO = num(0), ONE = num(1);
const is = (n, x) => n.k === 'num' && n.v[0] === x && n.v[1] === 0;
const call = (name, a) => ({ k: 'call', name, args: [a] });

const neg = (a) => (is(a, 0) ? ZERO : { k: 'neg', a });
function op(o, a, b) {
  if (o === '+') { if (is(a, 0)) return b; if (is(b, 0)) return a; }
  if (o === '-') { if (is(b, 0)) return a; if (is(a, 0)) return neg(b); }
  if (o === '*') { if (is(a, 0) || is(b, 0)) return ZERO; if (is(a, 1)) return b; if (is(b, 1)) return a; }
  if (o === '/') { if (is(a, 0)) return ZERO; if (is(b, 1)) return a; }
  if (o === '^' && is(b, 1)) return a;
  return { k: 'op', op: o, a, b };
}
const square = (a) => op('^', a, num(2));

const RULES = {
  exp: (u) => call('exp', u),
  ln: (u) => op('/', ONE, u),
  log: (u) => op('/', ONE, u),
  sqrt: (u) => op('/', ONE, op('*', num(2), call('sqrt', u))),
  sin: (u) => call('cos', u),
  cos: (u) => neg(call('sin', u)),
  tan: (u) => op('/', ONE, square(call('cos', u))),
  sinh: (u) => call('cosh', u),
  cosh: (u) => call('sinh', u),
  tanh: (u) => op('/', ONE, square(call('cosh', u))),
  asin: (u) => op('/', ONE, call('sqrt', op('-', ONE, square(u)))),
  acos: (u) => neg(op('/', ONE, call('sqrt', op('-', ONE, square(u))))),
  atan: (u) => op('/', ONE, op('+', ONE, square(u))),
};
const NOT_ANALYTIC = new Set(['conj', 'abs', 'arg', 're', 'im']);

function depends(n, x) {
  if (n.k === 'var') return n.name === x;
  if (n.k === 'int') return (n.varName !== x && depends(n.body, x)) || depends(n.contour, x);
  return (n.args || []).some((a) => depends(a, x)) || ['a', 'b'].some((k) => n[k] && depends(n[k], x));
}

export function diff(n, x) {
  if (!depends(n, x)) return ZERO;
  switch (n.k) {
    case 'var': return ONE;
    case 'neg': return neg(diff(n.a, x));
    case 'op': {
      const { a, b } = n;
      if (n.op === '+' || n.op === '-') return op(n.op, diff(a, x), diff(b, x));
      if (n.op === '*') return op('+', op('*', diff(a, x), b), op('*', a, diff(b, x)));
      if (n.op === '/') return op('/', op('-', op('*', diff(a, x), b), op('*', a, diff(b, x))), square(b));
      if (!depends(b, x)) return op('*', op('*', b, op('^', a, b.k === 'num' ? { k: 'num', v: [b.v[0] - 1, b.v[1]] } : op('-', b, ONE))), diff(a, x));
      return op('*', n, op('+', op('*', diff(b, x), call('ln', a)), op('/', op('*', b, diff(a, x)), a)));
    }
    case 'call': {
      const [u] = n.args;
      if (NOT_ANALYTIC.has(n.name)) throw new Error(T`${n.name} не имеет комплексной производной`);
      if (n.name === 'wp' && !depends(n.args[1], x)) return op('*', { k: 'call', name: 'dwp', args: n.args }, diff(u, x));
      if (['gamma', 'zeta'].includes(n.name) || n.args.length !== 1) throw new Error(T`Производную ${n.name} я не умею брать`);
      return op('*', RULES[n.name] ? RULES[n.name](u) : call(`${n.name}'`, u), diff(u, x));
    }
    default: throw new Error(T`Интеграл по параметру я не дифференцирую`);
  }
}
