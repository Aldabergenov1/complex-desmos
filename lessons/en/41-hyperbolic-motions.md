title: The Poincaré disk and its motions
stage: Non-Euclidean geometry
short: An infinite plane inside a disk
book: 6.3.7–6.3.12

In Escher's "Circle Limit" prints identical fish fill a disk and get smaller and smaller toward the edge. For the inhabitants of the disk they all have the same size, and the edge is infinitely far away. This is the hyperbolic plane on another map, and Möbius transformations move figures around on it.

## Another map

The transformation $w=\dfrac{z-i}{z+i}$ sends the half-plane to the unit disk (lesson {{riemann-map}}). Carry the distances over together with the points.

::: def The Poincaré disk
$$ds=\frac{2\,|dz|}{1-|z|^2},\qquad d(a,b)=\ln\frac{1+m}{1-m},\quad m=\left|\frac{a-b}{1-\bar ab}\right|.$$
Lines are arcs of circles perpendicular to the unit circle, and diameters.
:::

It differs from the metric of the sphere by a single sign. We have already seen the quantity $m$: it was preserved by all maps of the disk onto itself in lesson {{maximum}}. The Schwarz–Pick lemma now reads: an analytic map of the disk into itself does not increase any hyperbolic distance.

::: example Example: the midpoint of a segment
**Given.** Find the hyperbolic midpoint of the segment between $0$ and $\frac45$.

**Step 1.** $d\left(0,\frac45\right)=\ln\dfrac{1+4/5}{1-4/5}=\ln9$.

**Step 2.** For the midpoint $x$ we need $\ln\dfrac{1+x}{1-x}=\dfrac12\ln9=\ln3$.

**Answer:** $\boxed{x=\frac12}$, not $\frac25$. The problem of two thermometers from lesson {{riemann-map}} works the same way: its answer $0.572$ is the midpoint of the segment between $0.2$ and $0.8$.
:::

::: try Move a figure
$M$ carries the center of the disk to the point $a$ together with a circle and two perpendicular lines. Move $a$ toward the edge: the circle shrinks on the map, the lines bend. The angle between them stays right.
:::

## Three kinds of motions

Any motion that preserves orientation is a composition of two reflections in lines. For Euclid two lines either intersect, giving a rotation, or are parallel, giving a translation. Here there are three cases.

| Lines | Motion | Fixed points | Type (lesson {{mobius-types}}) |
|---|---|---|---|
| Intersect | rotation | one inside the disk | elliptic |
| Converge at the horizon | limit rotation | one on the boundary | parabolic |
| Do not meet | translation | two on the boundary | hyperbolic |

In the disk all motions are written as $e^{i\varphi}\dfrac{z-a}{\bar az-1}$. For $\varphi=0$ this is a rotation by $180^\circ$ about the midpoint of the segment $[0,a]$: it swaps $0$ and $a$. As $\varphi$ grows, the rotation turns into a translation, and the border is at

$$\cos\frac\varphi2=|a|.$$

::: try From a rotation to a translation
The seven points are the path of a single point under $F$. For small $s$ it goes around a circle. Pass through $s=2\arccos0.6\approx1.85$: the points run away to the boundary, to a fixed point of the translation.
:::

::: guess Curves with no counterpart
Under a limit rotation a point moves along a circle that touches the boundary of the disk from inside. What is this curve for an inhabitant of the disk?
---
It is a horocycle: a circle with its center at infinity. For Euclid such a circle would straighten into a line, but here it remains a curve.
:::

## Lengths and tilings

A circle of radius $\rho$ centered at zero has radius $r=\tanh\frac\rho2$ on the map. Its length in the metric of the disk is

$$\frac{2\cdot2\pi r}{1-r^2}=2\pi\sinh\rho.$$

On the sphere it was the ordinary sine, for Euclid $2\pi\rho$. The hyperbolic sine grows exponentially, and there is a lot of room around any point. That is why tilings are possible here that Euclid does not have.

::: def Which tilings exist
Regular $p$-gons, $q$ at each vertex, tile

- the sphere if $\frac1p+\frac1q>\frac12$;
- the Euclidean plane if $\frac1p+\frac1q=\frac12$;
- the hyperbolic plane if $\frac1p+\frac1q<\frac12$.
:::

The angle of such a polygon is $\frac{2\pi}q$, and the condition compares it with the angle of an ordinary regular $p$-gon. On the sphere there are five cases, the regular polyhedra. Euclid has three. The hyperbolic plane has infinitely many.

::: try A square with acute angles
Four arcs inside the disk bound a regular quadrilateral with vertices at distance $R$ from the center. $A$ is its angle. It is almost right for a small one and tends to zero for a large one. Five squares fit at a vertex when $A=\frac{2\pi}5\approx1.257$.
:::

::: more All three geometries inside one
Take the half-space above the complex plane with the metric $ds=\frac{|dX|}{Z}$, where $Z$ is the height. This is three-dimensional hyperbolic space, and the plane $\mathbb C$ itself is its horizon. Every motion of this space extends to the horizon as a Möbius transformation, and any one can occur: the coefficients $a,b,c,d$ may be arbitrary complex numbers. Poincaré noticed this in 1883.

Inside there are hyperbolic planes (hemispheres), spheres, and surfaces with ordinary Euclidean geometry (the horizontal planes $Z=\text{const}$). The motions of all three geometries are parts of one group.
:::

## Comparison

| | Sphere | Euclidean plane | Hyperbolic plane |
|---|---|---|---|
| Curvature | $1$ | $0$ | $-1$ |
| Parallels through a point | none | one | infinitely many |
| Angle sum of a triangle | $\pi+S$ | $\pi$ | $\pi-S$ |
| Metric | $\dfrac{2\lvert dz\rvert}{1+\lvert z\rvert^2}$ | $\lvert dz\rvert$ | $\dfrac{2\lvert dz\rvert}{1-\lvert z\rvert^2}$ |
| Length of a circle of radius $\rho$ | $2\pi\sin\rho$ | $2\pi\rho$ | $2\pi\sinh\rho$ |
| Motions | $\dfrac{Az+B}{-\bar Bz+\bar A}$ | $e^{i\varphi}z+b$ | $\dfrac{Az+B}{\bar Bz+\bar A}$ |

## Problems

::: input Find the hyperbolic distance from the center of the disk to the point $\frac12$.
wrong: That is the distance on the map.
wrong: The metric has a two in it: $\frac{2|dz|}{1-|z|^2}$.
hint: $\ln\dfrac{1+r}{1-r}$.

$\ln\dfrac{3/2}{1/2}=\ln3$.
:::

::: input A circle on the hyperbolic plane has radius $\rho=\ln2$. Find its length.
wrong: That is so for Euclid. Here it is $2\pi\sinh\rho$.
wrong: That is $2\pi\cosh\rho$.
hint: $\sinh\ln2=\dfrac{2-\frac12}2$.

$2\pi\cdot\dfrac34=\dfrac{3\pi}2\approx4.71$, for Euclid it would be $4.36$.
:::

::: input All angles of a regular quadrilateral are $\frac\pi3$. Find its area.
wrong: That is the sum of the angles. Subtract it from $2\pi$.
wrong: A quadrilateral consists of two triangles, so subtract from $2\pi$.
hint: Divide it by a diagonal.

$2\pi-4\cdot\dfrac\pi3=\dfrac{2\pi}3$. Six such squares meet at a vertex.
:::

::: input Consider the motion $e^{i\varphi}\dfrac{z-a}{\bar az-1}$ with $|a|=\frac12$. For which $\varphi$ from $0$ to $\pi$ does the rotation give way to a translation?
wrong: That is $\frac\varphi2$.
wrong: Check $\cos\frac\varphi2=\frac12$.
hint: $\cos\dfrac\varphi2=|a|$.

For $\varphi=\frac{2\pi}3$ the motion is a limit rotation.
:::

::: input On the half-plane the map $z\mapsto4z$ is a translation along the imaginary axis. By what distance?
wrong: The distance between $iy$ and $4iy$ is the logarithm of the ratio.
wrong: The point $i$ goes to $4i$, but the distance must be measured in the metric $\frac{|dz|}y$.
hint: $\displaystyle\int_1^4\frac{dy}y$.

$\ln4\approx1.386$. Points away from the imaginary axis move farther.
:::

::: quiz We want regular pentagons to meet four at a vertex. Where is this possible?
- [ ] On the sphere :: $\frac15+\frac14=0.45$, and the sphere needs more than $\frac12$. There pentagons meet three at a vertex: a dodecahedron.
- [ ] On the ordinary plane :: The angle of a pentagon is $108^\circ$, four of them make $432^\circ$.
- [x] On the hyperbolic plane :: The angle must be reduced to $90^\circ$, and here it is possible: just take a larger pentagon.
:::

::: quiz An inhabitant of the Poincaré disk stands at the point $0.9$. Can they find out that they are not at the center?
- [ ] Yes, the edge is closer on one side :: The edge is infinitely far in every direction.
- [ ] Yes, things around are smaller :: They are smaller only on our map. The ruler has shrunk together with them.
- [x] No :: A motion takes their point to the center and preserves all distances. All points are equal.
:::

::: do Six squares at a vertex
For six squares to meet at a vertex, the angle must be $60^\circ$. Choose the size $R$.
:::

## What next

This completes the chapters of Needham's book. From here you can go in several directions. Riemann surfaces and elliptic functions continue the story of branching (lesson {{logarithm}}) and tilings. The Laplace transform and the Nyquist criterion apply residues and the argument principle in control theory. The zeta function begins where lesson {{continuation}} ended.
