// Relief of |f|: the surface above z is raised to |f(z)|. Zeros are pits down to the ground, poles are volcanoes.
// Black line: the section along the real axis, that is, the ordinary graph of |f(x)|.
import { hue } from './draw.js';
import { colors } from './theme.js';

const N = 64;

/** Grid heights; volcano tops are cut off at the level cap. */
export function heights(f, view) {
  const at = (i, j) => [view.x + view.size * ((2 * i) / N - 1), view.y + view.size * ((2 * j) / N - 1)];
  const values = [], sizes = [];
  for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) {
    const w = f(at(i, j)), m = Math.hypot(w[0], w[1]);
    values.push({ w, m: Number.isFinite(m) ? m : Infinity });
    if (Number.isFinite(m)) sizes.push(m);
  }
  sizes.sort((a, b) => a - b);
  const cap = Math.min(sizes.at(-1) || 1, 3.2 * (sizes[sizes.length >> 1] || 1)) || 1;
  return { at, cap, value: (i, j) => values[i * (N + 1) + j] };
}

/** land: the result of heights for the same view: { x, y, size }; turn: { yaw, tilt }. */
export function drawRelief(plane, land, view, turn) {
  const { ctx, w, h } = plane, { cap, value } = land;
  const S = 0.36 * Math.min(w, h * 1.25), up = Math.max(0.12, Math.min(1.5, turn.tilt + 0.3));
  const [cy, sy, ce, se] = [Math.cos(turn.yaw), Math.sin(turn.yaw), Math.cos(up), Math.sin(up)];
  const project = (x, y, z) => { // x, y in [-1, 1], z in [0, 1]
    const a = x * cy - y * sy, b = x * sy + y * cy;
    return [w / 2 + S * a, h * 0.62 - S * (b * se + 1.15 * z * ce), b];
  };
  const point = (i, j) => { const v = value(i, j); return project((2 * i) / N - 1, (2 * j) / N - 1, Math.min(v.m, cap) / cap); };

  const quads = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) quads.push([i, j, project((2 * i + 1) / N - 1, (2 * j + 1) / N - 1, 0)[2]]);
  quads.sort((p, q) => q[2] - p[2]);
  // The real-axis line is drawn in the same order as the cells, so nearer slopes hide it.
  const row = Math.round(((0 - view.y) / view.size + 1) * (N / 2));
  for (const [i, j] of quads) {
    const p = [point(i, j), point(i + 1, j), point(i + 1, j + 1), point(i, j + 1)], v = value(i, j);
    ctx.beginPath();
    p.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.fillStyle = ctx.strokeStyle = v.m >= cap ? colors.label : Number.isFinite(v.w[0]) ? hue(v.w, true) : colors.grid;
    ctx.lineWidth = 0.7; ctx.fill(); ctx.stroke();
    if (j === row) {
      ctx.strokeStyle = '#101722'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(p[0][0], p[0][1]); ctx.lineTo(p[1][0], p[1][1]); ctx.stroke();
    }
  }
}
