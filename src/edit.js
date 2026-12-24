// Dragging objects rewrites the numbers in the text of the rows.
// An edit: { rowId, s, e, orig, real, withI }, where s..e is the place of the number in the original row text.
import * as C from './complex.js';
import { isLiteral } from './parser.js';
import { outline } from './contour.js';
import { round, write } from './format.js';

function literalValue(n) {
  if (n.k === 'num') return n.v;
  if (n.k === 'neg') return C.neg(literalValue(n.a));
  const op = { '+': C.add, '-': C.sub, '*': C.mul, '/': C.div }[n.op];
  return op(literalValue(n.a), literalValue(n.b));
}

const wholeRow = (it) => ({
  rowId: it.id, s: it.rhsStart, e: it.text.length, orig: it.value, real: it.kind === 'slider', withI: it.kind === 'point',
});

// A contour argument can be moved if it is a number or the name of a row holding a number.
function argEdit(it, k, byName) {
  const node = it.ast.args[k];
  if (isLiteral(node)) return { rowId: it.id, s: it.ast.spans[k][0], e: it.ast.spans[k][1], orig: literalValue(node), real: false };
  const target = node.k === 'var' && byName.get(node.name);
  return target && !target.error && (target.kind === 'slider' || target.kind === 'point') ? wholeRow(target) : null;
}

/** Handles: { z, edits, mode: move | radius, center }. */
export function handles(scene) {
  const out = [];
  for (const it of scene.items) {
    if (it.error) continue;
    if (it.kind === 'point') out.push({ z: it.value, edits: [wholeRow(it)], mode: 'move', label: it.name });
    if (it.kind !== 'contour' || it.ast.type === 'curve' || it.ast.type === 'sums') continue;
    const { type, args } = it.ast;
    if (type === 'circle') {
      const [c, r] = [argEdit(it, 0, scene.byName), argEdit(it, 1, scene.byName)];
      const start = it.contour.start, far = it.contour.pieces[1].z(1);
      const center = [(start[0] + far[0]) / 2, (start[1] + far[1]) / 2];
      if (c) out.push({ z: center, edits: [c], mode: 'move' });
      if (r) out.push({ z: start, edits: [{ ...r, real: true }], mode: 'radius', center, curve: outline(it.contour) });
      continue;
    }
    const edits = args.map((_, k) => argEdit(it, k, scene.byName));
    if (args.length <= 12) edits.forEach((e) => e && out.push({ z: e.orig, edits: [e], mode: 'move' }));
    if (edits.every(Boolean)) out.push({ z: null, edits, mode: 'move', curve: outline(it.contour) });
  }
  return out;
}

export function hit(list, plane, x, y, radius) {
  let best = null, bestD = radius;
  for (const h of list) {
    if (!h.z) continue;
    const [a, b] = plane.px(h.z), d = Math.hypot(a - x, b - y);
    if (d < bestD) { best = h; bestD = d; }
  }
  if (best) return best;
  bestD = radius * 0.75;
  for (const h of list) {
    if (!h.curve) continue;
    const pts = h.curve.map((z) => plane.px(z));
    for (let k = 1; k < pts.length; k++) {
      const [ax, ay] = pts[k - 1], [bx, by] = pts[k];
      const L = (bx - ax) ** 2 + (by - ay) ** 2;
      const t = L ? Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / L)) : 0;
      const d = Math.hypot(ax + t * (bx - ax) - x, ay + t * (by - ay) - y);
      if (d < bestD) { best = { ...h, z: null }; bestD = d; }
    }
  }
  return best;
}

export const digitsFor = (scale) => Math.max(0, Math.min(8, Math.ceil(-Math.log10(scale))));

/** originals: Map rowId -> text at the start of the drag. Returns Map rowId -> new text. */
export function applyDrag(handle, originals, from, to, scale, snap) {
  const digits = digitsFor(scale);
  const result = new Map(originals);
  const edits = [...new Map(handle.edits.map((e) => [`${e.rowId}:${e.s}`, e])).values()].sort((a, b) => b.s - a.s);
  let delta = C.sub(to, from);
  if (handle.mode === 'move' && handle.z) delta = C.sub(snap(C.add(handle.z, delta)), handle.z);
  for (const e of edits) {
    let text;
    if (handle.mode === 'radius') {
      const r = C.modulus(C.sub(to, handle.center));
      text = String(Math.max(10 ** -digits, round(snap([r, 0])[0], digits)));
    } else {
      const v = C.add(e.orig, delta);
      text = e.real ? String(round(v[0], digits)) : write(v, digits, e.withI);
    }
    const row = result.get(e.rowId);
    const space = e.withI || row[e.s] === ' ' ? ' ' : '';
    result.set(e.rowId, row.slice(0, e.s) + space + text + row.slice(e.e));
  }
  return result;
}

/** Ramer-Douglas-Peucker: thins out a freehand line. tol is in pixels. */
export function simplify(points, tol) {
  if (points.length < 3) return points;
  const [ax, ay] = points[0], [bx, by] = points.at(-1), L = Math.hypot(bx - ax, by - ay);
  let far = 0, max = 0;
  points.forEach(([x, y], k) => {
    const d = L ? Math.abs((bx - ax) * (ay - y) - (ax - x) * (by - ay)) / L : Math.hypot(x - ax, y - ay);
    if (d > max) { max = d; far = k; }
  });
  if (max <= tol) return [points[0], points.at(-1)];
  return [...simplify(points.slice(0, far + 1), tol).slice(0, -1), ...simplify(points.slice(far), tol)];
}
