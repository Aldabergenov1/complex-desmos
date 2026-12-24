// Everything drawn on the 2D canvas over the portrait, and the plane of the integral.
import { outline } from './contour.js';
import { phase } from './complex.js';
import { HUE_SHIFT } from './portrait.js';
import { show } from './format.js';
import { colors } from './theme.js';

export function niceStep(scale, px = 85) {
  const raw = scale * px, p = 10 ** Math.floor(Math.log10(raw));
  return p * [1, 2, 5, 10].find((m) => m * p >= raw);
}

/** A plane on canvas: view.x, view.y at the center, view.scale units per pixel. */
export class Plane {
  constructor(canvas) { this.canvas = canvas; this.ctx = canvas.getContext('2d'); this.w = this.h = 1; this.view = { x: 0, y: 0, scale: 0.01 }; }

  begin(dpr) {
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.ctx.clearRect(0, 0, this.w, this.h);
  }

  px(z) { const v = this.view; return [this.w / 2 + (z[0] - v.x) / v.scale, this.h / 2 - (z[1] - v.y) / v.scale]; }
  at(x, y) { const v = this.view; return [v.x + (x - this.w / 2) * v.scale, v.y - (y - this.h / 2) * v.scale]; }

  axes({ line, axis, text, halo }) {
    const { ctx, w, h } = this, step = niceStep(this.view.scale);
    const [x0, y0] = this.at(0, h), [x1, y1] = this.at(w, 0), [ox, oy] = this.px([0, 0]);
    const digits = Math.max(0, -Math.floor(Math.log10(step) + 1e-9));
    const label = (k, unit) => {
      const s = (k * step).toFixed(digits).replace('-', '−');
      return unit && +(k * step).toFixed(digits) === 1 ? 'i' : unit && +(k * step).toFixed(digits) === -1 ? '−i' : s + unit;
    };
    ctx.font = '14px "CMU Serif", Georgia, serif';
    ctx.lineWidth = 1;
    const put = (s, x, y) => {
      if (halo) { ctx.strokeStyle = halo; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.strokeText(s, x, y); ctx.lineWidth = 1; }
      ctx.fillStyle = text; ctx.fillText(s, x, y);
    };
    const rule = (a, b, c, d, zero) => { ctx.strokeStyle = zero ? axis : line; ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); };
    const labels = [];
    for (let k = Math.ceil(x0 / step); k * step <= x1; k++) {
      const x = Math.round(this.px([k * step, 0])[0]) + 0.5;
      rule(x, 0, x, h, k === 0);
      if (k) labels.push(['center', 'top', label(k, ''), x, Math.min(h - 20, Math.max(6, oy + 6))]);
    }
    for (let k = Math.ceil(y0 / step); k * step <= y1; k++) {
      const y = Math.round(this.px([0, k * step])[1]) + 0.5;
      rule(0, y, w, y, k === 0);
      if (k) labels.push(['left', 'middle', label(k, 'i'), Math.min(w - 40, Math.max(6, ox + 6)), y]);
    }
    for (const [align, base, s, x, y] of labels) { ctx.textAlign = align; ctx.textBaseline = base; put(s, x, y); }
  }

  polyline(points) {
    this.ctx.beginPath();
    points.forEach((z, k) => { const [x, y] = this.px(z); if (k) this.ctx.lineTo(x, y); else this.ctx.moveTo(x, y); });
  }

  dot(z, r, fill, stroke = '#101722', width = 1.5) {
    const { ctx } = this, [x, y] = this.px(z);
    ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI);
    ctx.fillStyle = fill; ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }

  arrowHead(from, to, size) {
    const { ctx } = this, [x0, y0] = this.px(from), [x, y] = this.px(to);
    const a = Math.atan2(y - y0, x - x0);
    ctx.beginPath();
    ctx.moveTo(x + size * Math.cos(a), y + size * Math.sin(a));
    for (const t of [2.4, -2.4]) ctx.lineTo(x + size * Math.cos(a + t), y + size * Math.sin(a + t));
    ctx.closePath();
  }

  tag(text, z, dx, dy) {
    const { ctx } = this, [x, y] = this.px(z);
    ctx.font = 'italic 17px "CMU Serif", "Cambria Math", Cambria, Georgia, serif';
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round'; ctx.lineWidth = 4; ctx.strokeStyle = this.bare ? colors.paper : 'rgba(16,23,34,.75)';
    ctx.strokeText(text, x + dx, y + dy);
    ctx.fillStyle = this.bare ? colors.ink : '#fff'; ctx.fillText(text, x + dx, y + dy);
  }
}

export function drawContour(plane, contour, name, active) {
  const { ctx } = plane;
  ctx.lineJoin = ctx.lineCap = 'round';
  plane.polyline(outline(contour));
  const line = plane.bare ? colors.ink : '#fff', edge = plane.bare ? colors.paper : 'rgba(16,23,34,.7)';
  ctx.strokeStyle = edge; ctx.lineWidth = active ? 6 : 4.5; ctx.stroke();
  ctx.strokeStyle = line; ctx.lineWidth = active ? 3 : 1.75; ctx.stroke();
  for (const s of [0.2, 0.7]) {
    plane.arrowHead(contour.at(s - 0.004), contour.at(s), active ? 9 : 7);
    ctx.fillStyle = line; ctx.fill();
    ctx.strokeStyle = edge; ctx.lineWidth = 1.25; ctx.stroke();
  }
  if (name) plane.tag(name, contour.at(0.1), 10, -10);
}

export function drawCross(plane, z, color) {
  const { ctx } = plane, [x, y] = plane.px(z);
  for (const [c, w] of [['#fff', 6], [color, 3]]) {
    ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - 6, y - 6); ctx.lineTo(x + 6, y + 6); ctx.moveTo(x + 6, y - 6); ctx.lineTo(x - 6, y + 6); ctx.stroke();
  }
}

/** Color of the value w; modulus bands are visible on the sphere as on the portrait. */
export const hue = (w, bands = false) => `oklch(${bands ? `${0.66 + 0.09 * ((Math.log2(Math.hypot(w[0], w[1]) + 1e-300) % 1 + 1) % 1)} 0.13` : colors.curve} ${((phase(w) + HUE_SHIFT) * 180) / Math.PI})`;

/** Accumulated integral at the fraction s of the path. */
export function traceAt(trace, s) {
  const { leaves } = trace;
  let k = leaves.findIndex((l) => l.s >= s);
  if (k < 0) k = leaves.length - 1;
  if (k === 0) return leaves[0].w;
  const a = leaves[k - 1], b = leaves[k], t = b.s > a.s ? (s - a.s) / (b.s - a.s) : 1;
  return [a.w[0] + (b.w[0] - a.w[0]) * t, a.w[1] + (b.w[1] - a.w[1]) * t];
}

const SAMPLES = 900;

/** Image of a contour: source points z in from, points f(z) and the winding number around zero (null if the contour is open or f jumps). */
export function imageOf(f, contour) {
  const from = Array.from({ length: SAMPLES + 1 }, (_, k) => contour.at(k / SAMPLES)), points = from.map(f);
  let turn = 0, broken = !contour.closed;
  for (let k = 1; k <= SAMPLES; k++) {
    let d = phase(points[k]) - phase(points[k - 1]);
    d -= 2 * Math.PI * Math.round(d / (2 * Math.PI));
    if (!(Math.abs(d) < 1)) broken = true; // a cut, a pole or a zero on the contour
    turn += d;
  }
  return { from, points, turns: broken ? null : Math.round(turn / (2 * Math.PI)) + 0 };
}

/** Draws the image; s is the traversed fraction of the contour. A point w has the portrait color of its preimage. */
export function drawImage(plane, image, s, name) {
  const { ctx } = plane, { points } = image, last = Math.round(s * SAMPLES);
  const far = 0.3 * Math.min(plane.w, plane.h) * plane.view.scale;
  const gap = (a, b) => !(Math.hypot(a[0] - b[0], a[1] - b[1]) < far);
  ctx.lineCap = 'round'; ctx.lineWidth = 3.5;
  for (let k = 1; k <= last; k++) {
    if (gap(points[k - 1], points[k])) continue;
    ctx.strokeStyle = hue(points[k]);
    plane.polyline([points[k - 1], points[k]]);
    ctx.stroke();
  }
  for (const t of [0.2, 0.7]) {
    const k = Math.round(t * SAMPLES);
    if (k > last || gap(points[k - 4], points[k])) continue;
    plane.arrowHead(points[k - 4], points[k], 8);
    ctx.fillStyle = colors.ink; ctx.fill();
  }
  if (name && Number.isFinite(points[90][0])) {
    const [x, y] = plane.px(points[90]);
    ctx.font = 'italic 16px "CMU Serif", "Cambria Math", Cambria, Georgia, serif';
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineWidth = 4; ctx.strokeStyle = colors.paper; ctx.fillStyle = colors.ink;
    ctx.strokeText(name, x + 10, y - 10); ctx.fillText(name, x + 10, y - 10);
  }
  if (s < 1) plane.dot(points[last], 6, '#f97316', '#fff', 2);
}

/** Visible part of the images: spikes near poles must not squeeze the rest of the picture. */
export function imageBounds(images) {
  const finite = images.flatMap((m) => m.points).filter((w) => Number.isFinite(w[0]) && Number.isFinite(w[1]));
  const size = (w) => Math.hypot(w[0], w[1]);
  const sorted = finite.map(size).sort((a, b) => a - b);
  const limit = 4 * (sorted[Math.floor(sorted.length * 0.8)] || 1);
  return finite.filter((w) => size(w) <= limit);
}

/** Fits the view to the broken line, with a margin so that the picture does not jitter while dragging. */
export function fitTrace(plane, points, state) {
  let [x0, x1, y0, y1] = [0, 0, 0, 0];
  for (const [x, y] of points) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const need = Math.max((x1 - x0) / (plane.w - 90), (y1 - y0) / (plane.h - 70), 1e-9);
  if (!state.scale || need > state.scale || need < 0.45 * state.scale) state.scale = need * 1.15;
  plane.view = { x: (x0 + x1) / 2, y: (y0 + y1) / 2, scale: state.scale };
}

/** Broken line of the integral. A link has the portrait color of the contour point where f was taken. */
export function drawTrace(plane, trace, s, riemann) {
  const { ctx } = plane;
  ctx.lineJoin = ctx.lineCap = 'round';
  const end = traceAt(trace, s);
  const seen = trace.leaves.filter((l) => l.s <= s);
  ctx.lineWidth = riemann ? 1.5 : 3.5;
  ctx.globalAlpha = riemann ? 0.45 : 1;
  for (let k = 1; k <= seen.length; k++) {
    const a = seen[k - 1], b = seen[k] || { w: end, z: trace.contour.at(s) };
    const mid = [(a.z[0] + b.z[0]) / 2, (a.z[1] + b.z[1]) / 2];
    ctx.strokeStyle = hue(trace.f(mid));
    plane.polyline([a.w, b.w]);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  if (riemann) {
    const n = riemann.length - 1, shown = Math.round(s * n);
    for (let k = 1; k <= shown; k++) {
      const color = hue(trace.f(trace.contour.at((k - 0.5) / n)));
      ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = 2.5;
      plane.polyline([riemann[k - 1].w, riemann[k].w]); ctx.stroke();
      if (n <= 60) plane.dot(riemann[k].w, 3, color, null);
    }
  }
  // The vector from zero to the current value is the integral itself.
  ctx.setLineDash([4, 4]); ctx.strokeStyle = colors.dash; ctx.lineWidth = 1.25;
  plane.polyline([[0, 0], end]); ctx.stroke(); ctx.setLineDash([]);
  plane.dot([0, 0], 3.5, colors.ink, null);
  plane.dot(end, 6, colors.paper, colors.ink, 2.5);
  const [x, y] = plane.px(end), text = show(end, trace.err, 4);
  ctx.font = '14px "CMU Serif", "Cambria Math", Cambria, Georgia, serif';
  const width = ctx.measureText(text).width, right = x + 12 + width < plane.w - 4;
  ctx.textAlign = right ? 'left' : 'right'; ctx.textBaseline = 'middle';
  ctx.strokeStyle = colors.paper; ctx.lineWidth = 4; ctx.fillStyle = colors.ink;
  const tx = right ? x + 12 : x - 12, ty = Math.max(12, y - 12);
  ctx.strokeText(text, tx, ty); ctx.fillText(text, tx, ty);
}
