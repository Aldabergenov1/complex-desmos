title: Riemann surfaces
stage: Riemann surfaces
short: Stop cutting and start gluing
terms: genus; sheet

In lesson {{logarithm}} we treated the root roughly: we cut the plane and forbade crossing the cut. In his dissertation of 1851 Riemann proposed something else. Let the root take both values but live on two planes at once, and let the cut be crossed, only you find yourself on the other plane. Then the function is single-valued and analytic again, without any seams.

## Two sheets for the root

Over every point $z\ne0$ put two points: one with the value $\sqrt z$, the other with $-\sqrt z$. Go around zero. The angle of $z$ has grown by $2\pi$, the angle of the root only by $\pi$, and we have arrived at the value with the other sign, that is, on the second sheet. One more trip returns us to the first.

::: def Riemann surface
A surface that has all the values of a multivalued function over every point of the plane, with close values over close points connected. On this surface the function is single-valued.
:::

::: try Climb onto the surface
The height is the real part of the root, the color is its argument. The white line is the contour lifted onto the surface. After one trip it ends below its beginning: $1\to-1$. Set $n=2$, and the path closes. The surface can be rotated.
:::

The line where the sheets pass through each other in the picture is a cost of three-dimensional space. The points on it are different: they have the same real part, but their imaginary parts differ in sign.

## Branch points

::: def Branch point
A point such that a trip around it leads from sheet to sheet. If it takes $n$ trips to return to the original place, its order is $n-1$. For $\sqrt[n]z$ these are the points $0$ and $\infty$.
:::

Why $\infty$ as well? A large circle goes around infinity just as it goes around zero, only in the other direction. On the Riemann sphere everything else lies between $0$ and $\infty$, and a loop cannot be taken off one of them without touching the other.

::: try Two points, one contour
There are two branch points, $1$ and $-1$, and the two sheets are connected by a tube between them. Go around one point: the sign changes. Stretch the circle so that both are inside: two changes of sign cancel each other. $N$ is the number of turns made by the value of the function.
:::

::: guess What about infinity?
For $\sqrt z$ infinity was a branch point. And for $\sqrt{z^2-1}$?
---
No. A huge circle goes around both points $\pm1$, the sign changes twice and returns. For large $z$ the root behaves like $\pm z$, and these are two calm functions.
:::

## A spiral staircase

For the logarithm a trip adds $2\pi i$ to the value, and there is no return however long you walk. There are infinitely many sheets, and they form a spiral staircase.

::: try The logarithm
Now the height is the imaginary part, that is, the angle itself. Three turns out of infinitely many are shown. Set $n=-1$: a clockwise trip leads down. For $n=0$ there is no trip, only the sheets are visible.
:::

## What gluing gives

Add the point $\infty$ to every sheet, and the sheets become spheres. Cut them and glue crosswise.

- $\sqrt z$: two spheres with one cut each, from $0$ to $\infty$. A cut opens into a hole, and two spheres with a hole are glued along the edges into one sphere.
- $\sqrt{(z-a)(z-b)(z-c)(z-d)}$: two cuts on each sphere. The first pair of edges connects the spheres, the second one adds a handle. The result is a doughnut, that is, a torus.

::: def The Riemann–Hurwitz formula
The surface of the function $w^2=P(z)$, where $P$ has no multiple roots, is a sphere with $g$ handles. If there are $B$ branch points (counting $\infty$ when the degree of $P$ is odd), then
$$g=\frac B2-1.$$
The number $g$ is called the genus.
:::

::: more Where the formula comes from
Divide the sphere into triangles so that all branch points are vertices. For a sphere vertices minus edges plus faces is $2$. The two-sheeted surface has twice as many faces and edges, and twice as many vertices minus $B$: there is a single point over each branch point. So $V-E+F=2\cdot2-B$. For a sphere with $g$ handles this number is $2-2g$, hence $g=\frac B2-1$.
:::

::: example Example: how many handles
**Given.** $w=\sqrt{z^5-1}$.

**Step 1.** There are five roots, all simple.

**Step 2.** The degree is odd, so $\infty$ is a branch point too. In total $B=6$.

**Answer:** $\boxed{g=2}$: a sphere with two handles, a pretzel.
:::

A sphere would be boring: on it all such functions are expressed through rational ones, and the integral of $\sqrt{(z-a)(z-b)}$ is taken in logarithms and arcsines. On a torus the integrals are new. Lesson {{two-periods}} begins with them.

## Problems

::: input How many sheets does the function $z^{3/5}$ have?
wrong: The numerator determines how many sheets you jump in one trip.
wrong: The fraction is irreducible, there are as many sheets as the denominator says.
hint: After how many trips does the angle $\frac35\cdot2\pi k$ become a multiple of $2\pi$?

$\frac35k$ is an integer for the first time at $k=5$.
:::

::: input Start at $z=4$ with the value $\sqrt4=2$ and go around zero three times counterclockwise. What value do you get?
wrong: Even numbers of trips return you to the first sheet.
wrong: The value does not accumulate, only the sign changes.
hint: The angle of the root has grown by $3\pi$.

$2e^{3\pi i}=-2$.
:::

::: input Continue $\ln z$ from the point $1$, where it is zero, along the circle: two full clockwise trips. What is the value?
wrong: Clockwise the angle decreases.
wrong: There are two trips.
hint: Every trip changes the value by $2\pi i$.

$2\cdot(-2\pi i)$. The same number is given by $\displaystyle\oint\frac{dz}z$.
:::

::: input What is the genus of the surface of $w^2=(z^2-1)(z^2-4)(z^2-9)$?
wrong: Subtract one from half the number of branch points.
wrong: There are six branch points, and pairs of points give tubes.
hint: The degree is even, $\infty$ is not a branch point.

$B=6$, $\ g=3-1=2$.
:::

::: input How many different values can $\sqrt{1+\sqrt z}$ take for the same $z$ in general position?
wrong: The inner root is two-valued too.
wrong: Each of the two roots is chosen independently.
hint: Square twice: the equation for $w$ has degree four.

$(w^2-1)^2=z$ has four roots.
:::

::: quiz A contour goes around both branch points of $\sqrt{z^2-1}$ and also around the point $z=5$, where nothing special happens. What becomes of the value after the trip?
- [x] The original one returns :: Each of the points $\pm1$ changes the sign, together they give a plus. The point $5$ has no influence.
- [ ] The sign changes :: That would be so for a trip around only one of the points.
- [ ] It depends on the size of the contour :: What matters is only which branch points are inside.
:::

::: quiz In the picture of the surface of $\sqrt z$ the sheets intersect along a line. Walking on the surface, can you pass from sheet to sheet at this line?
- [ ] Yes, they are glued there :: The sheets are glued along the whole trip around zero, there is no special line on them.
- [x] No, the intersection comes from the drawing :: Only $\operatorname{Re}w$ serves as the height. The imaginary parts are different there, these are different points of the surface.
- [ ] Only at zero :: At zero the sheets do meet at one point, but the question is about the whole line.
:::

::: do Bring the sign back
Now the function changes sign after the trip: $N=\frac12$. Change the contour so that it returns to its own sheet with a full turn of the value.
:::
