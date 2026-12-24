// A region covered with a mesh and its image: how a function bends a piece of the plane, not only a line.
// The region is what the closed contours go around; without them it is the visible square.
import { outline } from './contour.js';
import { niceStep } from './draw.js';

export const MESHES = ['none', 'cells', 'rays']; // the order is stored in links to scenes
const FINE = 4;      // small quads and line pieces per side of a cell
const RAYS = 24;     // rays in a full turn
const CELLS = 10;    // about this many cells across the region

const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

/** Total winding number of closed broken lines around z: a hole made by a clockwise contour gives zero. */
function winding(loops, z) {
  let n = 0;
  for (const p of loops) for (let k = 1; k < p.length; k++) {
    const [a, b] = [p[k - 1], p[k]], up = a[1] <= z[1];
    if (up === (b[1] <= z[1])) continue;
    const side = (b[0] - a[0]) * (z[1] - a[1]) - (z[0] - a[0]) * (b[1] - a[1]);
    if (up && side > 0) n++; else if (!up && side < 0) n--;
  }
  return n;
}

/** The part of a broken line (closed: of a polygon) inside the region; crossings are found by bisection. */
function clip(points, inside, closed) {
  const flags = points.map(inside), out = [];
  for (let k = 0; k < points.length; k++) {
    if (flags[k]) out.push(points[k]);
    const next = k + 1 < points.length ? k + 1 : closed ? 0 : k;
    if (flags[k] === flags[next]) continue;
    let [a, b] = [points[k], points[next]];
    for (let i = 0; i < 14; i++) { const m = lerp(a, b, 0.5); if (inside(m) === flags[k]) a = m; else b = m; }
    out.push(a);
  }
  return out;
}

/**
 * Image of the region under f. kind: 'cells' or 'rays' (circles and rays from the center of the region).
 * Returns { lines: [{ family: 0 or 1, from, to }], tiles: [{ tint: 0 or 1, from, to }] }, where from are points z and
 * to are f(z). Pieces torn by a cut or a pole are left out.
 */
export function imageOfRegion(f, kind, contours, view) {
  const loops = contours.filter((c) => c.closed).map(outline), all = loops.flat();
  const range = (k) => (all.length ? [Math.min(...all.map((z) => z[k])), Math.max(...all.map((z) => z[k]))] : [[view.x, view.y][k] - view.size, [view.x, view.y][k] + view.size]);
  const [[x0, x1], [y0, y1]] = [range(0), range(1)];
  const inside = loops.length ? (z) => winding(loops, z) !== 0 : (z) => z[0] >= x0 && z[0] <= x1 && z[1] >= y0 && z[1] <= y1;
  const step = niceStep(Math.max(x1 - x0, y1 - y0) / CELLS, 0.7);

  // Mesh coordinates: whole u and v are the lines of the mesh.
  let at, U, V;
  if (kind === 'rays') {
    const c = loops.length ? [(x0 + x1) / 2, (y0 + y1) / 2] : [0, 0];
    const far = Math.max(...[[x0, y0], [x0, y1], [x1, y0], [x1, y1]].map((z) => distance(z, c)));
    at = (u, v) => [c[0] + u * step * Math.cos((2 * Math.PI * v) / RAYS), c[1] + u * step * Math.sin((2 * Math.PI * v) / RAYS)];
    U = [0, Math.min(40, Math.ceil(far / step))]; V = [0, RAYS];
  } else {
    at = (u, v) => [u * step, v * step];
    U = [Math.floor(x0 / step), Math.ceil(x1 / step)]; V = [Math.floor(y0 / step), Math.ceil(y1 / step)];
  }

  const tiles = [], lines = [];
  for (let u = U[0]; u < U[1]; u += 1 / FINE) for (let v = V[0]; v < V[1]; v += 1 / FINE) {
    const d = 1 / FINE, from = clip([at(u, v), at(u + d, v), at(u + d, v + d), at(u, v + d)], inside, true);
    if (from.length > 2) tiles.push({ tint: Math.abs(Math.floor(u) + Math.floor(v)) % 2, from });
  }
  const line = (family, point, [a, b]) => {
    for (let k = a * FINE; k < b * FINE; k++) {
      const from = clip([point(k / FINE), point((k + 0.5) / FINE), point((k + 1) / FINE)], inside, false);
      if (from.length > 1) lines.push({ family, from });
    }
  };
  for (let u = U[0]; u <= U[1]; u++) line(0, (v) => at(u, v), V);
  for (let v = V[0]; v <= V[1]; v++) line(1, (u) => at(u, v), U);

  for (const piece of [...tiles, ...lines]) piece.to = piece.from.map(f);
  const sizes = tiles.flatMap((t) => t.to.map((w) => Math.hypot(...w))).filter(Number.isFinite).sort((a, b) => a - b);
  const typical = sizes[Math.floor(sizes.length * 0.8)] || 1;
  // On a smooth piece the middle of a side goes close to the middle of its image; across a cut or a pole it does not.
  const torn = (a, b, A, B) => {
    const jump = distance(A, B);
    return !(jump < 0.08 * typical) && !(distance(f(lerp(a, b, 0.5)), lerp(A, B, 0.5)) < 0.35 * jump);
  };
  const whole = ({ from, to }, closed) => to.every((w, k) => {
    const next = k + 1 < to.length ? k + 1 : closed ? 0 : k;
    return Number.isFinite(w[0]) && Number.isFinite(w[1]) && Math.hypot(...w) < 60 * typical && (next === k || !torn(from[k], from[next], w, to[next]));
  });
  // Near a pole a straight side becomes an arc: points are added until the broken line follows it.
  const smooth = ({ from, to, ...rest }, closed) => {
    const out = { ...rest, from: [], to: [] };
    const walk = (a, b, A, B, depth) => {
      const m = lerp(a, b, 0.5), M = f(m);
      if (depth === 0 || !(distance(M, lerp(A, B, 0.5)) > 0.015 * typical)) return;
      walk(a, m, A, M, depth - 1);
      out.from.push(m); out.to.push(M);
      walk(m, b, M, B, depth - 1);
    };
    from.forEach((z, k) => {
      out.from.push(z); out.to.push(to[k]);
      const next = k + 1 < from.length ? k + 1 : closed ? 0 : k;
      if (next !== k) walk(z, from[next], to[k], to[next], 6);
    });
    return out;
  };
  const ready = (pieces, closed) => pieces.filter((p) => whole(p, closed)).map((p) => smooth(p, closed));
  return { tiles: ready(tiles, true), lines: ready(lines, false) };
}

/** Position of a point on the way from z to f(z), t from 0 to 1. */
export const onTheWay = (z, w, t) => (t >= 1 ? w : t <= 0 ? z : lerp(z, w, t));

const TINTS = ['#7d9cc4', '#a9c0de'], LINES = ['#fff', '#101722'];

/** Draws the mesh at the moment t of the deformation. tiles = false: lines only, for the plane with the portrait. */
export function drawMesh(plane, mesh, t, tiles = true) {
  const { ctx } = plane;
  ctx.lineJoin = 'round';
  if (tiles) for (const { tint, from, to } of mesh.tiles) {
    plane.polyline(from.map((z, k) => onTheWay(z, to[k], t)));
    ctx.closePath();
    ctx.fillStyle = ctx.strokeStyle = TINTS[tint]; ctx.lineWidth = 0.8; // the stroke hides the seams
    ctx.fill(); ctx.stroke();
  }
  ctx.globalAlpha = tiles ? 1 : 0.6; ctx.lineWidth = 1.3; ctx.lineCap = 'round';
  for (const family of [1, 0]) {
    ctx.strokeStyle = LINES[family];
    ctx.beginPath();
    for (const { from, to } of mesh.lines.filter((l) => l.family === family)) from.forEach((z, k) => {
      const [x, y] = plane.px(onTheWay(z, to[k], t));
      if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y);
    });
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}
