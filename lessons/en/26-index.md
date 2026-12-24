title: The index and the hairy ball
stage: The integral
short: Why there is always a place on Earth without wind
book: 10.2, 10.3

At every moment there is a place on Earth with no horizontal wind. This is a theorem, and it is proved by counting turns. Lesson {{winding}} counted the turns of a line around a point, and here we count how many times the arrow of a field turns as we go around a contour. The lesson is optional.

## The index

::: def Index
Go around a contour once counterclockwise and watch the arrow of the field $V$. The number of its full turns (counterclockwise with a plus) is called the index of the contour. The index of a **singular point** (where the field is zero or infinite) is the index of a small contour around it.
:::

The contour can be deformed: until it touches a singular point, the index changes continuously, and it is an integer. So the index of a point does not depend on the choice of the contour. For an ordinary point it is zero: near it all the arrows point almost the same way.

| Point | Index |
|---|---|
| Source, sink, vortex | $1$ |
| Saddle | $-1$ |
| Dipole | $2$ |
| Quadrupole | $3$ |

If all the arrows are reversed, the index does not change. So it cannot tell a source from a sink.

## How it is related to zeros and poles

If we draw the value $f(z)$ itself at the point $z$, the index equals the number of turns of $f(\gamma)$ around zero. By the argument principle a zero of order $n$ has index $n$ and a pole of order $m$ has index $-m$.

The calculator draws the Pólya field, that is $\bar f$. Conjugation reverses the direction of rotation, so the signs are opposite.

::: def The index of a Pólya field
A pole of order $m$ has index $m$, a zero of order $n$ has index $-n$:
$$J=P-N=-\frac1{2\pi i}\oint_\gamma\frac{f'}f\,dz.$$
:::

::: try Count the turns by eye
Go along the circle and watch the arrows: they make two clockwise turns. This is a double saddle. Type `1/z^2` and `1/z`, first predict $J$, then check.
:::

::: guess A quick count
Watching the arrow takes time. Can a few points be enough?
---
Yes, this is Poincaré's trick. Choose any direction, for example up, and find all the places on the contour where the arrow points that way. Where it passes this direction counterclockwise as you go, write $+1$, where clockwise, $-1$. The sum is the index.
:::

## Indices add up

::: def The index theorem
The index of a contour equals the sum of the indices of the singular points inside it.
:::

Cut the region into pieces, each with at most one singular point, and add the turns over all the boundaries. Inner sides are traversed twice in opposite directions and cancel. The same trick proved Cauchy's theorem.

::: try A source in a stream
A uniform flow from left to right and a source at zero. At the point $-1$ the water stands still: the flow and the source balance there. Stretch the circle so that it covers both points. The index becomes zero, as for the uniform flow alone: from afar the source is almost invisible.
:::

## Fields on a sphere

A field on a sphere can be carried to the plane by stereographic projection. The point $\infty$ may turn out to be singular too. What is its index if the field makes $J$ turns on a huge circle?

Near $\infty$ use the coordinate $w=\frac1z$. If a point moves with velocity $V$, then $w$ changes with velocity $-\dfrac V{z^2}$. Go around $\infty$ counterclockwise in the coordinate $w$: in the coordinate $z$ it is a clockwise trip. The arrow $V$ makes $-J$ turns, and the factor $\frac1{z^2}$ adds $+2$.

::: def The sum of indices on a sphere
The index of infinity is $2-J$, and the sum of the indices of all the points of the plane is $J$. Together it is always
$$J+(2-J)=2.$$
:::

Check: a uniform flow has no singular points on the plane, $J=0$, and at $\infty$ there is a dipole with index $2$. For a pure source $J=1$, the water drains into $\infty$, and there is a sink with index $1$.

This gives the hairy ball theorem. **Every continuous tangent field on a sphere has at least one zero**, otherwise the sum of the indices would be zero. You cannot comb a hairy ball smoothly. And at every moment there is a point on Earth with no horizontal wind.

## The doughnut and the pretzel

For other surfaces the sum does not depend on the field either, only the number changes.

::: def The Poincaré–Hopf theorem
On a closed surface with $g$ holes the sum of the indices of every tangent field equals $2-2g$.
:::

Honey shows why the number is exactly this. Stand the surface upright and pour from above. There is a source at the top and a sink at the bottom, together $2$. At each hole the flow splits above it and joins below it: two saddles, together $-2$. The total is $2-2g$.

For a doughnut $g=1$, the sum is zero, and it can be combed: let the hair run around in circles.

## Problems

::: input What is the index of the Pólya field of $\dfrac{(z-1)^2}{(z+2)^3}$ on the circle $|z|=5$?
wrong: That is the index of the field of $f$ itself. The Pólya field has the opposite sign.
wrong: Zeros and poles enter with different signs.
hint: $J=P-N$.

$3-2=1$.
:::

::: input And on the circle $|z|=1.5$?
wrong: A double zero gives the Pólya field two clockwise turns.
wrong: The pole $-2$ is outside.
hint: Only the zero at $1$ is inside.

There is a double zero inside and no pole: $0-2=-2$.
:::

::: input The wind on a planet has $4$ centers of cyclones and anticyclones, and all the other singular points are simple saddles. How many saddles are there?
wrong: The sum of the indices must be $2$, not $0$.
wrong: Then the sum would be $4$.
hint: $4-s=2$.

Each vortex gives $+1$, a saddle $-1$. The sum is $4-s=2$.
:::

::: input What is the sum of the indices of a tangent field on a pretzel with three holes?
wrong: That is the sphere.
wrong: Each hole subtracts $2$.
hint: $2-2g$.

$2-6=-4$.
:::

::: input A field on a sphere has only a dipole and a source in the finite part of the plane. What is the index of the point $\infty$?
wrong: The sum of all the indices is $2$, and the dipole and the source already gave $3$.
wrong: That is the sum of the indices on the plane.
hint: $2-J$.

$J=2+1=3$, at infinity $2-3=-1$, a saddle.
:::

::: quiz The index of a contour is zero. What can be said about the singular points inside?
- [ ] There are none :: A source and a saddle together also give zero.
- [x] The sum of their indices is zero :: They may have cancelled.
- [ ] There are only saddles :: Then the index would be negative.
:::

::: quiz Why is a field without zeros possible on a doughnut but not on a sphere?
- [x] The sum of indices is $0$ on a doughnut and $2$ on a sphere :: A zero sum allows for no singular points.
- [ ] The doughnut is larger :: Size does not matter, surfaces can be stretched.
- [ ] A sphere has poles :: The north pole is not special, what matters is the shape of the whole surface.
:::

::: do Find a contour with a given index
Find the source and the two saddles in the picture and change the circle so that the index becomes $-1$. There are two different ways.
:::
