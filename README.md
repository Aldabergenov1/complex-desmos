# Contour

**[Open the course](https://aldabergenov1.github.io/complex-desmos/)** · [calculator only](https://aldabergenov1.github.io/complex-desmos/contour.html) · [Русская версия](README.ru.md)

A Desmos-like calculator for complex functions: type `f(z) = 1/z`, draw a contour, and see the integral
together with the broken line it is added up from. It comes with a course in complex analysis:
56 lessons with live scenes and problems.

![A lesson about the sector contour: text on the left, a phase portrait with the contour and the broken line of the integral on the right](docs/lesson-en.jpg)

## Building locally

To get offline copies you need Node.js. There are no packages to install.

```
git clone https://github.com/Aldabergenov1/complex-desmos.git
cd complex-desmos
npm run build
```

This creates two files. Both open with a double click and work offline in any browser with WebGL2.

- `course.html`: the course site with a roadmap, 56 lessons and a calculator tab.
- `contour.html`: the calculator alone.

Everything is available in English and Russian, in light and dark themes. The course opens in Russian the first time:
press **EN** in the top right corner. Your choice and progress are stored in the browser; a link on the
roadmap carries the progress to another device.

The magnifier opens a search over the lessons, an index of terms and a cheat sheet, all made automatically from the `def` blocks.

On a phone the calculator is a sheet at the bottom of a lesson: tap or drag its strip to fold and unfold it, and zoom the
plane with two fingers.

The order of topics and many explanations follow T. Needham, *Visual Complex Analysis*, 25th Anniversary Edition,
Oxford University Press, 2023. Lessons based on the book end with the matching section numbers. The last three sections go beyond it: the Laplace transform with control, the gamma and zeta functions, and Riemann surfaces with elliptic functions. The lessons on the Mittag-Leffler expansion and the saddle point method are not from the book either.

## Syntax

| Row | Meaning |
|---|---|
| `f(z) = 1/(z^2+a)` | a function, drawn as a phase portrait |
| `a = 2` | a slider |
| `p = 1+2i` | a point you can drag |
| `γ = circle(p, r)` | a circle; the third argument is the number of turns, negative for clockwise |
| `segment(a, b)`, `path(a, b, …)`, `polygon(a, b, c, …)` | a segment, an open and a closed broken line |
| `curve(exp(it), 0, π)` | a curve z(t) |
| `sums(1/n^2, 1, 50)` | the broken line of partial sums of a series |
| `I = ∮_γ f dz` or `int(f, γ)` | an integral |
| `f'(z)`, `f''(z)` | derivatives of your own function of one variable |
| `gamma(z)`, `zeta(z)`, `wp(z, T)` | special functions; `wp` is the Weierstrass function with periods 1 and T, `dwp` its derivative |

Branches are principal. `1/2z` is read as `(1/2)·z`. Dragging snaps to the grid, hold Alt to turn this off.

The Field button draws the Pólya field, the vector conjugate to f(z). The integral equals the work of the field plus
i times its flux. The Sphere tab shows contours and the portrait on the Riemann sphere, the Relief tab shows the height |f|,
the Mesh list on the Image tab covers a region with cells or rays and shows how the function bends it,
and the Sheets tab draws the Riemann surface of a multivalued function with contours lifted onto it.

## Development

```
npm test         # calculator math and every lesson scene
npm run build    # build contour.html and course.html
```

The sources are ES modules, so `index.html` opens only through a server (`python -m http.server`).

| File | Responsibility |
|---|---|
| `src/parser.js` | text to AST |
| `src/scene.js` | links between rows, evaluation in float64 |
| `src/contour.js` | contours, adaptive quadrature, detection of poles and jumps on a contour |
| `src/glsl.js`, `src/portrait.js` | AST to shader, coloring |
| `src/edit.js` | dragging rewrites numbers in the text |
| `src/draw.js`, `src/app.js` | drawing and interface |
| `src/i18n.js`, `src/theme.js` | interface dictionary, canvas colors |
| `src/answers.js` | checking answers to problems |
| `src/diff.js` | symbolic derivative |
| `src/panels.js` | the second plane: one entry per tab |
| `src/region.js` | a mesh on a region and its image |
| `src/history.js` | undo |
| `src/flow.js`, `src/sphere.js`, `src/relief.js`, `src/sheets.js` | Pólya field, Riemann sphere, relief, Riemann surfaces |
| `lessons/en/`, `lessons/ru/` | lesson texts, ordered by the number in the file name |
| `course/` | what in the site belongs to this very course: texts, the spiral map |
| `site/` | the shell of a course: the page, search and cheat sheet, progress, the lesson-to-HTML converter |
| `vendor/katex/` | KaTeX (MIT): checks the formulas at build time, renders the open lesson in the browser |

Interface strings in the code are in Russian because they serve as dictionary keys: `src/i18n.js` maps them to English,
and a test checks that none is missing.

Every push to `main` runs the tests and publishes the site to GitHub Pages (`.github/workflows/pages.yml`).

## Adding a lesson

Create `lessons/ru/57-name.md` and a file with the same name in `lessons/en/`, then rebuild. The header has `title`,
`stage` and `short`, followed by markdown with formulas in `$…$` and blocks `::: kind Title`. All kinds are described
at the top of `site/markdown.mjs`: `def`, `example`, `more`, `guess`, `try`, and the problems `input`, `quiz`, `do`.

Scenes and answers are written only in the Russian file, the English one takes them in order. The blocks must therefore
come in the same order in both files, and `npm test` checks this. The `verify` field of a problem gives an independent
computation of the answer. To link to another lesson use its name, `lesson {{integral}}`, and the number is filled in.

## Limitations

- Portraits are computed in float32, so blocks appear at high zoom. Integrals use float64.
- A function containing an integral with a parameter (`F(w) = ∮_γ f(z)/(z-w) dz`) can be evaluated at a point
  but not drawn as a portrait.
- A `curve` cannot be dragged, only changed through its formula or a slider.
- Of the infinitely many sheets of a logarithm three are drawn.
- Solved problems are remembered by their number in the lesson, so add new problems at the end.

The text is set in CMU Serif (Computer Modern with Cyrillic, OFL license in `vendor/cmu/OFL.txt`).
