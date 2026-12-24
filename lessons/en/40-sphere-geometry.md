title: Geometry on the sphere
stage: Non-Euclidean geometry
short: A triangle with three right angles
book: 6.1, 6.2.1, 6.2.3
terms: stereographic projection

Leave the North Pole going south, walk to the equator, turn left at a right angle, walk a quarter of the equator and turn left again, to the north. You return to the pole at a right angle to your first path. The result is a triangle with three right angles. There is no mistake here: a sphere has its own geometry, and complex numbers describe it well.

## Lines on a sphere

A line is a shortest path. On a sphere shortest paths run along great circles, that is, sections by planes through the center. Any two great circles intersect, so there are no parallel lines here at all.

Move the sphere to the plane by stereographic projection (lesson {{mobius}}). The equator stays the unit circle, and the point diametrically opposite to $z$ appears at $-\frac1{\bar z}$.

::: def A great circle on the map
Great circles are drawn as circles and lines that contain, together with every point $z$, the point $-\dfrac1{\bar z}$. Such a circle meets the equator at two opposite points.
:::

Exactly one great circle passes through two points $a$ and $b$ that are not opposite to each other: it is determined by $a$, $b$ and $-\frac1{\bar a}$.

::: try A plane flies along an arc
$\gamma$ is the great circle through $a$ and $b$, and the point $p$ is opposite to $a$. Drag the points and watch the sphere. On the map the arc is curved, but on the sphere it is the shortest path. That is why long-distance flights look bent on maps.
:::

## The angles of a triangle

::: def Angular excess
On a sphere of radius $1$ the area of a triangle with angles $\alpha$, $\beta$, $\gamma$ is
$$S=\alpha+\beta+\gamma-\pi.$$
On a sphere of radius $R$ this must be multiplied by $R^2$.
:::

The sum of the angles is always greater than $180^\circ$, and it tells you the area. Thomas Harriot proved this in 1603. The argument fits in a few lines.

::: more Harriot's proof
Extend the sides of the triangle $T$. The sides of the angle $\alpha$ cut a wedge out of the sphere, its share of the whole surface is $\frac{\alpha}{2\pi}$, and its area is $2\alpha$. It consists of $T$ and a neighboring triangle $T_\alpha$. The same holds for $\beta$ and $\gamma$:
$$3S+S_\alpha+S_\beta+S_\gamma=2(\alpha+\beta+\gamma).$$
Three great circles divide the sphere into eight triangles, and opposite ones are equal. So $S+S_\alpha+S_\beta+S_\gamma$ is half of the sphere, $2\pi$. Subtract: $2S=2(\alpha+\beta+\gamma)-2\pi$.
:::

::: example Example: how many triangles make a sphere
**Given.** A sphere is tiled by equal regular triangles, five at each vertex. How many are there?

**Step 1.** Each angle is $\dfrac{2\pi}5$.

**Step 2.** The area is $3\cdot\dfrac{2\pi}5-\pi=\dfrac\pi5$.

**Step 3.** Divide the area of the sphere $4\pi$ by $\dfrac\pi5$.

**Answer:** $\boxed{20}$. This is an icosahedron inflated to a sphere.
:::

::: try An eighth of the sphere
The triangle from the beginning of the lesson. On the map its angles are right too, because the projection preserves angles: the sides $[0,1]$ and $[0,i]$ meet the circle at $90^\circ$.
:::

::: guess Small triangles
Why does the sum of angles seem to be $180^\circ$ in everyday life?
---
The excess is $\frac S{R^2}$. For a triangle of area $1$ km² on the Earth it is about $2.5\cdot10^{-8}$ radians. The smaller the piece of the sphere, the closer it is to a flat one.
:::

## Distance

The map distorts sizes: near the edge of the sheet everything is inflated. The rule that converts a small segment of the map $|dz|$ to its true length is called a metric.

::: def The metric of the sphere
$$ds=\frac{2\,|dz|}{1+|z|^2},\qquad d(a,b)=2\arctan\left|\frac{a-b}{1+\bar ab}\right|.$$
:::

The factor depends only on the point and not on the direction, because the projection is conformal. The formula for $d$ is obtained like this: from $0$ to $r$ along a radius you collect $\int_0^r\frac{2\,dx}{1+x^2}=2\arctan r$, and any point can be rotated to $0$. Lesson {{rotations}} explains how to write a rotation.

::: try Equal disks
The small disk at the center and the disk near $a$ have the same size on the sphere. Move $a$ away from zero: on the map the disk grows, on the sphere it does not. For the same reason Greenland looks larger on world maps than it is.
:::

A map of the sphere with no distortion at all cannot be drawn. On such a map lines would be straight and the angles of a triangle would add up to $180^\circ$, while on the sphere the sum is always greater.

## Curvature

Harriot's formula suggests a general definition. Take a small triangle made of shortest lines on any surface and divide its angular excess by its area.

::: def Gaussian curvature
$$K=\lim\frac{\alpha+\beta+\gamma-\pi}S.$$
A sphere of radius $R$ has curvature $\frac1{R^2}$, a plane has $0$. Near a saddle point the sum of the angles is less than $\pi$, and $K<0$.
:::

To measure $K$ you do not have to leave the surface, a ruler and a protractor are enough. A sheet of paper rolled into a tube keeps $K=0$. Lesson {{hyperbolic-plane}} is about surfaces of constant negative curvature.

## Problems

::: input On a sphere of radius $1$ a triangle has angles $\frac\pi2$, $\frac\pi3$, $\frac\pi4$. Find its area.
wrong: That is the sum of the angles. Subtract $\pi$.
wrong: Check the sum: $\frac12+\frac13+\frac14=\frac{13}{12}$.
hint: $S=\alpha+\beta+\gamma-\pi$.

$\dfrac{13\pi}{12}-\pi=\dfrac\pi{12}$, which is $\frac1{48}$ of the sphere.
:::

::: input Which point of the map is diametrically opposite to the point $2i$?
wrong: That is $\frac1{\bar z}$, the reflection in the equator.
wrong: The opposite point lies in the other hemisphere: inside the unit disk.
hint: $-\dfrac1{\bar z}$.

$-\dfrac1{-2i}=\dfrac1{2i}=-\dfrac i2$.
:::

::: input Find the spherical distance between the points $1$ and $i$ on the unit sphere.
wrong: That is the distance on the map.
wrong: Do not forget the two in front of the arctangent.
hint: Both points lie on the equator.

$\left|\dfrac{1-i}{1+i}\right|=1$, $\ 2\arctan1=\dfrac\pi2$.
:::

::: input The circle on the map is $|z|=\frac1{\sqrt3}$. What is its true length on the unit sphere?
wrong: That is the length on the map. Multiply it by the factor of the metric.
wrong: That is the length of the equator.
hint: The factor is $\dfrac2{1+\frac13}=\dfrac32$.

$\dfrac32\cdot\dfrac{2\pi}{\sqrt3}=\sqrt3\,\pi$. The radius of the circle on the sphere is $\frac\pi3$, and $2\pi\sin\frac\pi3$ gives the same number.
:::

::: input A sphere is tiled by equal regular triangles, four at each vertex. How many are there?
wrong: That is for five at a vertex.
wrong: The area of each is $\frac{3\pi}2-\pi=\frac\pi2$.
hint: The angle is $\dfrac\pi2$.

$4\pi:\dfrac\pi2=8$, which is an octahedron.
:::

::: quiz On a sphere, how many lines through a point outside a given line do not meet it?
- [x] None :: Two great circles always meet at two opposite points.
- [ ] One :: That is so on the ordinary plane.
- [ ] A parallel on a globe :: Parallels other than the equator are not great circles. The shortest path between two of their points goes differently.
:::

::: quiz Two triangles on a sphere have the same angles. What can be said about them?
- [ ] They are similar but may differ in size :: The angles determine the area.
- [x] They are congruent :: The areas are equal, and there are no similar figures of different size on a sphere.
- [ ] Nothing :: The angles determine the triangle completely.
:::

::: do Move $60^\circ$ away
Move $b$ so that its spherical distance to $a$ becomes $\frac\pi3$. It is easiest to search on the equator.
:::
