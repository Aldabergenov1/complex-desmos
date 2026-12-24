// Riemann sphere. The ray from the north pole through a point of the sphere hits the point z of the equatorial plane:
// 0 is the south pole, the unit circle is the equator, infinity is the north pole.
import { hue } from './draw.js';
import { colors } from './theme.js';

/** Point of the plane -> point of the unit sphere. */
export function lift(z) {
  const r2 = z[0] * z[0] + z[1] * z[1];
  if (!Number.isFinite(r2)) return [0, 0, 1];
  return [(2 * z[0]) / (1 + r2), (2 * z[1]) / (1 + r2), (r2 - 1) / (1 + r2)];
}

/** The inverse; near the north pole returns a very large number. */
export function drop([x, y, h]) {
  const d = Math.max(1e-9, 1 - h);
  return [x / d, y / d];
}

/** turn: { yaw, tilt } in radians. contours: [{ contour, name }], points: [{ value, name }]. f: coloring function or null. */
export function drawSphere(plane, contours, points, f, s, turn) {
  const { ctx, w, h } = plane, R = 0.43 * Math.min(w, h - 10), cx = w / 2, cy = h / 2;
  const [cy1, sy1, ct, st] = [Math.cos(turn.yaw), Math.sin(turn.yaw), Math.cos(turn.tilt), Math.sin(turn.tilt)];
  // Screen x, y and depth (positive on the near side).
  const view = ([x, y, z]) => {
    const a = x * cy1 - y * sy1, b = x * sy1 + y * cy1;
    return [cx + R * a, cy - R * (z * ct + b * st), z * st - b * ct];
  };

  if (f) {
    const N = 34, M = 68;
    const at = (i, j) => { const p = (Math.PI * i) / N, q = (2 * Math.PI * j) / M; return [Math.sin(p) * Math.cos(q), Math.sin(p) * Math.sin(q), Math.cos(p)]; };
    for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) {
      const mid = at(i + 0.5, j + 0.5);
      if (view(mid)[2] < -0.12) continue;
      const v = f(drop(mid));
      ctx.fillStyle = ctx.strokeStyle = Number.isFinite(v[0]) && Number.isFinite(v[1]) ? hue(v, true) : colors.grid;
      ctx.beginPath();
      for (const [a, b] of [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]]) ctx.lineTo(...view(at(a, b)).slice(0, 2));
      ctx.closePath(); ctx.fill(); ctx.lineWidth = 1; ctx.stroke();
    }
  }

  const line = (points, front, back, width) => {
    const p = points.map(view);
    for (const near of [false, true]) {
      ctx.strokeStyle = near ? front : back; ctx.lineWidth = width; ctx.globalAlpha = near ? 1 : 0.35;
      ctx.beginPath();
      for (let k = 1; k < p.length; k++) if ((p[k][2] > 0) === near) { ctx.moveTo(p[k - 1][0], p[k - 1][1]); ctx.lineTo(p[k][0], p[k][1]); }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  };
  ctx.lineCap = 'round';
  const thin = f ? 'rgba(255,255,255,.45)' : colors.axis;
  const steps = Array.from({ length: 73 }, (_, k) => k / 72);
  for (const r of [0.25, 0.5, 1, 2, 4]) line(steps.map((t) => lift([r * Math.cos(2 * Math.PI * t), r * Math.sin(2 * Math.PI * t)])), thin, thin, r === 1 ? 1.8 : 0.8);
  for (let k = 0; k < 6; k++) {
    const a = (Math.PI * k) / 6;
    line(steps.map((t) => { const p = 2 * Math.PI * t; return [Math.sin(p) * Math.cos(a), Math.sin(p) * Math.sin(a), Math.cos(p)]; }), thin, thin, 0.8);
  }
  ctx.strokeStyle = colors.axis; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.stroke();

  for (const { contour, name } of contours) {
    const trail = Array.from({ length: 1201 }, (_, k) => lift(contour.at((s * k) / 1200)));
    line(trail, colors.paper, colors.paper, 6);
    line(trail, colors.ink, colors.ink, 3);
    if (name) label(view(lift(contour.at(0.1))), name, true);
    if (s < 1) dot(view(trail.at(-1)), '#f97316', 6);
  }

  function dot([x, y, d], color, r) {
    ctx.globalAlpha = d > 0 ? 1 : 0.4;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fillStyle = color; ctx.fill();
    ctx.strokeStyle = colors.paper; ctx.lineWidth = 1.5; ctx.stroke(); ctx.globalAlpha = 1;
  }
  function label([x, y, d], text, italic) {
    ctx.globalAlpha = d > -0.05 ? 1 : 0.45;
    ctx.font = `${italic ? 'italic ' : ''}16px "CMU Serif", "Cambria Math", Cambria, Georgia, serif`;
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    ctx.strokeStyle = colors.paper; ctx.lineWidth = 4; ctx.fillStyle = colors.ink;
    ctx.strokeText(text, x + 8, y - 9); ctx.fillText(text, x + 8, y - 9); ctx.globalAlpha = 1;
  }
  for (const [p, text] of [[[0, 0, 1], '∞'], [[0, 0, -1], '0'], [[1, 0, 0], '1'], [[0, 1, 0], 'i'], [[-1, 0, 0], '−1']]) {
    dot(view(p), colors.ink, 3); label(view(p), text);
  }
  for (const { value, name } of points) { dot(view(lift(value)), '#f97316', 5); label(view(lift(value)), name, true); }
}
