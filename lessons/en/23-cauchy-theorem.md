title: Cauchy's theorem
stage: The integral
short: A contour can move until it hits a singularity
book: 8.6, 8.10–8.12, 11.2.2
terms: simply connected

In lesson {{integral}} $\oint z^2\,dz$ was zero and $\oint\bar z\,dz$ was not. Cauchy's theorem explains what decides this: whether the function is analytic inside the contour.

::: def Cauchy's theorem
If $f$ is analytic on a closed contour $\gamma$ and everywhere inside it, then $\displaystyle\oint_\gamma f(z)\,dz=0$.
:::

## Proof

Let $f=u+iv$, $dz=dx+i\,dy$. Expand and apply Green's formula $\oint P\,dx+Q\,dy=\iint_D(Q_x-P_y)\,dS$ to the region $D$ inside the contour:

$$\oint_\gamma f\,dz=\oint(u\,dx-v\,dy)+i\oint(v\,dx+u\,dy)=\iint_D(-v_x-u_y)\,dS+i\iint_D(u_x-v_y)\,dS.$$

Both brackets vanish by the Cauchy–Riemann equations.

## The same in a picture

The proof with Green's formula is short, but it hides the reason. Here is the geometric explanation from Needham's book.

**Step 1. Many small ones instead of one large.** Cut the region inside $\gamma$ into tiny squares and go around each of them counterclockwise. Every inner side is traversed twice in opposite directions and cancels. What remains is the boundary, that is $\gamma$ itself. So $\oint_\gamma$ is the sum of the integrals over the little squares.

**Step 2. One little square.** The side is $\varepsilon$, the route is right, up, left, down. The steps are $\varepsilon,\ i\varepsilon,\ -\varepsilon,\ -i\varepsilon$. Let $A,B,C,D$ be the values of $f$ at the midpoints of the bottom, right, top and left sides. Then

$$\oint\approx\varepsilon\,(A-C)+i\varepsilon\,(B-D).$$

**Step 3. Where the square went.** $A-C$ and $B-D$ are the midlines of the image of the square: from the top side to the bottom one and from the left to the right. If $f$ is analytic, it acts as an amplitwist, and the image is a square again. The midlines are equal and perpendicular: $A-C$ is $B-D$ turned by $-90^\circ$, that is $A-C=-i(B-D)$. The sum is zero.

For $\bar z$ the image is a square too, but flipped over. The terms add up instead of cancelling, every little square gives $2i\varepsilon^2$, and the total is $2i\cdot S$.

::: more What Green's formula hides
Green's formula needs continuous partial derivatives, that is, a continuous $f'$. Goursat proved the theorem without this condition: he split a triangle into four parts, chose the worst one and repeated. On a tiny triangle $f$ is almost linear, and a linear function has an antiderivative, so its integral is zero.
:::

The words "everywhere inside" matter. On the unit circle $\frac1z$ is perfectly smooth, but there is one bad point inside, and the integral is $2\pi i$.

## Consequence 1: the path does not matter

Two paths with common end points form a closed contour: go along one, return along the other. If $f$ is analytic between them, the integrals are equal.

So in a simply connected region (one without holes) an analytic function always has an antiderivative $F(z)=\int_{a}^{z}f(\zeta)\,d\zeta$, and you can compute as in ordinary calculus: $\int_a^bf\,dz=F(b)-F(a)$.

::: try Two paths, one answer
$I=J=\frac{b^3-a^3}{3}$. Move the end points: both numbers change together. Then change the formula to `f(z) = conj(z)` and watch the equality break.
:::

## Consequence 2: the contour can be deformed

::: def Deformation principle
If one contour can be continuously turned into another without touching singular points of $f$, the integrals over them are equal.
:::

Think of the contour as a rubber band and of singular points as nails. You may change the shape, but you may not pull the band through a nail.

Here is why. Join the two contours by a narrow bridge. You get one closed contour that runs along the outer one, crosses the bridge, runs along the inner one backwards and returns. There are no singularities inside it, so the integral is zero, and the bridge was crossed both ways and cancelled.

::: guess Pulling it across the nail
$\oint\frac{dz}{z}$ over a contour around zero is $2\pi i$. Slowly pull the contour aside until zero is outside. How does the integral change: does it decrease smoothly or not?
---
It stays the same while zero is inside, then drops to zero in one jump. At the moment of contact it is undefined. The source of water is either inside or outside, never half.
:::

::: try The rubber band and the nail
Both lines go around zero once, and both answers are $2\pi i$. Drag the vertices of the polygon. As soon as zero is outside, $J$ becomes zero, and on the boundary itself the integral diverges.
:::

::: try Go around the nail on both sides
The end points are the same but the answers are $-\pi i$ and $\pi i$. The difference is a full trip around zero, $2\pi i$.
:::

## Several singular points

If there are several singular points inside $\gamma$, shrink the contour to small circles around each of them:

$$\oint_\gamma f\,dz=\sum_k\oint_{|z-a_k|=\varepsilon}f\,dz.$$

For fractions it helps to use partial fractions together with the fact that $\oint\frac{dz}{z-a}$ is $2\pi i$ if $a$ is inside and $0$ if it is outside.

::: example Example: a fraction with two poles
**Given.** Find $\displaystyle\oint_{|z|=2}\frac{dz}{z^2-1}$.

**Step 1.** Decompose: $\dfrac1{z^2-1}=\dfrac12\left(\dfrac1{z-1}-\dfrac1{z+1}\right)$.

**Step 2.** Both points $\pm1$ are inside. The first term gives $\frac12\cdot2\pi i$, the second $-\frac12\cdot2\pi i$.

**Answer:** $\boxed{0}$. The integral is zero even though there are singularities inside.
:::

## Tangled contours

A contour may cross itself. What does "inside" mean then? Lesson {{winding}} already gave the answer: inside are the points that the contour goes around a nonzero number of times.

::: def The general Cauchy theorem
If $f$ is analytic at all the points around which the contour makes a nonzero number of turns, then $\oint_\gamma f\,dz=0$. If there are singular points $a_k$ inside, then
$$\oint_\gamma f\,dz=\sum_k\nu(\gamma,a_k)\oint_{a_k}f\,dz,$$
where on the right are the integrals over small circles around each point.
:::

The rubber band explains it: a contour with zero turns around all the nails can be shrunk to a point without touching them. And the integral over a point is zero.

::: try Zero is surrounded, yet outside
The contour almost surrounded zero twice: counterclockwise on the outside, clockwise on the inside. The integral is zero. Find the narrow passage that leads from zero to the outside without crossing the line. Press "Trace" and follow the direction.
:::

::: try A loop within a loop
In the inner loop $I=2$, in the outer one $1$, outside $0$. Drag $p$ from region to region.
:::

The converse is true as well, it is Morera's theorem: if all closed integrals are zero, the function is analytic. Lesson {{antiderivative}} tells about it.

## Problems

::: input Compute $\displaystyle\int_0^{\pi i}e^z\,dz$.
wrong: $e^{\pi i}=-1$, while $e^0=1$.
wrong: The order is the value at the end minus the value at the start.
hint: The antiderivative is $e^z$ itself.

$e^{\pi i}-e^0=-1-1=-2$.
:::

::: input Compute $\displaystyle\oint_{|z-1|=1}\frac{dz}{z^2-1}$.
wrong: It would be zero if both points were inside. Here $-1$ is outside.
wrong: The coefficient of $\frac1{z-1}$ is $\frac12$.
hint: Use the decomposition from the example and check which point is inside.

Only $z=1$ is inside: $\frac12\cdot2\pi i=\pi i$.
:::

::: input Compute $\displaystyle\oint_{|z|=5}\frac{z^2+1}{z-2}\,dz$. Divide the polynomials with remainder.
wrong: The remainder of $z^2+1$ divided by $z-2$ is not one.
hint: $z^2+1=(z-2)(z+2)+5$.

$\dfrac{z^2+1}{z-2}=z+2+\dfrac5{z-2}$. The polynomial gives zero, the remainder gives $5\cdot2\pi i$.
:::

::: input Compute $\displaystyle\int\frac{dz}{z}$ from $1$ to $i$ along the arc of the unit circle that goes **clockwise** (the long way).
wrong: That is the short way, counterclockwise.
wrong: Going clockwise the angle decreases.
hint: On the circle the integral equals $i$ times the change of the angle.

The angle changes from $0$ to $-\frac{3\pi}2$. The difference from the short way is $2\pi i$.
:::

::: quiz What is $\displaystyle\oint_{|z|=1}\frac{e^z}{z-3}\,dz$?
- [x] $0$ :: The only singularity $z=3$ is outside, and inside the function is analytic.
- [ ] $2\pi i\,e^3$ :: That would be the answer if the contour went around $3$.
- [ ] It diverges :: The denominator does not vanish on the contour.
:::

::: quiz You know that $\oint_\gamma f\,dz=0$. Does it follow that there are no singularities inside $\gamma$?
- [ ] Yes, that is Cauchy's theorem :: The theorem goes the other way: no singularities, therefore zero.
- [x] No :: For example $\oint_{|z|=1}z^{-2}dz=0$, although there is a pole at zero.
- [ ] Yes, if the contour is a circle :: The shape does not help: $z^{-2}$ gives zero on a circle too.
:::

::: do Catch the right pole
Move the circle so that the integral becomes $-\pi i$. You do not need to change the direction.
:::

::: input A contour goes around the point $0$ twice counterclockwise and around the point $1$ once clockwise. What is $\displaystyle\oint\left(\frac3z+\frac5{z-1}\right)dz$?
wrong: The turns enter with their own signs and numbers.
wrong: The contour goes around the point $1$ clockwise.
hint: $2\pi i(2\cdot3-1\cdot5)$.

$2\pi i(6-5)=2\pi i$.
:::
