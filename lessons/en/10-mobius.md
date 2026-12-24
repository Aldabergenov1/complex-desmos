title: The Riemann sphere and Möbius transformations
stage: The plane and functions
short: Infinity becomes an ordinary point
book: 3.1, 3.4–3.6
terms: Riemann sphere

The function $\frac1z$ sends zero to infinity and infinity to zero. That sounds like cheating: the plane has no such point. Let us do it honestly: add one point $\infty$ and roll the plane up into a sphere. On the sphere lines and circles turn out to be the same thing.

## The plane rolled into a sphere

Place the unit sphere so that the plane $\mathbb C$ cuts it along the equator. From the north pole $N$ shoot a ray to a point $z$ of the plane. It meets the sphere at one more point, and that is the point we assign to $z$.

- $0$ goes to the south pole;
- points of the unit circle stay where they are, they form the equator;
- the inside of the disk fills the southern hemisphere, the outside the northern one;
- the farther $z$ is from zero, the closer the point is to $N$. So $N$ is $\infty$, and there is only one, whichever way you leave.

::: def Lines are circles through infinity
Stereographic projection sends a line to a circle on the sphere through $\infty$, and a circle to a circle that misses $\infty$. Angles between lines are preserved.
:::

For a line this is immediate. The rays from $N$ to its points sweep out a plane, and a plane cuts the sphere along a circle. The point $N$ itself lies on it.

::: guess A line on the sphere
The line $\operatorname{Re}z=1$ is infinite in both directions. What happens on the sphere to its "upper" end and its "lower" end: do they part or do they meet?
---
They meet at the single point $\infty$. The line closes up into a circle. Check it on the next scene.
:::

::: try Look at a line and a circle
You can rotate the sphere with the mouse. $\sigma$ is the equator, $\gamma$ passes through the top point. Move $a$: all these lines touch each other at $\infty$, because they are parallel.
:::

Let us check that angles are preserved. Two lines meet at the point $z$ and once more at $\infty$. Their images are two circles, and the angles at both intersection points are equal by symmetry. At $N$ the tangents to these circles are parallel to the original lines. So the angle is the same as in the plane.

::: more Projection formulas
Let a point of the sphere have coordinates $(X,Y,Z)$. Then

$$z=\frac{X+iY}{1-Z},\qquad X+iY=\frac{2z}{1+|z|^2},\quad Z=\frac{|z|^2-1}{|z|^2+1}.$$

The diametrically opposite point has coordinates $(-X,-Y,-Z)$ and corresponds to the number $\frac{-X-iY}{1+Z}=-\frac1{\bar z}$.
:::

## What a function does at infinity

To study $f$ near $\infty$, substitute $z=\frac1\zeta$ and look at $\zeta\to0$.

::: example Example: a polynomial at infinity
**Given.** What does $f(z)=z^3-z$ have at infinity?

**Step 1.** $f\left(\frac1\zeta\right)=\frac1{\zeta^3}-\frac1\zeta=\frac{1-\zeta^2}{\zeta^3}$.

**Step 2.** At $\zeta=0$ there is a pole of order three.

**Answer:** $\boxed{\text{a pole of order }3}$. A polynomial of degree $n$ has a pole of order $n$ at infinity.
:::

Now the books balance: a polynomial has $n$ zeros and $n$ poles, only all the poles sit at one point. Every rational function is like that: on the sphere the number of zeros equals the number of poles, counted with order.

::: try A portrait on the sphere
On the plane you see two zeros and one pole. Turn the top of the sphere toward you: the second pole sits at $\infty$. Change the formula to `f(z) = z^3` and find the pole of order three there.
:::

## What $\frac1z$ is on the sphere

Recall inversion from lesson {{inversion}}.

::: def Inversion in the unit circle
The point $z^*$ lies on the same ray from zero as $z$, and $|z|\cdot|z^*|=1$. As a formula: $z^*=\dfrac1{\bar z}$.
:::

Points of the circle stay put, and the inside swaps with the outside. It is a reflection in a round mirror: close to the circle it is almost the same as an ordinary one. On the sphere this is literal: inversion is the reflection in the equatorial plane.

And $\frac1z$ is inversion followed by one more reflection, conjugation. Each of the two reflections sends circles to circles and reverses the direction of angles. Together they restore the direction, which is why $\frac1z$ is conformal.

On the sphere these are reflections in two perpendicular planes: the equatorial one and the vertical one through the real axis. Two such reflections make a rotation. So **$\frac1z$ is a rotation of the sphere by $180^\circ$ about the real axis**. The south pole $0$ and the north pole $\infty$ swap, and the points $1$ and $-1$ stay put.

::: try Reflection in a circle
$\sigma$ goes to itself. Move $\gamma$: its image is a circle too. When $\gamma$ passes through zero, the image straightens out. At the start $\gamma$ crosses $\sigma$ at right angles, and that is why it goes to itself. Put it back there and check.
:::

## Möbius transformations

::: def Möbius transformation
$$M(z)=\frac{az+b}{cz+d},\qquad ad-bc\ne0.$$
They are also called linear fractional transformations. For $c\neq0$ we set $M\left(-\frac dc\right)=\infty$ and $M(\infty)=\frac ac$. This is a one-to-one map of the sphere onto itself.
:::

Divide with remainder:

$$M(z)=\frac ac-\frac{ad-bc}{c^2}\cdot\frac1{z+\frac dc}.$$

This is a chain: a shift, $\frac1z$, a rotation with stretching, a shift. Every link sends lines and circles to lines and circles and preserves angles. So does the whole of $M$.

::: more Why it looks like matrices
Assign to $M$ the matrix $\begin{pmatrix}a&b\\c&d\end{pmatrix}$. Substitute and check: the composition $M_1(M_2(z))$ corresponds to the product of the matrices. The inverse map corresponds to the inverse matrix, $M^{-1}(z)=\frac{dz-b}{-cz+a}$. Multiplying all four numbers by the same factor does not change the map.

The reason is that a point of the sphere can be written as a ratio $z=\frac{u}{v}$, and then $M$ acts on the column $(u,v)$ as an ordinary linear change of variables.
:::

## Three points are enough

The formula has four numbers, but a common factor cancels, so three remain. That is why the images of three points determine $M$.

::: def The map through three points
The map that sends $p\to0$, $q\to1$, $r\to\infty$:
$$M(z)=\frac{(z-p)(q-r)}{(z-r)(q-p)}.$$
:::

The numerator vanishes at $p$, the denominator at $r$, and the factor is chosen to give one at $q$.

::: example Example: a half-plane to a disk
**Given.** Map the upper half-plane onto the unit disk so that $i\to0$.

**Step 1.** Take a fraction with a zero at $i$ and a pole at the symmetric point $-i$: $M(z)=\dfrac{z-i}{z+i}$.

**Step 2.** On the real axis the distances to $i$ and $-i$ are equal, so $|M|=1$. The axis goes to the circle.

**Step 3.** The point $i$ went to $0$, which is inside. So the whole half-plane went inside.

**Answer:** $\boxed{\dfrac{z-i}{z+i}}$
:::

::: try A half-plane rolls up into a disk
$\gamma$ is the boundary, and its image is the unit circle. Raise $h$: the lines $\operatorname{Im}z=h$ become circles that touch the boundary at one point. Which point of the plane does it correspond to?
:::

::: more The disk to itself, and relativity
All Möbius transformations of the disk onto itself have the form $e^{i\varphi}\dfrac{z-a}{1-\bar az}$ with $|a|<1$. There are exactly as many of them as motions of the hyperbolic plane: inside the disk they are its motions.

The same maps occur in the theory of relativity. An observer sees the stars on the celestial sphere. If the observer flies fast, the stars shift, and the shift is described by a Möbius transformation of that sphere.
:::

## Problems

::: input Find the Möbius transformation with $0\to1$, $1\to0$, $\infty\to-1$.
wrong: Check zero: you get $-1$.
wrong: The zero is right, but at infinity you get one.
hint: There is a zero at $1$, so the numerator is $a(z-1)$. At infinity the ratio of the leading coefficients is $-1$.

$M=\dfrac{a(z-1)}{z+d}$. From $M(\infty)=a=-1$ and $M(0)=\frac{-a}{d}=\frac1d=1$ we get $\dfrac{1-z}{1+z}$.
:::

::: input Where does inversion in the unit circle send the point $3+4i$?
wrong: That is $\frac1z$. Inversion keeps the point on the same ray.
wrong: The modulus of the original point is $5$, so the image must have $\frac15$.
hint: $z^*=\dfrac1{\bar z}=\dfrac z{|z|^2}$.

$\dfrac{3+4i}{25}=0.12+0.16i$, with modulus $\frac15$.
:::

::: input What is the order of the pole of $\dfrac{z^5+1}{z^2-1}$ at infinity?
wrong: The denominator grows too and eats part of the power.
hint: For large $z$ the fraction behaves like $z^5/z^2$.

$\dfrac{z^5}{z^2}=z^3$. Check with the balance: $5$ zeros and $1+1+3=5$ poles. (At $-1$ the numerator vanishes too, so one zero cancels one pole and the balance stays.)
:::

::: input Find the fixed point of $\dfrac{z-1}{z+1}$ that lies in the upper half-plane.
wrong: It is fixed as well, but it lies below.
hint: Solve $z(z+1)=z-1$.

$z^2+z=z-1$, so $z^2=-1$.
:::

::: input Let $M(z)=\dfrac{z}{z+1}$. Find $M(M(z))$.
wrong: That is the square. You need to substitute $M$ into itself.
hint: Substitute, or square the matrix $\begin{pmatrix}1&0\\1&1\end{pmatrix}$.

$\begin{pmatrix}1&0\\1&1\end{pmatrix}^2=\begin{pmatrix}1&0\\2&1\end{pmatrix}$.
:::

::: quiz Where does $\dfrac1{z-i}$ send the real axis?
- [ ] To a line :: That would happen if the axis passed through the pole $i$.
- [x] To a circle :: The pole $i$ is not on the axis, so the image misses $\infty$. The point $\infty$ of the axis went to $0$, so the circle passes through zero.
- [ ] To a semicircle :: The axis together with $\infty$ is a full circle on the sphere, and so is its image.
:::

::: do Send the point $2i$ to the center of the disk
In the line for $f$ type a Möbius transformation of the upper half-plane onto the unit disk with $p\to0$.
:::

::: input Which number lies on the Riemann sphere diametrically opposite to $1+i$?
wrong: That is the opposite point in the plane. On the sphere you must change the hemisphere too.
wrong: That is the inversion: the other hemisphere but the same side.
hint: $-\dfrac1{\bar z}$.

$-\dfrac1{1-i}=-\dfrac{1+i}2$.
:::

::: input At what height $Z$ above the equator does the point $z=2$ lie on the sphere?
wrong: That is the coordinate $X$.
wrong: $|z|>1$, so the point is in the northern hemisphere.
hint: $Z=\dfrac{|z|^2-1}{|z|^2+1}$.

$\dfrac{4-1}{4+1}=\dfrac35$. Together with $X=\frac45$ it gives a point of the unit sphere: $\frac{16}{25}+\frac9{25}=1$.
:::
