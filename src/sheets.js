// Riemann surface of a formula: every root and logarithm in it gets all of its values, and neighbouring
// cells of the grid are joined by continuity. Cuts disappear by themselves.
import * as C from './complex.js';
import { hue } from './draw.js';
import { colors } from './theme.js';
import { T } from './i18n.js';

const MAX_SHEETS = 24;
const shift = (v, re, im) => [v[0] + re, v[1] + im];
const PI = Math.PI;

// name -> [number of values, (principal value, k) => value number k]; k = 0 is the principal one.
const BRANCHING = {
  sqrt: [2, (v, k) => (k ? C.neg(v) : v)],
  ln: [3, (v, k) => shift(v, 0, 2 * PI * [0, 1, -1][k])],
  asin: [3, (v, k) => (k ? shift(C.neg(v), PI * [0, 1, -1][k], 0) : v)],
  acos: [3, (v, k) => [v, C.neg(v), shift(C.neg(v), 2 * PI, 0)][k]],
  atan: [3, (v, k) => shift(v, PI * [0, 1, -1][k], 0)],
};
BRANCHING.log = BRANCHING.ln;

/** z^(p/q) has q values; for an irrational power three of infinitely many are shown. */
function powerSheets(b) {
  if (b[1] !== 0) return 3;
  for (let q = 1; q <= 8; q++) if (Math.abs(b[0] * q - Math.round(b[0] * q)) < 1e-9) return q;
  return 3;
}

/**
 * All branches of a function of one variable. constant(name) gives the value of a row.
 * Equal subexpressions choose their branch together: sqrt(z) + 1/sqrt(z) has two sheets, not four.
 */
export function branches(item, byName, constant) {
  const counts = [], slots = new Map();
  const slot = (key, count) => {
    if (!slots.has(key)) { slots.set(key, counts.length); counts.push(count); }
    return slots.get(key);
  };
  const OPS = { '+': C.add, '-': C.sub, '*': C.mul, '/': C.div };

  // Returns { f: (z, choice) => value, key, moves: does it depend on z }.
  const build = (n, scope) => {
    switch (n.k) {
      case 'num': return { f: () => n.v, key: String(n.v), moves: false };
      case 'neg': { const a = build(n.a, scope); return { ...a, f: (z, c) => C.neg(a.f(z, c)), key: `-(${a.key})` }; }
      case 'var': {
        if (n.name in scope) return scope[n.name];
        const v = constant(n.name);
        return { f: () => v, key: n.name, moves: false };
      }
      case 'op': {
        const a = build(n.a, scope), b = build(n.b, scope), key = `(${a.key})${n.op}(${b.key})`, moves = a.moves || b.moves;
        if (n.op !== '^') { const op = OPS[n.op]; return { f: (z, c) => op(a.f(z, c), b.f(z, c)), key, moves }; }
        const count = a.moves && !b.moves ? powerSheets(b.f()) : 1;
        if (count === 1) return { f: (z, c) => C.pow(a.f(z, c), b.f(z, c)), key, moves };
        const k = slot(key, count), turn = b.f();
        return { f: (z, c) => C.mul(C.pow(a.f(z, c), turn), C.exp(C.mul([0, 2 * PI * c[k]], turn))), key, moves };
      }
      case 'call': {
        const args = n.args.map((a) => build(a, scope)), key = `${n.name}(${args.map((a) => a.key)})`, moves = args.some((a) => a.moves);
        const builtin = C.FUNCTIONS[n.name];
        if (!builtin) { const it = byName.get(n.name); return build(it.ast, Object.fromEntries(it.params.map((p, k) => [p, args[k]]))); }
        const rule = moves && BRANCHING[n.name];
        if (!rule) return { f: (z, c) => builtin(...args.map((a) => a.f(z, c))), key, moves };
        const k = slot(key, rule[0]);
        return { f: (z, c) => rule[1](builtin(args[0].f(z, c)), c[k]), key, moves };
      }
      default: throw new Error(T`У функции с интегралом листы не строятся`);
    }
  };

  const { f } = build(item.ast, { [item.params[0]]: { f: (z) => z, key: 'z', moves: true } });
  const total = counts.reduce((a, b) => a * b, 1);
  if (total > MAX_SHEETS) throw new Error(T`Слишком много ветвей: ${total}`);
  const choices = Array.from({ length: total }, (_, n) => counts.map((count) => { const k = n % count; n = Math.floor(n / count); return k; }));
  return {
    count: total,
    /** Different values at z, the principal one first. */
    values(z) {
      const out = [];
      for (const c of choices) {
        const v = f(z, c);
        if (Number.isFinite(v[0]) && Number.isFinite(v[1]) && !out.some((w) => distance(v, w) < 1e-9 * (1 + C.modulus(v)))) out.push(v);
      }
      return out;
    },
  };
}

const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const nearest = (list, v) => list.reduce((a, b) => (a && distance(a, v) <= distance(b, v) ? a : b), null);

/** Continuation along a contour: the value at the start is principal, then always the nearest one. */
export function lift(surface, contour, steps = 480) {
  const path = [];
  let v = surface.values(contour.at(0))[0];
  for (let k = 0; k <= steps && v; k++) {
    const z = contour.at(k / steps);
    v = nearest(surface.values(z), v);
    if (v) path.push({ z, v });
  }
  return path;
}

const N = 42;

const nodeOf = (view) => (i, j) => [view.x + view.size * ((2 * i) / N - 1), view.y + view.size * ((2 * j) / N - 1)];

/** The surface over the view { x, y, size } as cells joined by continuity, ready for drawSheets from any side. */
export function sample(surface, view) {
  const at = nodeOf(view);
  const grid = Array.from({ length: N + 1 }, (_, i) => Array.from({ length: N + 1 }, (__, j) => surface.values(at(i, j))));

  // The height is the part in which the sheets differ more: Re for roots, Im for a logarithm.
  const spread = [0, 0], all = [];
  for (const list of grid.flat()) {
    if (!list.length) continue;
    for (const part of [0, 1]) spread[part] += Math.max(...list.map((v) => v[part])) - Math.min(...list.map((v) => v[part]));
  }
  const part = spread[1] > 1.05 * spread[0] ? 1 : 0;
  for (const list of grid.flat()) for (const v of list) all.push(Math.abs(v[part]));
  all.sort((a, b) => a - b);
  const cap = Math.min(all.at(-1) || 1, 2.2 * (all[Math.floor(all.length * 0.75)] || 1)) || 1;

  const cells = []; // { corners: [[node, value]], color }
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const corners = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]];
    for (const v of grid[i][j]) {
      if (!(Math.abs(v[part]) < cap * 1.6)) continue;
      const gap = Math.min(...grid[i][j].map((o) => (o === v ? Infinity : distance(o, v))));
      const joined = corners.map(([a, b]) => [at(a, b), nearest(grid[a][b], v)]);
      // The next sheet of a logarithm may be missing: leave an edge there instead of a wall.
      if (joined.every(([, next]) => next && !(distance(next, v) > 0.6 * gap && gap > 0.3 * cap))) cells.push({ corners: joined, color: hue(v, false) });
    }
  }
  return { cells, part, cap };
}

/** surface: the result of sample for the same view; paths: results of lift; turn: { yaw, tilt }; s: traversed fraction of the contours.
    Returns what the height is: 'Re' or 'Im'. */
export function drawSheets(plane, { cells, part, cap }, paths, view, turn, s) {
  const { ctx, w, h } = plane;
  const S = 0.29 * Math.min(w, h * 1.2), up = Math.max(0.12, Math.min(1.5, turn.tilt + 0.25));
  const [cy, sy, ce, se] = [Math.cos(turn.yaw), Math.sin(turn.yaw), Math.cos(up), Math.sin(up)];
  const project = (z, v) => {
    const x = (z[0] - view.x) / view.size, y = (z[1] - view.y) / view.size, u = Math.max(-1, Math.min(1, v[part] / cap));
    const a = x * cy - y * sy, b = x * sy + y * cy;
    return [w / 2 + S * a, h / 2 - S * (b * se + 0.95 * u * ce), b * ce - 0.95 * u * se];
  };

  const quads = cells.map(({ corners, color }) => {
    const points = corners.map(([z, v]) => project(z, v));
    return { points, color, depth: points[0][2] + points[1][2] + points[2][2] + points[3][2] };
  });
  quads.sort((p, q) => q.depth - p.depth);
  ctx.lineJoin = 'round';
  for (const { points, color } of quads) {
    ctx.beginPath();
    points.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.globalAlpha = 0.9;
    ctx.fillStyle = color; ctx.fill();
    ctx.globalAlpha = 0.28;
    ctx.strokeStyle = '#101722'; ctx.lineWidth = 0.6; ctx.stroke();
  }
  ctx.globalAlpha = 1;

  const inside = (z) => Math.abs(z[0] - view.x) <= view.size && Math.abs(z[1] - view.y) <= view.size;
  for (const path of paths) {
    const shown = path.slice(0, Math.max(1, Math.round(s * (path.length - 1)) + 1)).filter((p) => inside(p.z));
    if (!shown.length) continue;
    ctx.beginPath();
    shown.forEach((p, k) => { const [x, y] = project(p.z, p.v); if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
    ctx.strokeStyle = 'rgba(16,23,34,.8)'; ctx.lineWidth = 6; ctx.stroke();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.stroke();
    for (const [p, fill] of [[shown[0], '#fff'], [shown.at(-1), '#f97316']]) {
      const [x, y] = project(p.z, p.v);
      ctx.beginPath(); ctx.arc(x, y, 5.5, 0, 2 * PI);
      ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = colors.ink; ctx.lineWidth = 1.5; ctx.stroke();
    }
  }
  return part ? 'Im' : 'Re';
}
