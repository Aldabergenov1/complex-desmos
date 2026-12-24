title: Analytic continuation
stage: Analyticity
short: A tiny piece of a function knows all of it
book: 5.2, 5.11
terms: Schwarz function

A smooth real function can be continued beyond the end of a segment in any way you like. An analytic one only in a single way. Once you know it on a tiny arc, it is already determined everywhere you can get to.

## Two formulas for one function

Take two series:

$$G(z)=1+z+z^2+\dots,$$

$$H(z)=\frac12\left[1+\frac{z+1}2+\left(\frac{z+1}2\right)^2+\dots\right].$$

The first converges for $|z|<1$, the second for $|z+1|<2$. Both add up to $\dfrac1{1-z}$. The function is one, and the formulas see it through windows of different size.

::: try Two windows
Switch between the portraits of $f$, $G$ and $H$ with the colored circles. The partial sum $G$ looks like $f$ in the small disk, $H$ in the large one. Both circles run into the pole at $1$.
:::

::: def Analytic continuation
A function $H$ on a larger region that agrees with $G$ on a smaller one is called its analytic continuation.
:::

## Why there is only one continuation

::: def The uniqueness theorem
If two functions analytic in a region agree on an arbitrarily small piece of a curve, they agree in the whole region. The region must be connected, that is, consist of one piece.
:::

Consider the difference $d(z)$. It is zero on the piece. Take a point $a$ on it and expand $d$ near this point. If at least one coefficient is not zero, then

$$d(a+h)=c\,h^m(1+\dots),\qquad c\ne0,$$

and there are no other zeros near $a$: the bracket is close to one. But on the piece the zeros are packed solid. So all the coefficients are zero, and $d=0$ in a whole disk around $a$. Take a new point near the edge of this disk, repeat, and the zero spreads over the entire region.

A weaker condition is enough too: an infinite sequence of points that converges inside the region.

::: guess Identities for free
For real $x$ we have $\sin^2x+\cos^2x=1$. Do we need to check it separately for complex numbers?
---
No. Both sides are analytic and agree on the real line, so they agree everywhere. In the same way the addition formulas, $e^{a+b}=e^ae^b$ and all other identities between analytic functions carry over.
:::

So the complex exponential leaves no choice. The limit of $\left(1+\frac zn\right)^n$, the series $\sum\frac{z^n}{n!}$ and the formula $e^x(\cos y+i\sin y)$ give analytic functions, and on the real line all of them equal $e^x$. So they are one function.

## What $1+2+4+8+\dots=-1$ means

The series $1+z+z^2+\dots$ diverges at $z=2$. But the function it defined inside the unit disk has a value at the point $2$: $\dfrac1{1-2}=-1$. The formula "$1+2+4+\dots=-1$" speaks about the continuation and claims nothing about the sum of the terms. The formula $1+2+3+\dots=-\frac1{12}$ is understood in the same sense: it is a value of the continued zeta function.

## Continuation along a path

You can continue with a chain of disks: expand the function in a series, take a new center near the edge, expand again. Every step is unique. But the result may depend on the road. Carry the logarithm from $1$ to $-1$ over the top and around the bottom: you get $\pi i$ and $-\pi i$. This is how the branches from lesson {{logarithm}} arise.

If one road can be pulled into the other without touching singular points, the result is the same.

Sometimes there is nowhere to go. For the series $z+z^2+z^4+z^8+\dots$ the singular points fill the unit circle densely, and the function cannot be continued beyond it at all.

## Continuation by reflection

Let $f$ be real on the real axis. Build $f^*(z)=\overline{f(\bar z)}$. Two reflections reverse the direction of angles twice, so $f^*$ is analytic. On the axis it agrees with $f$, hence it agrees everywhere.

::: def The symmetry principle
If an analytic $f$ is real on a segment of the real axis, then $f(\bar z)=\overline{f(z)}$.
:::

Hence a school fact: the non-real roots of a polynomial with real coefficients come in pairs. And a practical use: a function given only above the axis can be completed below it.

A circle works instead of a line. If $f$ is real on the unit circle, then points symmetric with respect to it (lesson {{inversion}}) have conjugate values: $f\!\left(\frac1{\bar z}\right)=\overline{f(z)}$.

## Reflection in any curve

The reflection $z\to\bar z$ is not analytic. But for a smooth curve $K$ there is often an analytic function $S$ that imitates conjugation **on the curve itself**: $S(z)=\bar z$ for $z\in K$. It is called the Schwarz function. Then $z\to\overline{S(z)}$ is a reflection in $K$: the points of the curve stay put and the sides swap.

::: example Example: reflection in a circle
**Given.** The circle $|z|=R$.

**Step 1.** On it $z\bar z=R^2$, that is $\bar z=\dfrac{R^2}z$. The right-hand side is analytic, and it is $S$.

**Step 2.** The reflection is $\overline{S(z)}=\dfrac{R^2}{\bar z}$.

**Answer:** $\boxed{\dfrac{R^2}{\bar z}}$, the familiar inversion.
:::

::: try A mirror shaped like an ellipse
$K$ is an ellipse with semi-axes $2$ and $1$. On the right its image coincides with it, while the small circle $\gamma$ went inside. Move $p$ toward the curve: the point $w$ approaches it from the other side. The formula for $S$ comes from solving the equation of the ellipse for $\bar z$.
:::

## Problems

::: input The series $\displaystyle\sum_{n=1}^\infty nz^n$ converges for $|z|<1$. What is the value at $-1$ of the analytic continuation of its sum?
wrong: That is the sum $1-2+3-\dots$, but here the first term is $-1$.
wrong: The denominator is $(1-z)^2=4$.
hint: $\sum nz^n=\dfrac z{(1-z)^2}$.

$\dfrac{-1}{(1+1)^2}=-\dfrac14$.
:::

::: input A function analytic on the whole plane is real on the real axis, and $f(2+i)=3-4i$. What is $f(2-i)$?
wrong: The points are symmetric, so the values must be symmetric too.
wrong: The reflection is in the real axis, the real part does not change.
hint: $f(\bar z)=\overline{f(z)}$.

$\overline{3-4i}=3+4i$.
:::

::: input A function is analytic in the disk $|z|<3$, and $f\!\left(\frac1n\right)=\frac1{n^2}$ for all $n=1,2,3,\dots$ What is $f(2i)$?
wrong: $(2i)^2=4i^2$.
hint: The points $\frac1n$ converge to $0$. Which function takes the same values at them?

$z^2$ agrees with $f$ at points that converge inside the region, so $f(z)=z^2$. There are no other options.
:::

::: input Find the Schwarz function of the circle $|z-1|=2$: an analytic $S(z)$ equal to $\bar z$ on this circle.
wrong: That is $\bar z-1$.
wrong: The equation contains the square of the radius.
hint: $(z-1)(\bar z-1)=4$. Express $\bar z$.

$\bar z-1=\dfrac4{z-1}$, so $S(z)=1+\dfrac4{z-1}$.
:::

::: input $\sqrt z$ was started at the point $1$ with the value $1$ and continued along the lower semicircle to the point $-1$. What value did we get?
wrong: That is the result of going over the top.
wrong: Check the square: it must be $-1$.
hint: The angle of the point changes from $0$ to $-\pi$, the angle of the root is half of it.

$e^{-i\pi/2}=-i$.
:::

::: quiz A function on the line equals $0$ for $x<0$ and $e^{-1/x}$ for $x>0$. It is infinitely smooth. Can it be continued to an analytic function near zero?
- [ ] Yes, it is infinitely differentiable :: For a real function that is not enough.
- [x] No :: It is zero on the left half, so the continuation would be zero everywhere, but on the right it is not zero.
- [ ] Yes, but in many ways :: A continuation, if it exists, is unique.
:::

::: quiz Two series with different centers give the same values in the common part of their disks of convergence. What does it mean?
- [x] They are pieces of one function :: By the uniqueness theorem one series continues the other.
- [ ] That the radii of convergence are equal :: The radii of $G$ and $H$ from the lesson are $1$ and $2$.
- [ ] That the coefficients are equal :: The coefficients depend on the center.
:::

::: do Make the function symmetric
Choose the second root $c$ so that $f$ becomes real on the real axis. Then $u$ and $v$ coincide and the portrait becomes mirror-symmetric.
:::
