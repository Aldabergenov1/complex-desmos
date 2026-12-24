// Pólya field: at the point z stands the vector conjugate to f(z). Then
//   integral of f dz along the contour = work of the field + i * flux of the field across it from left to right.
// Speed in the picture is compressed: v / (v + median), otherwise everything flies off near a pole.
import { colors } from './theme.js';

const COUNT = 240, TAIL = 0.3, CELL = 46;

export class Flow {
  constructor(canvas, plane) {
    this.canvas = canvas; this.plane = plane; this.ctx = canvas.getContext('2d');
    this.particles = []; this.f = null; this.frame = 0;
    this.still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /** f = null switches the field off. Called on every redraw of the plane. */
  show(f, dpr) {
    this.f = f; this.dpr = dpr;
    if (!f) { this.stop(); this.particles = []; this.clear(); return; }
    this.measure();
    this.paint(0);
    if (!this.frame && !this.still) this.start();
  }

  stop() { cancelAnimationFrame(this.frame); this.frame = 0; }

  /** New scene: trails of the previous field are no longer needed. */
  reset() { this.particles = []; }

  clear() { this.ctx.setTransform(1, 0, 0, 1, 0, 0); this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height); }

  vector(z) {
    const w = this.f(z), m = Math.hypot(w[0], w[1]);
    return Number.isFinite(m) && m > 0 ? { x: w[0] / m, y: -w[1] / m, m } : null;
  }

  measure() {
    const { plane } = this, sizes = [];
    this.arrows = [];
    for (let x = CELL / 2; x < plane.w; x += CELL) for (let y = CELL / 2; y < plane.h; y += CELL) {
      const v = this.vector(plane.at(x, y));
      if (v) { this.arrows.push([x, y, v]); sizes.push(v.m); }
    }
    this.median = sizes.sort((a, b) => a - b)[sizes.length >> 1] || 1;
  }

  start() {
    let last = performance.now();
    const tick = (now) => {
      this.paint(Math.min(0.05, (now - last) / 1000));
      last = now;
      this.frame = requestAnimationFrame(tick);
    };
    this.frame = requestAnimationFrame(tick);
  }

  spawn() {
    const { plane } = this;
    return { z: plane.at(Math.random() * plane.w, Math.random() * plane.h), tail: [], life: 1 + 3 * Math.random() };
  }

  paint(dt) {
    const { ctx, plane } = this;
    this.clear();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.strokeStyle = ctx.fillStyle = colors.ink;
    ctx.lineCap = 'round';
    ctx.globalAlpha = 0.55; ctx.lineWidth = 1.4;
    for (const [x, y, v] of this.arrows) {
      const L = 7 + (22 * v.m) / (v.m + this.median), dx = v.x * L, dy = -v.y * L;
      const x1 = x + dx / 2, y1 = y + dy / 2, a = Math.atan2(dy, dx);
      ctx.beginPath(); ctx.moveTo(x - dx / 2, y - dy / 2); ctx.lineTo(x1, y1); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x1 + 3 * Math.cos(a), y1 + 3 * Math.sin(a));
      for (const t of [2.5, -2.5]) ctx.lineTo(x1 + 5 * Math.cos(a + t), y1 + 5 * Math.sin(a + t));
      ctx.fill();
    }
    if (this.still) { ctx.globalAlpha = 1; return; }
    while (this.particles.length < COUNT) this.particles.push(this.spawn());
    ctx.globalAlpha = 0.9; ctx.lineWidth = 2; ctx.strokeStyle = colors.flow;
    ctx.beginPath();
    this.particles = this.particles.map((p) => {
      const v = this.vector(p.z), [x, y] = plane.px(p.z);
      p.life -= dt;
      if (!v || p.life < 0 || x < -20 || y < -20 || x > plane.w + 20 || y > plane.h + 20) return this.spawn();
      p.tail.push({ z: p.z, age: 0 });
      for (const t of p.tail) t.age += dt;
      while (p.tail[0].age > TAIL) p.tail.shift();
      const step = ((130 * v.m) / (v.m + this.median)) * plane.view.scale * dt;
      p.z = [p.z[0] + v.x * step, p.z[1] + v.y * step];
      p.tail.forEach((t, k) => { const q = plane.px(t.z); if (k) ctx.lineTo(...q); else ctx.moveTo(...q); });
      ctx.lineTo(...plane.px(p.z));
      return p;
    });
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
}
