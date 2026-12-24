title: Coefficients through residues
stage: Residues
short: Fibonacci, binomials and Stirling's formula
book: 9.5
terms: generating function; Fibonacci numbers

The hundredth Fibonacci number is an integer, you find it by adding. A contour integral seems out of place in this problem. Yet it gives a ready formula, and it also answers how fast almost any sequence grows.

## A sequence as a function

Write the numbers $c_0,c_1,c_2,\dots$ as the coefficients of a series $F(z)=\sum c_nz^n$. The function $F$ is called a generating function. A coefficient is extracted from it by the integral known from lesson {{laurent}}:

$$c_n=\frac1{2\pi i}\oint\frac{F(z)}{z^{n+1}}\,dz=\operatorname{Res}_0\frac{F(z)}{z^{n+1}}.$$

For the Fibonacci numbers $F_0=0$, $F_1=1$, $F_{n+1}=F_n+F_{n-1}$. Multiply the series by $1-z-z^2$: by this rule everything cancels except one term. So $F(z)=\dfrac z{1-z-z^2}$.

::: example Example: a formula for the Fibonacci numbers
**Given.** $F_n=\operatorname{Res}_0\dfrac1{z^n(1-z-z^2)}$. Find $F_n$ without differentiating $n$ times.

**Step 1.** For $n\ge0$ the denominator has degree at least two, so the sum of all residues is zero (the residue at infinity from lesson {{residues}}). The residue at zero is minus the sum of the others.

**Step 2.** The roots of $1-z-z^2$ are $\ z_1=\dfrac1\varphi$ and $z_2=-\varphi$, where $\varphi=\dfrac{1+\sqrt5}2$. The residue at a root is $\dfrac1{z_k^n(-1-2z_k)}$.

**Step 3.** $-1-2z_1=-\sqrt5$, $-1-2z_2=\sqrt5$.

**Answer:** $\boxed{F_n=\dfrac{\varphi^n-(-1/\varphi)^n}{\sqrt5}}$
:::

::: try Extract a Fibonacci number
Change $n$. Then stretch the circle beyond the nearest pole $\frac1\varphi\approx0.618$: the number stops being an integer, a residue is added to it.
:::

## The rate of growth is visible in the picture

The nearest singular point limits how far the contour can be stretched. On a circle of radius $r$ the ML estimate gives

::: def Cauchy's inequality
$$|c_n|\le\frac{M(r)}{r^n},\qquad M(r)=\max_{|z|=r}|F(z)|.$$
:::

The larger $r$, the stronger the bound. If the nearest singular point is at distance $R$, then $|c_n|$ grows roughly like $\frac1{R^n}$. For Fibonacci $R=\frac1\varphi$, so every next number is about $\varphi\approx1.618$ times larger than the previous one.

::: guess A function without singular points
A function is analytic on the whole plane. What can be said about its coefficients?
---
The radius can be anything, so $|c_n|$ decays faster than any geometric progression. And if in addition $|F(z)|\le C|z|^k$ for large $|z|$, then all coefficients beyond $k$ are zero, and $F$ is a polynomial. For $k=0$ this is Liouville's theorem.
:::

## Binomial coefficients

For the binomial the generating function is ready: $\binom nk$ is the coefficient of $z^k$ in $(1+z)^n$. On the unit circle $|1+z|\le2$, and at once

$$\binom{2n}n=\frac1{2\pi i}\oint_{|z|=1}\frac{(1+z)^{2n}}{z^{n+1}}\,dz\le4^n.$$

::: example Example: adding infinitely many binomials
**Given.** $\displaystyle\sum_{n=0}^\infty\binom{2n}nx^n$ for $|x|<\frac14$.

**Step 1.** Substitute the integral and sum the geometric series under it:
$$\frac1{2\pi i}\oint\frac1z\sum_n\left(\frac{x(1+z)^2}z\right)^ndz=\frac1{2\pi i}\oint\frac{dz}{z-x(1+z)^2}.$$

**Step 2.** The denominator is quadratic. The product of its roots is $1$, and one of them is inside the unit circle.

**Step 3.** The residue there is $\dfrac1{1-2x(1+z)}=\dfrac1{\sqrt{1-4x}}$: by the quadratic formula $1-2x-2xz=\sqrt{1-4x}$.

**Answer:** $\boxed{\dfrac1{\sqrt{1-4x}}}$. The branch point at $\frac14$ confirms the growth $4^n$.
:::

## The most profitable circle

For the exponential $c_n=\frac1{n!}$, and Cauchy's inequality gives $\dfrac1{n!}\le\dfrac{e^r}{r^n}$ for every $r>0$. Which radius is the best? The derivative of $\ln\frac{e^r}{r^n}$ is $1-\frac nr$, the minimum is at $r=n$. So

$$n!\ge\left(\frac ne\right)^n.$$

On the relief of $\frac{e^z}{z^n}$ there is a mountain pass at $z=n$ (lesson {{critical-points}}): along the axis it is a bottom, across the axis it is a top. Almost the whole integral is collected near it. If this contribution is computed carefully, as in lesson {{saddle}}, Stirling's formula comes out

$$n!\approx\sqrt{2\pi n}\left(\frac ne\right)^n.$$

::: try The pass for $n=3$
On the left is the mountain of the pole, on the right the exponential grows, and between them, at the point $3$, there is a pass. The circle goes right through it. Compare the last two rows: away from the pass the function is much smaller.
:::

## Problems

::: input What is the coefficient of $z^5$ in the series of $\dfrac1{(1-z)(1-2z)}$?
wrong: That is the contribution of $\frac1{1-2z}$ alone. You need the sum $1+2+4+\dots+32$.
wrong: There are six powers of two, from $2^0$ to $2^5$.
hint: $2^{n+1}-1$.

$\dfrac1{(1-z)(1-2z)}=\dfrac2{1-2z}-\dfrac1{1-z}$, the coefficient of $z^5$ is $2\cdot32-1=63$.
:::

::: input In how many ways can you make $100$ tenge from coins of $1$ and $2$ tenge? The generating function is $\dfrac1{(1-z)(1-z^2)}$.
wrong: Do not forget the way without twos.
wrong: A way is determined by the number of twos, and there are at most $50$ of them.
hint: Count how many twos there can be.

From $0$ to $50$ twos, the rest in ones. The integral over a circle gives the same number.
:::

::: input By what factor, approximately, does the coefficient of the series of $\dfrac1{z^2-5z+6}$ change from $z^n$ to $z^{n+1}$ when $n$ is large?
wrong: The coefficients decrease: the pole is farther than one.
wrong: The growth is determined by the nearest pole, and it is at $2$.
hint: The poles are at $2$ and $3$.

The nearest pole is at distance $2$, the coefficients behave like $\frac1{2^n}$.
:::

::: input What is the constant term of $\left(z+\dfrac1z\right)^6$?
wrong: That is the sum of all the coefficients.
wrong: You must take $z$ in exactly three of the six brackets.
hint: $\binom63$.

$\binom63=20$.
:::

::: input Find the average value of $\cos^6t$ over a period.
wrong: It remains to divide by $2^6$.
wrong: That is the average of $\cos^2t$.
hint: $2\cos t=z+\frac1z$, and the average over the circle is the constant term.

$\dfrac{20}{64}=\dfrac5{16}$.
:::

::: quiz $F$ is analytic on the whole plane and $|F(z)|\le5|z|^2$ for large $|z|$. What function is it?
- [ ] A constant :: For example, $z^2$ fits and is not constant.
- [x] A polynomial of degree at most two :: For $n>2$ Cauchy's inequality gives $|c_n|\le5r^{2-n}\to0$.
- [ ] It can be $e^z$ :: The exponential grows faster than any polynomial.
:::

::: quiz The singular point of $F$ nearest to zero is at distance $\dfrac13$. How do the coefficients grow?
- [x] Roughly like $3^n$ :: The growth is $\frac1{R^n}$ with $R=\frac13$.
- [ ] Roughly like $\left(\frac13\right)^n$ :: The opposite: the closer the singularity, the faster the growth.
- [ ] It is impossible to say :: The distance to the nearest singular point is the radius of convergence.
:::

::: do Find the most profitable circle
$M$ is the largest value of $|f|$ on the circle. Choose the radius for which $M$ is smallest. The hint is in the last row.
:::
