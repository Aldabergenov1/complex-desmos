// The roadmap: lessons on a spiral around zero, over the portrait of f(z) = z. A new lesson continues the last turn.
const OUTER = 232, INNER = 34; // radii of the last and the first lesson
const TURN = 2 * Math.PI;

/** Points of n lessons with equal steps along the spiral, and the spiral itself. The distance between turns is close to the step. */
export function layout(n) {
  const gap = Math.sqrt((Math.PI * (OUTER ** 2 - INNER ** 2)) / Math.max(1, n)) * 0.94;
  const radius = (a) => INNER + (gap * a) / TURN, at = (a) => [radius(a) * Math.cos(a), -radius(a) * Math.sin(a)];
  const total = (TURN * (OUTER - INNER)) / gap, SAMPLES = 2000, length = [0]; // length of the arc up to each sample
  for (let k = 1; k <= SAMPLES; k++) {
    const [p, q] = [at((total * (k - 1)) / SAMPLES), at((total * k) / SAMPLES)];
    length.push(length[k - 1] + Math.hypot(p[0] - q[0], p[1] - q[1]));
  }
  const angles = [];
  for (let i = 0, k = 0; i < n; i++) {
    const want = n === 1 ? 0 : (length[SAMPLES] * i) / (n - 1);
    while (k < SAMPLES && length[k + 1] < want) k++;
    const part = k < SAMPLES ? (want - length[k]) / (length[k + 1] - length[k]) : 0;
    angles.push((total * (k + part)) / SAMPLES);
  }
  const line = (from, to) => {
    const pieces = Math.max(2, Math.ceil((to - from) / 0.08));
    return Array.from({ length: pieces + 1 }, (_, k) => at(from + ((to - from) * k) / pieces).map((x) => x.toFixed(1)).join(' ')).join(' L ');
  };
  const points = angles.map(at);
  const nearest = Math.min(...points.flatMap((p, i) => points.slice(0, i).map((q) => Math.hypot(p[0] - q[0], p[1] - q[1]))));
  return { points, size: Math.min(22, 0.38 * nearest), path: (i, j) => `M ${line(angles[i], angles[j])}` };
}

/**
 * Markup of the map. The shell expects links a.node with data-k, the number of the lesson from zero.
 * lessons: [{ id, title, stage }]; isDone(id); here: id of the lesson where the reader stopped, or null; t: texts.
 */
export function drawMap({ lessons, isDone, here, dark, t }) {
  const { points, size, path } = layout(lessons.length);
  const light = dark ? '0.62 0.115' : '0.74 0.125';
  const hues = Array.from({ length: 25 }, (_, k) => `oklch(${light} ${28.6 - k * 15}) ${k * 15}deg`);
  const rings = [100, 50, 25, 12.5, 6.25].map((p) => `rgb(20 28 40 / .0) ${p / 2}%, rgb(20 28 40 / .2) ${p}%`).reverse();
  // Inside a section the line is solid, between sections it is dotted.
  const links = lessons.slice(1).map((l, k) => `<path d="${path(k, k + 1)}" class="link${l.stage === lessons[k].stage ? '' : ' between'}"/>`).join('');
  const nodes = lessons.map((l, k) => {
    const [x, y] = points[k], state = [l.id === here && 'here', isDone(l.id) && 'done'].filter(Boolean).join(' ');
    const label = `${t.lesson(k + 1)}: ${l.title}${isDone(l.id) ? `, ${t.done}` : ''}${l.id === here ? `, ${t.here}` : ''}`;
    return `<a class="node ${state}" href="#lesson/${l.id}" data-k="${k}" aria-label="${label}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="${(l.id === here ? 1.15 : 1) * size}"/><text style="font-size: ${(1.05 * size).toFixed(1)}px">${k + 1}</text></a>`;
  }).join('');
  return `<div class="disc" style="background: radial-gradient(circle closest-side, ${rings.join(', ')}), conic-gradient(from 90deg, ${hues.join(', ')})"></div>
    <svg viewBox="-260 -260 520 520" role="group" aria-label="${t.mapLabel}">${links}${nodes}</svg>`;
}
