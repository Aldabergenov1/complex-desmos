// The second plane. Each panel is one entry of PANELS and knows everything about itself: what it draws,
// what it writes above the picture and which contours can be traversed on it.
import { drawImage, drawTrace, fitTrace, imageBounds, imageOf } from './draw.js';
import { riemannSum } from './contour.js';
import { show } from './format.js';
import { drawMesh, imageOfRegion, onTheWay } from './region.js';
import { drawRelief, heights } from './relief.js';
import { drawSheets, lift, sample } from './sheets.js';
import { drawSphere } from './sphere.js';
import { T } from './i18n.js';
import { colors } from './theme.js';

/** Keeps the last result while the inputs are the same: turning a body or moving along a contour changes neither f nor the view. */
function remember() {
  let inputs = null, result;
  return (next, make) => {
    if (!inputs || next.some((x, k) => x !== inputs[k])) { result = make(); inputs = next; }
    return result;
  };
}
const ofView = ({ x, y, size }) => [x, y, size];
const images = remember(), meshes = remember(), relief = remember(), surfaces = remember(), grids = remember();

/**
 * draw(plane, now) paints one frame.
 *   now: { scene, plotted, points, active, view, turn, s, steps, mesh, fit }
 *     plotted: the row whose portrait is shown, or null; active: the row of the chosen integral, or undefined;
 *     s: traversed fraction; mesh: one of MESHES, how to cover the region; fit: { scale }, memory of the zoom, scale = 0 fits anew.
 * Returns { title, empty, walk, marks, stepped, meshed, deforms, under }, every field may be missing:
 *   empty: a hint instead of a picture; walk: contours along which s runs, without them the slider is hidden;
 *   marks: points to show on the main plane; stepped, meshed: the choice of the number of steps, of the mesh makes sense;
 *   deforms: s runs along the deformation of the plane, not along contours; under(plane): what to add to the main plane.
 * turns: the panel shows a body that is turned by dragging.
 */
export const PANELS = { // the order is stored in links to scenes: add new panels at the end
  sum: {
    draw(plane, { active, s, steps, fit }) {
      const t = active?.trace;
      if (!t) return { stepped: true, title: T`Плоскость интеграла`, empty: T`Нарисуй контур на плоскости. Здесь появится сумма шагов f(z)·dz: её конец и есть интеграл.` };
      const title = t.isWhole ? active.text.trim() : T`Сам интеграл из строки ${active.name || active.text.trim()}, без множителей`;
      if (t.status === 'singular') return { stepped: true, title, empty: T`Контур проходит через особенность. Интеграл расходится, сдвинь контур.` };
      const riemann = steps ? riemannSum(t.f, t.contour, steps) : null;
      fitTrace(plane, [...t.leaves, ...(riemann || [])].map((l) => l.w), fit);
      plane.axes({ line: colors.grid, axis: colors.axis, text: colors.label });
      drawTrace(plane, t, s, riemann);
      return {
        stepped: true, walk: [t.contour], marks: riemann?.map((p) => p.z),
        title: riemann ? T`Сумма из ${steps} шагов: ${show(riemann.at(-1).w, 1e-9, 4)}` : title,
      };
    },
  },

  image: {
    draw(plane, { scene, plotted, view, s, mesh: kind, fit }) {
      const list = plotted ? contours(scene) : [];
      if (plotted && kind !== 'none') return deformation(plane, scene, plotted, list, view, s, kind, fit);
      if (!list.length) return { meshed: Boolean(plotted), title: T`Плоскость w = f(z)`, empty: T`Нужны функция с включённым портретом и контур. Здесь появится образ контура.` };
      const curves = images([scene, plotted], () => list.map((it) => imageOf(value(plotted), it.contour)));
      const turns = curves.length === 1 ? curves[0].turns : null;
      fitTrace(plane, imageBounds(curves), fit);
      plane.axes({ line: colors.grid, axis: colors.axis, text: colors.label });
      curves.forEach((m, k) => drawImage(plane, m, s, list[k].name && `${plotted.name || 'f'}(${list[k].name})`));
      plane.dot([0, 0], 3.5, colors.ink, null);
      return {
        meshed: true, walk: list.map((it) => it.contour),
        title: turns === null ? T`Плоскость w = f(z)` : T`Плоскость w, оборотов вокруг нуля: ${turns}`.replace('-', '−'),
      };
    },
  },

  sphere: {
    turns: true,
    draw(plane, { scene, plotted, points, s, turn }) {
      const list = contours(scene);
      drawSphere(plane, list, points, plotted ? value(plotted) : null, s, turn);
      return { title: T`Сфера Римана, её можно вращать`, walk: list.map((it) => it.contour) };
    },
  },

  relief: {
    turns: true,
    draw(plane, { scene, plotted, view, turn }) {
      const title = T`Рельеф |f|, его можно вращать`;
      if (!plotted) return { title, empty: T`Включи портрет функции, и здесь появится рельеф её модуля.` };
      drawRelief(plane, relief([scene, plotted, ...ofView(view)], () => heights(value(plotted), view)), view, turn);
      return { title };
    },
  },

  sheets: {
    turns: true,
    draw(plane, { scene, plotted, view, turn, s }) {
      if (!plotted) return { empty: T`Включи портрет функции, и здесь появятся все её ветви.` };
      const list = contours(scene);
      let surface, paths;
      try {
        ({ surface, paths } = surfaces([scene, plotted], () => {
          const all = scene.sheets(plotted);
          return { surface: all, paths: list.map((it) => lift(all, it.contour)) };
        }));
      } catch (e) { return { empty: e.message }; } // the formula has no finite set of sheets to draw
      const grid = grids([scene, plotted, ...ofView(view)], () => sample(surface, view));
      const height = drawSheets(plane, grid, paths, view, turn, s);
      const round = list.length === 1 && list[0].contour.closed && paths[0].length ? paths[0] : null;
      return {
        walk: list.map((it) => it.contour),
        title: round
          ? T`После обхода ${list[0].name || ''}: ${show(round[0].v, 1e-6, 4)} → ${show(round.at(-1).v, 1e-6, 4)}`
          : T`Листов: ${surface.count}, высота ${height} ${plotted.name || 'f'}`,
      };
    },
  },
};

/** The region with its mesh and all contours on the way from z to f(z). */
function deformation(plane, scene, plotted, list, view, s, kind, fit) {
  const f = value(plotted), region = list.map((it) => it.contour);
  // With a closed contour the region does not depend on the view, and moving the plane computes nothing.
  const inputs = region.some((c) => c.closed) ? [] : ofView(view);
  const mesh = meshes([scene, plotted, kind, ...inputs], () => imageOfRegion(f, kind, region, view));
  const curves = images([scene, plotted], () => region.map((c) => imageOf(f, c)));
  const moved = curves.map((m) => ({ ...m, points: m.points.map((w, k) => onTheWay(m.from[k], w, s)) }));
  if (s < 1) fit.scale = 0; // the picture follows the deformation without steps
  fitTrace(plane, imageBounds([...moved, { points: mesh.tiles.flatMap((t) => t.to.map((w, k) => onTheWay(t.from[k], w, s))) }]), fit);
  plane.axes({ line: colors.grid, axis: colors.axis, text: colors.label });
  drawMesh(plane, mesh, s);
  moved.forEach((m, k) => drawImage(plane, m, 1, list[k].name && (s < 1 ? list[k].name : `${plotted.name || 'f'}(${list[k].name})`)));
  plane.dot([0, 0], 3.5, colors.ink, null);
  return {
    meshed: true, deforms: true,
    title: s < 1 ? T`Деформация: ${Math.round(100 * s)}%` : T`Область на плоскости w = f(z)`,
    under: (main) => drawMesh(main, mesh, 0, false),
  };
}

const contours = (scene) => scene.items.filter((it) => it.contour);
const value = (item) => (z) => item.fn([z]);
