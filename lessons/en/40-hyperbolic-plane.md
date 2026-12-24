title: The hyperbolic plane
stage: Non-Euclidean geometry
short: Infinitely many parallels through a point
book: 6.1.1–6.1.2, 6.3.1–6.3.6, 6.3.9

For two thousand years people tried to derive Euclid's fifth postulate from the others: through a point outside a line there is exactly one line that does not meet it. At the beginning of the 19th century Gauss, Bolyai and Lobachevsky independently assumed the opposite and found no contradiction. Lobachevsky was the first to publish his geometry, in 1829. And a model in which it can be seen fits in the upper half-plane.

## A world where everything shrinks toward the edge

Take the half-plane $y>0$ and change the ruler in it.

::: def The metric of the half-plane
$$ds=\frac{|dz|}{\operatorname{Im}z}.$$
The closer to the real axis, the longer the same segment of the map is in this world. The axis $y=0$ is called the horizon.
:::

Imagine a creature walking down with equal steps. For us the steps get smaller: at height $\frac12$ they are half as long as at height $1$. It will never reach the horizon:

$$d(i,\,iy)=\int_y^1\frac{dt}t=\ln\frac1y\to\infty.$$

::: try Equal disks
For the inhabitants of this world the four disks on the left are the same, and the distance between neighboring centers is $\ln2$ every time. Drag $p$ up and down. A circle looks like an ordinary circle here, only its center $p$ is shifted down: the way to the lower edge is as long as the way to the upper one.
:::

## Lines

It pays for a shortest path to climb higher, where steps are larger, and cover most of the way there. So it bends.

::: def Hyperbolic lines
Lines are semicircles centered on the real axis and vertical rays. Exactly one such line passes through any two points.
:::

::: more Why semicircles
For a vertical ray everything is clear: any detour adds horizontal motion and only makes the path longer.

Inversion in a semicircle centered on the axis (lesson {{inversion}}) preserves the metric. A point at distance $\rho$ from the center goes to distance $\frac{R^2}\rho$, small segments near it are multiplied by $\frac{R^2}{\rho^2}$, and the height is multiplied by the same number. The quotient $\frac{|dz|}y$ does not change.

An inversion centered at an end of a semicircle turns it into a vertical ray. Shortest paths go to shortest paths, so the semicircle is shortest too.
:::

::: def Distance
$$d(a,b)=\ln\frac{1+m}{1-m},\qquad m=\left|\frac{a-b}{a-\bar b}\right|.$$
:::

::: try The line through two points
The center $c$ is equidistant from $a$ and $b$ and lies on the axis. Lower both points toward the horizon: they are close on the map, but the distance $d$ grows.
:::

::: example Example: a detour or straight ahead
**Given.** The points $-1+i$ and $1+i$. Compare the horizontal path with the path along a hyperbolic line.

**Step 1.** The horizontal segment runs at height $1$, its length is $2$.

**Step 2.** $m=\left|\dfrac{-2}{-2+2i}\right|=\dfrac1{\sqrt2}$, $\ d=\ln\dfrac{\sqrt2+1}{\sqrt2-1}=2\ln(1+\sqrt2)$.

**Answer:** $\boxed{1.76<2}$
:::

## Parallels

::: try Turn a line about a point
The small semicircle is the given line. The large one passes through $p$. Change $c$. For $|c|<1.5$ the lines do not meet, and there are infinitely many such lines. For $c=\pm1.5$ they converge at the horizon, and it is these two lines that Lobachevsky called parallel.
:::

Drop a perpendicular from the point $p$ to the line and denote its length by $D$. The angle $\Pi$ between the perpendicular and a parallel is called the angle of parallelism. For Euclid it is always a right angle, here it depends on the distance.

::: def The Bolyai–Lobachevsky formula
$$\tan\frac{\Pi(D)}2=e^{-D}.$$
:::

For small $D$ the angle is almost right, so a small piece of this plane cannot be told from an ordinary one. For large $D$ it is almost zero.

## Triangles

::: def Angular defect
The area of a triangle with angles $\alpha$, $\beta$, $\gamma$ is
$$S=\pi-\alpha-\beta-\gamma.$$
:::

Compare with lesson {{sphere-geometry}}: the sign there was the opposite. The curvature of this plane is $K=-1$ at every point.

::: guess The largest triangle
The sides of a triangle can be made as long as you like. How large can the area be?
---
Less than $\pi$, because the angles are positive. The triangle whose vertices have gone to the horizon comes close to $\pi$: its sides are infinite, all its angles are zero, and its area is finite.
:::

## Is there such a surface

Tie a string of length $1$ to a pebble, lay it perpendicular to the edge of a table and move the free end along the edge. The pebble describes a tractrix. Rotating it about the edge we get a pseudosphere, which looks like an infinite gramophone horn. Its curvature is $-1$ everywhere.

In 1868 Beltrami noticed that if the pseudosphere is cut and unrolled conformally, it becomes the piece $y\ge1$, $0\le x<2\pi$ of the half-plane with exactly the metric $\frac{|dz|}y$. The whole hyperbolic plane does not fit on a smooth surface in ordinary space, as Hilbert proved in 1901. There is a map, but there is no globe.

## Problems

::: input Find the hyperbolic distance between the points $i$ and $5i$.
wrong: That is the distance on the map.
wrong: The integral $\int_1^5\frac{dy}y$ depends on the ratio of the heights.
hint: $\displaystyle\int_1^5\frac{dy}y$.

$\ln5\approx1.609$.
:::

::: input A hyperbolic line passes through $1+2i$ and $4+i$. At which point of the real axis is its center?
wrong: That is the horizontal midpoint. The points have different heights.
wrong: Check: the distances from $3$ to the points are $\sqrt8$ and $\sqrt2$.
hint: The center $c$ is equidistant: $|1+2i-c|=|4+i-c|$.

$(1-c)^2+4=(4-c)^2+1$, hence $c=2$, and the radius is $\sqrt5$.
:::

::: input The angles of a triangle are $\frac\pi4$, $\frac\pi6$ and $0$: one vertex is on the horizon. Find the area.
wrong: That is the sum of the angles.
wrong: Here the angles are subtracted from $\pi$.
hint: $S=\pi-\alpha-\beta-\gamma$.

$\pi-\dfrac{5\pi}{12}=\dfrac{7\pi}{12}$.
:::

::: input A point is at the distance $D=\ln(1+\sqrt2)$ from a line. What is the angle of parallelism?
wrong: That is half of the angle: $\tan\frac\pi8=\sqrt2-1$.
wrong: It would be a right angle for Euclid.
hint: $e^{-D}=\dfrac1{1+\sqrt2}=\sqrt2-1$.

$\tan\dfrac\Pi2=\sqrt2-1$, $\ \Pi=\dfrac\pi4$.
:::

::: input On the map the pseudosphere is the strip $0\le x<2\pi$, $y\ge1$. What is its area in the metric $\frac{|dz|}y$?
wrong: That is the area of a sphere.
wrong: Check: $\int_1^\infty\frac{dy}{y^2}=1$, and the width is $2\pi$.
hint: The area is $\displaystyle\iint\frac{dx\,dy}{y^2}$.

The surface is infinite, but its area is finite. Huygens found this as early as 1693.
:::

::: quiz Through a point outside a line draw lines that do not meet it. How many are there on the hyperbolic plane?
- [ ] Exactly two :: Those are the two boundary ones, which converge with it at the horizon. There are others between them.
- [x] Infinitely many :: The whole pencil between the two boundary ones.
- [ ] None :: That is so on the sphere.
:::

::: quiz A square with four right angles was drawn on the hyperbolic plane. What is wrong?
- [x] There is no such quadrilateral :: A diagonal divides it into two triangles, each with an angle sum less than $\pi$. The total is less than $2\pi$.
- [ ] Nothing, if the square is small :: The angles of a small one are close to right but still smaller.
- [ ] The sides cannot be equal :: They can. A regular quadrilateral exists, it just has acute angles.
:::

::: do Make the lines parallel
Choose the $c$ for which the line through $p$ converges with the given one at the point $-1$ of the horizon.
:::
