title: Critical points
stage: Analyticity
short: Where angles multiply and where branches come from
book: 4.7, 5.11.2, 7.4.1
terms: saddle; Lambert function

Angles are preserved wherever $f'\ne0$. What happens where $f'=0$? There are few such points, but without them one cannot explain why a root has several branches or why the relief has mountain passes.

## What happens when $f'=0$

Expand $f$ near such a point $c$. Let the first nonzero term after the constant have degree $m$:

$$f(c+h)=f(c)+a\,h^m+\dots,\qquad a\ne0,\ m\ge2.$$

::: def Critical point
A point $c$ with $f'(c)=0$ is called critical, and its order is $m-1$. Near it $f$ behaves like $h^m$: angles with vertex $c$ are multiplied by $m$, and a small circle around $c$ winds onto its image $m$ times.
:::

When $f'\ne0$, a disk of radius $\varepsilon$ goes almost to a disk of radius $|f'|\varepsilon$. At a critical point it shrinks to $|a|\varepsilon^m$, which is far more. For $\varepsilon=0.01$ and $m=2$ about $0.0001$ is left. The disk seems to be crushed to a point, but under a stronger magnifying glass it is intact.

::: try The circle wound twice
Lead $p$ to the point $1$. The image of the circle first shrinks, then curls into a loop inside itself, and at the point $1$ it goes around the center twice. The right angle becomes a straight one.
:::

## Where branch points come from

Near an ordinary point $f$ is one-to-one: every point $w$ close to $f(c)$ is obtained once. Near a critical point of order $m-1$ every $w$ has exactly $m$ preimages, the $m$ roots of the equation $ah^m\approx w-f(c)$. Go around $f(c)$ once, and the preimage shifts by $\frac1m$ of a turn, that is, becomes its neighbor.

::: def Critical points and branches
If $c$ is a critical point of $f$, then $f(c)$ is a branch point of the inverse function.
:::

::: example Example: the branch points of the arccosine
**Given.** $f(z)=\cos z$.

**Step 1.** $f'=-\sin z=0$ at $z=\pi k$. The second derivative is not zero there, so $m=2$.

**Step 2.** The values are $\cos\pi k=\pm1$.

**Answer:** $\arccos w$ has two branch points, $\boxed{\pm1}$. These are the common foci of the ellipses and hyperbolas from lesson {{exp-cos}}: that is where the grid of curves broke.
:::

The comparison with a real function is incomplete. The graph of $x^3$ is horizontal at zero, but the function stays one-to-one. The complex $z^3$ has three preimages near zero, because there are three cube roots.

## A pass on the relief

Let $f(c)\ne0$. Divide by $f(c)$:

$$\left|\frac{f(c+h)}{f(c)}\right|\approx1+\operatorname{Re}(b\,h^m),\qquad b=\frac a{f(c)}.$$

As we go around $c$, the quantity $\operatorname{Re}(bh^m)$ changes sign $2m$ times. So $m$ directions lead up and $m$ lead down.

::: guess A peak or a pass
At the point $c$ of the relief $|f|$ the tangent plane is horizontal and $f(c)\ne0$. Can there be a peak or the bottom of a pit?
---
No, only a pass. For $m=2$ it is an ordinary saddle: two ways down and two ways up. For $m=3$ it is a "monkey saddle", with room for the tail as well. More on this in lesson {{maximum}}.
:::

::: try A pass between two pits
There are two pits at $\pm1$ and a pass at zero between them. Along the real axis zero is the highest point, along the imaginary axis the lowest. On the portrait the level lines cross there. Type `z^3 - 1` and count the ways down.
:::

## Where to look for critical points of a polynomial

Let $P(z)=(z-a_1)\cdots(z-a_n)$. Divide the derivative by the polynomial itself:

$$\frac{P'(z)}{P(z)}=\frac1{z-a_1}+\dots+\frac1{z-a_n}.$$

At a critical point that is not a root this sum is zero. Conjugate it: the number $\overline{1/(z-a)}$ is an arrow in the direction from $a$ to $z$ of length $\frac1{|z-a|}$. So every root repels the point $z$ with a force inverse to the distance, and at a critical point all the forces balance.

::: def The Gauss–Lucas theorem
The critical points of a polynomial lie inside the convex hull of its roots.
:::

If $z$ is outside the hull, all the forces point to one side of a separating line, and nothing can balance them.

For a cubic polynomial the answer is unexpected. There is only one ellipse inscribed in a triangle that touches the sides at their midpoints. The critical points of the polynomial with roots at the vertices are the **foci** of this ellipse (the Siebeck–Marden theorem).

::: try Foci and critical points
Drag the vertices. $p$ and $q$ are computed as the roots of $f'$, the ellipse is built with them as foci and passes through the midpoint of one side. It touches the other two by itself. When the triangle is almost equilateral, the foci come together.
:::

## Problems

::: input By what factor does the function $z-\sin z$ multiply angles at the point $0$?
wrong: That is the order of the critical point, $m-1$.
wrong: $f'(0)=1-\cos0=0$, angles are not preserved.
hint: Expand the sine: $\sin z=z-\frac{z^3}6+\dots$

$z-\sin z=\frac{z^3}6-\dots$, the first term is cubic, $m=3$.
:::

::: input The function $ze^z$ has one critical point. Find the corresponding branch point of the inverse function (it is called the Lambert function).
wrong: That is the critical point itself. You need the value of the function there.
wrong: The derivative $(1+z)e^z$ at zero equals $1$.
hint: $f'=(1+z)e^z$.

$f'(z)=0$ at $z=-1$, $f(-1)=-\dfrac1e\approx-0.368$.
:::

::: input The inverse of $z+\dfrac1z$ has two branch points. Enter the right one.
wrong: That is the critical point, but you need its value.
hint: $f'=1-\dfrac1{z^2}$.

The critical points are $\pm1$, the values are $\pm2$. The right branch point is $2$.
:::

::: input The vertices of a triangle are $0$, $3$ and $3i$. How far apart are the foci of the ellipse that touches the sides at their midpoints?
wrong: That is the distance from the center to a focus.
hint: $P=z(z-3)(z-3i)$. Solve $P'=0$ and find the modulus of the difference of the roots.

$P'=3\bigl(z^2-2(1+i)z+3i\bigr)$, the roots are $1+i\pm\sqrt{(1+i)^2-3i}=1+i\pm\sqrt{-i}$. The distance is $2|\sqrt{-i}|=2$.
:::

::: quiz All roots of a polynomial of degree ten lie on the segment $[0,1]$. Where are its critical points?
- [x] On the same segment :: The convex hull of the roots is no larger than this segment.
- [ ] Anywhere in the disk of radius $1$ :: The Gauss–Lucas theorem gives much more.
- [ ] Necessarily at the roots :: Only at multiple ones. Between two neighboring roots there is a critical point of its own.
:::

::: quiz The relief $|f|$ shows a smooth horizontal spot where $f$ is not zero. How many directions lead down from it?
- [ ] None: it is a bottom :: The bottom of a pit occurs only at a zero of the function.
- [ ] All of them: it is a peak :: The relief has no peaks.
- [x] At least two, and as many lead up :: $\operatorname{Re}(bh^m)$ is positive in $m$ sectors and negative in $m$ sectors, $m\ge2$.
:::

::: do Merge two critical points
Find $c$ such that $p$ and $q$ coincide and the polynomial has a single critical point of order $2$. Think what kind of triangle it must be and type $c$ as a formula.
:::
