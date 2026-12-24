title: Singular points and Laurent series
stage: Residues
short: Three kinds of singularities and how they differ
book: 7.8.2, 9.4, 11.2.10
terms: removable singularity; essential singularity; principal part

Three functions are not defined at zero: $\frac{\sin z}z$, $\frac1{z^2}$ and $e^{1/z}$. The first can be repaired by adding one number. The second goes to infinity. The third takes almost every value near zero, and infinitely many times. If a function is analytic around the point $a$ but not defined at $a$ itself, such a point is called an isolated singularity. There are only three kinds, and a series tells them apart.

## From Taylor to Laurent

In a disk without singularities nonnegative powers are enough: $f(z)=\sum_{n\ge0}c_n(z-a)^n$. If there is a singularity at $a$, such a series is impossible, because its sum at $a$ is finite and equals $c_0$. So we add negative powers.

::: def Laurent's theorem
If $f$ is analytic in the ring $r<|z-a|<R$, then in it
$$f(z)=\sum_{n=-\infty}^{\infty}c_n(z-a)^n,\qquad c_n=\frac1{2\pi i}\oint\frac{f(z)}{(z-a)^{n+1}}\,dz,$$
where the contour goes once around $a$ inside the ring. The expansion is unique.
:::

The formula for $c_n$ comes from lesson {{integral}}: divide the series by $(z-a)^{n+1}$ and integrate; of all the terms only the power $-1$ survives, and its coefficient is $c_n$.

The part of the series with negative powers is called the **principal part**. It determines the kind of the singularity.

## Expanding in practice

The integrals are almost never computed. You take known series and substitute:

$$e^z=\sum_{n\ge0}\frac{z^n}{n!},\qquad \sin z=z-\frac{z^3}{3!}+\dots,\qquad \frac1{1-q}=\sum_{n\ge0}q^n\ \ (|q|<1).$$

Uniqueness guarantees that whichever way you got the series, it is the Laurent series.

::: example Example: one function, two rings
**Given.** Expand $f(z)=\dfrac1{z(1-z)}$ in powers of $z$.

**Step 1.** The ring $0<|z|<1$. Here $|z|<1$, so use a geometric series in $z$: $f=\frac1z(1+z+z^2+\dots)=\frac1z+1+z+\dots$

**Step 2.** The ring $|z|>1$. The series in $z$ diverges, so factor out $z$: $\frac1{1-z}=-\frac1z\cdot\frac1{1-1/z}=-\frac1z-\frac1{z^2}-\dots$

**Step 3.** Divide by $z$: $f=-\frac1{z^2}-\frac1{z^3}-\dots$

**Answer:** $\boxed{\tfrac1z+1+z+\dots}$ in the first ring and $\boxed{-\tfrac1{z^2}-\tfrac1{z^3}-\dots}$ in the second. Different rings have different series, and there is no contradiction.
:::

The kind of singularity at $a$ is read only from the series in the nearest ring $0<|z-a|<R$.

## A series for every ring

Circles centered at $a$ that pass through the singular points cut the plane into rings. In every ring the function has its own series, and it converges exactly there: positive powers work inside the outer circle, negative ones outside the inner circle.

$\dfrac1{(1-z)(2-z)}=\dfrac1{1-z}-\dfrac1{2-z}$ has three rings. For $|z|<1$ both terms are expanded in $z$, for $|z|>2$ both in $\frac1z$, and in the middle ring the first in $\frac1z$ and the second in $z$:

$$\dots-\frac1{z^2}-\frac1z-\frac12-\frac z4-\frac{z^2}8-\dots,\qquad1<|z|<2.$$

::: try The ring between two poles
$S$ is a piece of the series for the middle ring. Switch between $f$ and $S$: the portraits agree only between the circles. Increase $n$, and zeros line up along both boundaries.
:::

::: more Why the Laurent series exists
For a point $z$ inside the ring Cauchy's formula (lesson {{cauchy-formula}}) works with a boundary of two circles, the outer one $C$ counterclockwise and the inner one $D$ clockwise:

$$f(z)=\frac1{2\pi i}\oint_C\frac{f(\zeta)}{\zeta-z}\,d\zeta-\frac1{2\pi i}\oint_D\frac{f(\zeta)}{\zeta-z}\,d\zeta.$$

On $C$ we have $|z|<|\zeta|$, and $\frac1{\zeta-z}$ is expanded in powers of $\frac z\zeta$. This gives the non-negative powers of $z$. On $D$ it is the other way round, $|\zeta|<|z|$, so we expand in $\frac\zeta z$ and get the negative ones. Both circles can then be moved into a single one inside the ring.
:::

## Three kinds

| Kind | Negative powers | Behavior near the point | Example at zero |
|---|---|---|---|
| Removable | none | finite limit | $\frac{\sin z}{z}$ |
| Pole of order $m$ | finitely many, down to $(z-a)^{-m}$ | $\lvert f\rvert\to\infty$ | $\frac{e^z-1}{z^3}$ |
| Essential | infinitely many | no limit | $e^{1/z}$ |

A useful fact (Riemann's theorem): if $|f|$ is bounded near $a$, the singularity is removable. The ML estimate gives $|c_{-n}|\le M\varepsilon^{n}\to0$, so no negative powers remain.

::: example Example: the order of a pole of a fraction
**Given.** The order of the pole of $\dfrac{1-\cos z}{z^4}$ at zero.

**Step 1.** The numerator is $\frac{z^2}2-\frac{z^4}{24}+\dots$, a zero of order $2$.

**Step 2.** Divide by $z^4$: $\frac1{2z^2}-\frac1{24}+\dots$

**Answer:** $\boxed{2}$. The general rule: the order of the zero of the denominator minus the order of the zero of the numerator. If the result is not positive, the singularity is removable.
:::

::: try A removable singularity and a pole
$\frac{\sin z}{z}=1-\frac{z^2}{6}+\dots$, so set $f(0)=1$ and the singularity is gone: zero looks ordinary on the portrait.

Click the circle next to $g$. Expand: $\frac{e^z-1}{z^3}=\frac1{z^2}+\frac1{2z}+\frac16+\dots$. It is a pole of order two, and the colors run through the circle twice. Then compare with $h$.
:::

The terms of the principal part are sources and multipoles (lesson {{multipoles}}). $\frac{c_{-1}}{z-a}$ is a source with a vortex, $\frac{c_{-2}}{(z-a)^2}$ is a dipole, a merged pair of a source and a sink, $\frac{c_{-3}}{(z-a)^3}$ is two merged dipoles, and so on. Only the first term affects the integral over a contour.

::: guess What it looks like from afar
At zero a function has the principal part $\frac{1}{z}+\frac{5}{z^2}$. Which term determines the picture near zero, and which one far away?
---
Near zero it is $\frac5{z^2}$, which grows faster. Far away it is $\frac1z$, which decays more slowly. So the order of a pole is visible up close, while the residue is felt on a large contour.
:::

## Essential singularities

::: try Zoom in as far as you like
Turn the wheel toward zero. To the right of zero $|f|$ is huge, to the left it is almost zero, and on the imaginary axis $|f|=1$. The colors keep crowding forever.
:::

The limit depends on where you come from, and it depends very strongly.

::: def Picard's theorem
In every neighborhood of an essential singularity $f$ takes all complex values, with at most one exception, and takes each of them infinitely many times.
:::

For $e^{1/z}$ you can see this by hand. Solve $e^{1/z}=c$ for $c\ne0$: $z=\dfrac1{\ln c+2\pi ik}$. For large $k$ the solutions come as close to zero as you like. The exceptional value here is $c=0$.

::: try Extract a coefficient with an integral
$e^{1/z}=1+\frac1z+\frac1{2!\,z^2}+\frac1{3!\,z^3}+\dots$, so $c_{-2}=\frac12$. Type $n=-3$ and $n=-1$. For positive $n$ you get zero.
:::

## Problems

::: input Define the function $\dfrac{e^{2z}-1}{z}$ at zero so that it becomes analytic. Which value works?
wrong: $e^{2z}=1+2z+\dots$, the coefficient of $z$ is two.
wrong: The numerator and the denominator both tend to zero, so look at their ratio.
hint: Expand the numerator up to the first power.

$\dfrac{2z+2z^2+\dots}{z}=2+2z+\dots$, the limit is $2$.
:::

::: input What is the order of the pole of $\dfrac{z-\sin z}{z^7}$ at zero?
wrong: The numerator vanishes too and eats part of the power.
wrong: $\sin z$ starts with $z$, and that term cancels.
hint: $z-\sin z=\frac{z^3}6-\dots$

$7-3=4$, the expansion starts with $\frac1{6z^4}$.
:::

::: input Find $c_{-1}$ for the function $z^2e^{1/z}$ at zero.
wrong: That is $c_{-1}$ of $e^{1/z}$ itself. The factor $z^2$ shifts the powers.
wrong: The term $\frac1{2z^2}$ becomes a constant after multiplying by $z^2$.
hint: Which power becomes $z^{-1}$ after multiplying by $z^2$?

$z^2\cdot\dfrac1{3!\,z^3}=\dfrac1{6z}$.
:::

::: input The function $\dfrac1{1-z}$ is expanded in powers of $z$ in the ring $|z|>1$. What is the coefficient of $z^{-3}$?
wrong: Check the sign: $\frac1{1-z}=-\frac1z\cdot\frac1{1-1/z}$.
wrong: That would be true in the disk $|z|<1$.
hint: Factor $z$ out of the denominator and expand in powers of $\frac1z$.

$\frac1{1-z}=-\frac1z-\frac1{z^2}-\frac1{z^3}-\dots$
:::

::: quiz What is at zero for $z^2\sin\dfrac1z$?
- [ ] A removable singularity, since $z^2\to0$ :: There is a limit along the real axis, but along the imaginary axis $\sin\frac1{iy}$ grows exponentially.
- [ ] A pole :: There are infinitely many negative powers: $z^2\left(\frac1z-\frac1{6z^3}+\dots\right)$.
- [x] An essential singularity :: The factor $z^2$ shifts the series, but the infinite tail of negative powers remains.
:::

::: quiz In the ring $|z|>1$ the function $\dfrac1{z(1-z)}$ has infinitely many negative powers. Does it mean that zero is an essential singularity?
- [ ] Yes, by definition :: The kind of singularity is read from the series in the ring adjacent to the point itself.
- [x] No, zero is a simple pole :: The series in the ring $0<|z|<1$ starts with $\frac1z$.
- [ ] No, the singularity at zero is removable :: There is a term $\frac1z$, so the modulus goes to infinity.
:::

::: do Find the index of a coefficient
Choose an integer $n$ for which the coefficient $c$ equals $\frac1{24}$. Find it from the series first, then check with the calculator.
:::

::: input The function $\dfrac1{(1-z)(2-z)}$ was expanded in the region $|z|>2$. What is the coefficient of $z^{-3}$?
wrong: That is the coefficient for the ring $1<|z|<2$.
wrong: Do not forget the term $\frac1{1-z}$: it gives $-1$.
hint: $\dfrac1{1-z}=-\displaystyle\sum_{k\ge1}\frac1{z^k}$, $\ -\dfrac1{2-z}=\displaystyle\sum_{k\ge1}\frac{2^{k-1}}{z^k}$.

The coefficient of $z^{-k}$ is $2^{k-1}-1$, for $k=3$ it is $3$.
:::
