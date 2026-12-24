title: Power series and volcanoes
stage: The plane and functions
short: Why a series breaks where the graph is smooth
book: 2.3, 2.8
terms: radius of convergence; geometric series

There is a riddle that cannot be solved on the real line: the reason simply lies elsewhere.

## The riddle

Compare two functions and their series:

$$\frac1{1-x^2}=1+x^2+x^4+\dots,\qquad\frac1{1+x^2}=1-x^2+x^4-\dots$$

Both series converge only for $|x|<1$. The first function is clear: at $\pm1$ it goes to infinity. But the second is smooth on the whole line, its graph is a quiet hill. Why does the series break exactly at one?

::: try Look at the relief
The black line on the relief is that very hill $\frac1{1+x^2}$ above the real axis. On both sides of it stand two volcanoes, above the points $i$ and $-i$. Rotate the relief: if you cut it along the imaginary axis, you get the graph of $\frac1{1-x^2}$. It is one and the same surface.
:::

The distance from zero to the volcanoes is $1$. The series feels them even when you stand on the real axis.

## The disk of convergence

::: def Abel's theorem
For a series $\sum c_n(z-k)^n$ there is a number $R$ (from $0$ to $\infty$) such that the series converges everywhere inside the disk $|z-k|<R$ and diverges everywhere outside.
:::

Why is the region of convergence always a disk? Suppose a series centered at zero converged at the point $a$. Then the terms $c_na^n$ tend to zero, so they do not exceed some $M$. For $|z|<|a|$

$$|c_nz^n|=|c_na^n|\cdot\left|\frac za\right|^n\le M\rho^n,\qquad\rho=\left|\frac za\right|<1.$$

The series is squeezed by a geometric one and converges. So a single point of convergence gives a whole disk up to it. Conversely, divergence at a point $d$ forbids convergence anywhere farther.

::: def The radius rule
The radius of convergence of the series of $f$ centered at $k$ is the distance from $k$ to the nearest singular point of $f$.
:::

For fractions you can check it directly: $\frac1{a-z}$ expands into a geometric series under the condition $|z-k|<|a-k|$, and any fraction is a sum of such pieces. For all analytic functions it is proved in lesson {{cauchy-formula}}. A pole is not the only obstacle: a branch point is one too, see lesson {{logarithm}}.

::: example Example: move the center
**Given.** The radius of convergence of the series of $\frac1{1+x^2}$ centered at a point $k$ of the real axis.

**Step 1.** The singular points are $\pm i$.

**Step 2.** By the Pythagorean theorem the distance from $k$ to $i$ is $\sqrt{k^2+1}$.

**Answer:** $\boxed{\sqrt{1+k^2}}$. The farther from zero, the larger the radius. On the real line this square root would look inexplicable.
:::

::: try The disk runs into a volcano
The circle has center $k$ and radius equal to the distance to the nearest singular point. Move $k$: the disk always touches a pole and never covers it. Cross the real axis and watch the nearest pole change.
:::

## How a polynomial imitates a function

A partial sum of the series is a polynomial. Inside the disk it copies the function better and better, outside it fails.

::: guess Where the zeros gather
Take the sum $1-z^2+z^4-\dots$ of many terms. A polynomial of high degree has many zeros, while $\frac1{1+z^2}$ has none at all. Where will the polynomial hide them?
---
It lines them up along the boundary of the disk of convergence. There can be no zeros inside, where it nearly equals the function. A polynomial cannot imitate poles either, and everything breaks at the boundary.
:::

::: try Add terms
$S$ is the sum of the first $n+1$ terms, written with the formula for a geometric series. Increase $n$: inside the disk the portrait freezes and agrees with the portrait of $f$ (switch with the circle), outside it turns into $z^{2n}$, and zeros line up along the boundary.
:::

## What can be done with series

Inside a common disk of convergence series are added, multiplied and divided like polynomials. The expansion is unique: if two series agree even on a small segment near the center, they have the same coefficients.

::: example Example: multiply
**Given.** The first terms of the series of $\frac{e^z}{1-z}$ at zero.

**Step 1.** $\left(1+z+\frac{z^2}2+\dots\right)\left(1+z+z^2+\dots\right)$.

**Step 2.** The coefficient of $z^n$ collects the sum $1+1+\frac1{2!}+\dots+\frac1{n!}$.

**Answer:** $\boxed{1+2z+\tfrac52z^2+\tfrac83z^3+\dots}$, with radius $1$ because of the pole at one. The coefficients tend to $e$.
:::

One more use: a series with $z=re^{i\varphi}$ is at once a Taylor series in $r$ and a Fourier series in $\varphi$. For example, the real part of $\sum\left(\frac12e^{i\varphi}\right)^n$ is $\sum\frac{\cos n\varphi}{2^n}$, and it can be summed as a geometric series.

## The average over a polygon

Take a regular $n$-gon with center $k$ and average the values of $z^m$ over its vertices, where $m<n$. The result is exactly $k^m$.

For $k=0$ this is clear at once: the power $z^m$ sends the vertices to the vertices of a regular polygon again (perhaps traversed several times), and their sum is zero. For another center expand $(k+\zeta)^m$: all the terms with $\zeta$ average to zero.

::: try Six points and the fourth power
The average $w$ of six values agrees with $f(k)$, although the six images themselves are scattered whimsically. Set the power to $6$: the polygon is no longer enough, and $w$ moves away from $v$.
:::

Every sum of a power series is approximated by polynomials, and a circle by polygons. In the limit we get a theorem to which lesson {{cauchy-formula}} returns: **the average of a function over a circle equals its value at the center**.

## Problems

::: input What is the radius of convergence of the series of $\dfrac1{1+z^2}$ centered at $3$?
wrong: That is the distance to zero, but the singular points are $\pm i$.
wrong: That is for the center at zero.
hint: The distance from $3$ to $i$.

$\sqrt{9+1}=\sqrt{10}$.
:::

::: input Find the radius of convergence of the series of $\dfrac{z}{e^z-1}$ centered at zero.
wrong: At zero itself the singularity is removable: $\frac{z}{e^z-1}\to1$.
wrong: On the real axis the function is smooth. Look for points where $e^z=1$.
hint: $e^z=1$ for $z=2\pi ik$.

The nearest poles are $\pm2\pi i$. You could not guess the number $2\pi$ from the real graph.
:::

::: input What is the radius of convergence of the series of $\dfrac1{z^2-2z+5}$ centered at zero?
wrong: That is the real part of the roots. You need the modulus.
wrong: That is the product of the roots, while the distance to each is $\sqrt5$.
hint: The roots of the denominator are $1\pm2i$.

$|1\pm2i|=\sqrt5$.
:::

::: input What is the coefficient of $z^2$ in the expansion of $\dfrac{e^z}{1-z}$ in powers of $z$?
wrong: That is the coefficient of the exponential itself. Take the products with the geometric series into account.
wrong: That is the coefficient of $z$.
hint: $1+1+\dfrac1{2!}$.

$1\cdot1+1\cdot1+\frac12\cdot1=\frac52$.
:::

::: input Find the sum $\displaystyle\sum_{n=0}^\infty\frac{\cos(n\pi/3)}{2^n}$.
wrong: That would be the sum without the cosines.
wrong: Check the modulus of the denominator: $\left|1-\frac12e^{i\pi/3}\right|^2=\frac34$.
hint: The real part of $\dfrac1{1-\frac12e^{i\pi/3}}$.

$1-\frac12e^{i\pi/3}=\frac34-\frac{\sqrt3}4i$, and the reciprocal has real part $\frac{3/4}{3/4}=1$.
:::

::: quiz A function is smooth on the whole real line. What can you say about the radius of convergence of its series at zero?
- [ ] It is infinite :: The example $\frac1{1+x^2}$ has radius $1$.
- [x] Nothing until you look at the complex plane :: The radius is set by the nearest singular point, which may lie off the line.
- [ ] It is at least $1$ :: Take $\frac1{1+100x^2}$: the poles are $\pm\frac i{10}$, the radius is $0.1$.
:::

::: do Place the center of a series
Put $k$ on the real axis so that the radius of convergence of the series centered at $k$ equals $2$.
:::
