title: Cauchy's formula
stage: The integral
short: Values on the boundary determine everything inside
book: 9.1–9.2, 11.2.6
terms: mean value

Suppose an analytic function was measured only on a circle, and nobody looked inside. That is enough: its value at every inner point is already determined, and there is a formula for it.

::: def Cauchy's integral formula
Let $g$ be analytic on a contour $\gamma$ and inside it, and let $p$ lie inside. Then
$$g(p)=\frac{1}{2\pi i}\oint_\gamma\frac{g(z)}{z-p}\,dz.$$
:::

The right-hand side uses only values of $g$ on the boundary, and the left-hand side is a value inside. Real smooth functions have nothing like it: you can change them inside an interval as you like without touching the ends.

## Proof

**Step 1.** Inside the contour the fraction $\frac{g(z)}{z-p}$ has one singularity, $p$. By the deformation principle shrink $\gamma$ to the circle $|z-p|=\varepsilon$.

**Step 2.** Split the numerator: $g(z)=g(p)+\big(g(z)-g(p)\big)$. The first term gives

$$g(p)\oint\frac{dz}{z-p}=2\pi i\,g(p).$$

**Step 3.** Bound the second term with the ML estimate. On the circle $\left|\frac{g(z)-g(p)}{z-p}\right|\le\frac{\max|g(z)-g(p)|}{\varepsilon}$, and the length is $2\pi\varepsilon$. The product is at most $2\pi\max|g(z)-g(p)|$ and tends to zero because $g$ is continuous.

**Step 4.** The original integral does not depend on $\varepsilon$, so the equality is exact.

::: try Find a value inside by looking only at the boundary
The integral uses $g$ only on the circle and returns $g(p)$ in the middle. Move $p$: the last two lines agree. Pull $p$ outside, and the integral becomes zero by Cauchy's theorem.
:::

In the language of lesson {{vector-field}} this is very short. Near $p$ the fraction $\frac{g(z)}{z-p}$ cannot be told from $\frac{g(p)}{z-p}$: it is a source with a vortex whose strength is $g(p)$. Nothing else is poured in inside the contour. So by measuring the flux and the work on the boundary you learn the strength of the source, that is $g(p)$.

## The formula as an average

On the circle $z=p+re^{it}$ the factor becomes simple: $\dfrac{dz}{z-p}=i\,dt$. Cauchy's formula turns into

$$g(p)=\frac1{2\pi}\int_0^{2\pi}g(p+re^{it})\,dt.$$

On the right is the average value of $g$ over the circle. The proof becomes short. The average does not depend on the radius, because the circles can be deformed into one another. And for a small radius all the values are almost $g(p)$, so the average is too.

An arbitrary contour is the same circle, only stretched. If it goes around $p$ several times, the answer is multiplied by the number of turns:

$$\frac1{2\pi i}\oint_\gamma\frac{g(z)}{z-p}\,dz=\nu(\gamma,p)\,g(p).$$

## How to use it

Usually the formula is read from right to left: you are given an integral and must recognize $g$ and $p$ in it.

::: example Example: one point inside
**Given.** $\displaystyle\oint_{|z|=2}\frac{\cos z}{z(z-3)}\,dz$.

**Step 1.** The singular points are $0$ and $3$. Only $0$ is inside the disk of radius $2$.

**Step 2.** Hide everything harmless in the numerator: $g(z)=\dfrac{\cos z}{z-3}$, $p=0$.

**Step 3.** $g(0)=\dfrac{1}{-3}$.

**Answer:** $\boxed{-\dfrac{2\pi i}{3}}$
:::

If two points are inside, do this for each of them separately (the deformation principle from the previous lesson) and add.

## Derivatives for free

Differentiate the formula with respect to $p$ under the integral sign $n$ times:

$$g^{(n)}(p)=\frac{n!}{2\pi i}\oint_\gamma\frac{g(z)}{(z-p)^{n+1}}\,dz.$$

The right-hand side can be differentiated as often as you like. So if one derivative exists, all of them do. In real analysis this is false: $x|x|$ has the first derivative $2|x|$ but no second derivative at zero.

::: example Example: a repeated singularity
**Given.** $\displaystyle\oint_{|z|=1}\frac{e^{3z}}{z^3}\,dz$.

**Step 1.** $g(z)=e^{3z}$, $p=0$, the power is $n+1=3$, so $n=2$.

**Step 2.** $g''(z)=9e^{3z}$, $g''(0)=9$.

**Step 3.** The integral equals $\dfrac{2\pi i}{2!}\cdot9$.

**Answer:** $\boxed{9\pi i}$
:::

::: try A derivative from an integral
The square in the denominator gives $g'(p)=\cos p$. Change the power to $3$ and you get $g''(p)/2!=-\tfrac12\sin p$.
:::

## Consequences

**Mean value.** Take a circle centered at $p$, $z=p+re^{it}$:

$$g(p)=\frac1{2\pi}\int_0^{2\pi}g(p+re^{it})\,dt.$$

The value at the center is the average over the circle. So $|g|$ has no strict maxima inside a region, because an average cannot exceed all the numbers being averaged. This is the **maximum principle**.

**Liouville's theorem.** A bounded function that is analytic on the whole plane is constant. Indeed, if $|g|\le M$, then on a circle of radius $R$ around $p$

$$|g'(p)|\le\frac1{2\pi}\cdot\frac{M}{R^2}\cdot2\pi R=\frac MR\to0.$$

::: more The fundamental theorem of algebra in three lines
Suppose a polynomial $P$ of degree at least one never vanishes. Then $\frac1P$ is analytic on the whole plane. It tends to zero as $|z|\to\infty$, so it is bounded. By Liouville's theorem it is constant, and then $P$ is constant too. Contradiction.
:::

**Taylor series.** An analytic function equals the sum of its series in any disk without singularities. The radius of convergence is the distance to the nearest singular point.

::: more How it comes out
For $|p|<|z|=r$ expand the kernel into a geometric series: $\frac1{z-p}=\frac1z\cdot\frac1{1-p/z}=\sum\frac{p^n}{z^{n+1}}$. Substitute it into Cauchy's formula and integrate term by term, which is allowed because the series converges uniformly. The coefficient of $p^n$ is $\frac1{2\pi i}\oint\frac{g(z)}{z^{n+1}}dz=\frac{g^{(n)}(0)}{n!}$.
:::

This explains an old puzzle. The function $\frac1{1+x^2}$ is smooth on the whole line, yet its series converges only for $|x|<1$. The plane shows why: there are poles at $\pm i$, at distance $1$.

## Rigidity

One step in lesson {{continuation}} was left without proof. The uniqueness theorem relied on the fact that an analytic function can be expanded in a series near every point, and now this is proved. The same goes for lesson {{series}}: the radius rule follows from the proof above, where the disk can grow until it runs into a singular point. Lesson {{maximum}} shows the maximum principle and Liouville's theorem from another side.

## Problems

::: input Compute $\displaystyle\oint_{|z|=3}\frac{\sin z}{z-\pi/2}\,dz$.
wrong: $\frac\pi2\approx1.57$, so the point is inside the disk of radius $3$.
wrong: That is $g(p)$. Now multiply by $2\pi i$.
hint: $g(z)=\sin z$, $p=\frac\pi2$.

$2\pi i\sin\frac\pi2=2\pi i$.
:::

::: input Compute $\displaystyle\oint_{|z|=1}\frac{dz}{z(z-2)}$.
wrong: Check the sign: $g(0)=\frac1{0-2}$.
wrong: The point $2$ is outside, but $0$ is inside.
hint: $g(z)=\dfrac1{z-2}$, $p=0$.

$2\pi i\cdot g(0)=2\pi i\cdot\left(-\frac12\right)=-\pi i$.
:::

::: input Compute $\displaystyle\oint_{|z|=1}\frac{e^{2z}}{z^2}\,dz$.
wrong: $(e^{2z})'=2e^{2z}$, do not forget the two.
hint: $n=1$, you need $g'(0)$.

$\dfrac{2\pi i}{1!}\cdot2e^0=4\pi i$.
:::

::: input Compute $\displaystyle\oint_{|z|=1}\frac{\cos z}{z^3}\,dz$.
wrong: Do not forget to divide by $2!$.
wrong: The power $3$ means the second derivative.
hint: $n=2$, $(\cos z)''=-\cos z$.

$\dfrac{2\pi i}{2!}\cdot(-\cos0)=-\pi i$.
:::

::: input What is $\displaystyle\int_0^{2\pi}e^{e^{it}}\,dt$?
wrong: This is an integral over $t$, there is no factor $i$.
wrong: The average over the circle is the value at the center, and the center is $0$.
hint: This is the mean value property for $g(z)=e^z$ on the unit circle.

$2\pi\cdot g(0)=2\pi\cdot e^0=2\pi$.
:::

::: input What is the radius of convergence of the Taylor series of $\dfrac1{z^2+4}$ centered at $1$?
wrong: That is the distance from zero. The series is centered at $1$.
hint: The distance from the center to the nearest singular point.

The singular points are $\pm2i$, and $|1\mp2i|=\sqrt{1+4}=\sqrt5$.
:::

::: quiz The function $\sin z$ is analytic on the whole plane and does not exceed $1$ on the real axis. Why is it not constant?
- [ ] Liouville's theorem does not apply to the sine because it is periodic :: Periodicity does not prevent the theorem from working.
- [x] The sine is not bounded on the plane :: On the imaginary axis $\sin iy=i\sinh y$ grows exponentially.
- [ ] Liouville requires that there are no zeros :: The theorem has no such condition.
:::

::: do Make the integral equal $-1$
Choose $p$ inside the disk. You may type the line by hand, for example `p = 0.5+0.5i`.
:::

::: input A contour goes around zero twice counterclockwise. What is $\displaystyle\oint\frac{e^z}z\,dz$?
wrong: That is the answer for one turn.
wrong: It remains to multiply by $2\pi i$.
hint: $2\pi i\cdot\nu\cdot g(0)$.

$2\pi i\cdot2\cdot e^0=4\pi i$.
:::

::: input Find the average value of $\ln|z-3|$ on the circle $|z|=1$.
wrong: The average over a circle equals the value at its center, and there $|0-3|=3$.
wrong: That is $|z-3|$ at the center, but you need the logarithm.
hint: $\ln|z-3|$ is the real part of a function analytic in the disk $|z|<3$.

$\ln|z-3|=\operatorname{Re}\ln(3-z)$, at the center it is $\ln3$.
:::
