title: The symmetry of zeta
stage: Gamma and zeta
short: The left half of the plane mirrors the right one
terms: critical line; theta function

To the right of the line $\operatorname{Re}s=1$ zeta is given by a series, it is simple there and has no zeros. On the left there is no series, but there is a mirror: the value at $1-s$ is expressed through the value at $s$. Riemann found this equality in 1859 in an eight-page paper. Only a strip of width one remained unknown after it, and almost everything important happens there.

## An equality for the theta function

We begin with a completely different sum:

$$\theta(x)=\sum_{n=-\infty}^\infty e^{-\pi n^2x}=1+2e^{-\pi x}+2e^{-4\pi x}+\dots$$

For large $x$ it is almost $1$. For small $x$ many terms matter, and the sum resembles the integral $\int e^{-\pi n^2x}dn=\frac1{\sqrt x}$. It turns out that one behavior goes exactly into the other.

::: def The theta equality
$$\theta\!\left(\frac1x\right)=\sqrt x\;\theta(x).$$
:::

::: try Fast and slow
The two rows agree although they add different numbers. For $x=0.1$ the first one needs all six terms, while in the second one is enough: the others are less than $10^{-13}$.
:::

::: more A proof by residues
By lesson {{series-sums}} a sum over the integers is given by an integral with $\cot\pi z$ over two horizontal lines $\operatorname{Im}z=\pm\varepsilon$. Above the axis $\cot\pi z=-i\left(1+2\sum_{k\ge1}e^{2\pi ikz}\right)$, below it is the same with the other sign. Substitute and integrate term by term:
$$\sum_ne^{-\pi n^2x}=\sum_k\int_{-\infty}^\infty e^{-\pi z^2x}e^{2\pi ikz}\,dz=\sum_k\frac1{\sqrt x}e^{-\pi k^2/x}.$$
The last integral is Gaussian: the line is shifted up by $\frac{ik}x$, like the ray in lesson {{clever-contours}}. This is a special case of the Poisson summation formula.
:::

## From theta to zeta

In the integral for $\Gamma\!\left(\frac s2\right)$ replace $t$ by $\pi n^2x$:

$$\pi^{-s/2}\,\Gamma\!\left(\frac s2\right)\frac1{n^s}=\int_0^\infty x^{\frac s2-1}e^{-\pi n^2x}\,dx.$$

Add over all $n\ge1$. Zeta appears on the left, $\frac{\theta(x)-1}2$ on the right. Turn the piece of the integral from $0$ to $1$ into a piece from $1$ to $\infty$ by the substitution $x\to\frac1x$ and apply the theta equality:

::: def The completed zeta function
$$\Lambda(s)=\pi^{-s/2}\,\Gamma\!\left(\frac s2\right)\zeta(s)=\int_1^\infty\left(x^{\frac s2}+x^{\frac{1-s}2}\right)\frac{\theta(x)-1}2\,\frac{dx}x-\frac1s-\frac1{1-s}.$$
Therefore $\Lambda(s)=\Lambda(1-s)$.
:::

The right-hand side does not change when $s$ and $1-s$ are swapped. The integral converges for every $s$, because $\theta(x)-1$ decays exponentially. Along the way we have obtained the continuation of zeta to the whole plane.

::: try A symmetric portrait
The portrait goes into itself under a rotation by $180^\circ$ about the point $\frac12$. The two poles, $0$ and $1$, change places. There are no zeros $-2,-4,\dots$ here: the poles of gamma have cancelled them.
:::

## What has become visible

If $\zeta$ on the left is expressed through $\zeta$ on the right and the gammas are simplified, the result is

$$\zeta(s)=2^s\pi^{s-1}\sin\frac{\pi s}2\;\Gamma(1-s)\,\zeta(1-s).$$

::: example Example: $-\frac1{12}$ again
**Given.** $s=-1$.

**Step 1.** $2^{-1}\pi^{-2}=\dfrac1{2\pi^2}$, $\ \sin\left(-\frac\pi2\right)=-1$, $\ \Gamma(2)=1$.

**Step 2.** $\zeta(2)=\dfrac{\pi^2}6$.

**Answer:** $\boxed{\zeta(-1)=-\dfrac1{2\pi^2}\cdot\dfrac{\pi^2}6=-\dfrac1{12}}$
:::

::: def Where zeros can be
- For $\operatorname{Re}s>1$ there are no zeros.
- For $\operatorname{Re}s<0$ zeros are only where the sine vanishes: $-2,-4,-6,\dots$ They are called trivial.
- All other zeros lie in the critical strip $0\le\operatorname{Re}s\le1$.
:::

::: guess Four zeros at once
Suppose the strip contains a zero $\rho$ off the line $\operatorname{Re}s=\frac12$. Which other points must be zeros?
---
$1-\rho$ by symmetry, $\bar\rho$ and $1-\bar\rho$ because $\zeta(\bar s)=\overline{\zeta(s)}$. Zeros off the middle come in fours, and those exactly in the middle in pairs $\frac12\pm it$.
:::

Riemann computed several first zeros and saw that all of them lie exactly in the middle. He wrote that this was very probably always true and put the proof aside.

::: def The Riemann hypothesis
All nontrivial zeros have $\operatorname{Re}s=\frac12$.
:::

There is still no proof. It has been verified numerically that all zeros up to height $3\cdot10^{12}$ lie on the line (Platt and Trudgian, 2021).

## A line where everything is real

On the critical line $1-s=\bar s$, so $\Lambda(s)=\Lambda(\bar s)=\overline{\Lambda(s)}$: the number is real. A zero on the line can be found like a root of an ordinary function, by a change of sign. For the graph it is convenient to multiply by a rapidly growing positive factor, otherwise it clings to the axis.

::: try Zeros as crossings of the axis
The horizontal coordinate is the height $t$ of the point $\frac12+it$. Every crossing of the axis is a zero of zeta: $14.13$, $21.02$, $25.01$, $30.42$, $32.94$. A change of sign proves that the zero lies exactly on the line: slightly off it, a zero could not cause one.
:::

## Problems

::: input What is $\dfrac{\theta(1/4)}{\theta(4)}$?
wrong: The equality contains the root of $x$.
wrong: Check which is larger: for small $x$ the sum is large.
hint: $\theta\!\left(\frac1x\right)=\sqrt x\,\theta(x)$ with $x=4$.

$\sqrt4=2$.
:::

::: input Find $\Lambda(-1)$.
wrong: That is $\zeta(-1)$ without the factors.
wrong: Multiply $\zeta(2)$ by $\pi^{-1}\Gamma(1)$.
hint: $\Lambda(-1)=\Lambda(2)$.

$\pi^{-1}\cdot1\cdot\dfrac{\pi^2}6=\dfrac\pi6$.
:::

::: input Use the formula with the sine to find $\dfrac1{\zeta(-5)}$. It is known that $\zeta(6)=\dfrac{\pi^6}{945}$.
wrong: $\sin\left(-\frac{5\pi}2\right)=-1$.
wrong: Compute the other factors: $2^{-5}\pi^{-6}\,\Gamma(6)$.
hint: $\Gamma(6)=120$.

$-\dfrac{120}{32\pi^6}\cdot\dfrac{\pi^6}{945}=-\dfrac1{252}$.
:::

::: input Find the residue of $\Lambda$ at $0$.
wrong: That is the residue at $1$. The reflection $s\to1-s$ changes the sign.
wrong: That is $\zeta(0)$. Multiply it by the residue of $\Gamma\left(\frac s2\right)$, which is $2$.
hint: The formula for $\Lambda$ contains the term $-\dfrac1s$.

$2\cdot\left(-\dfrac12\right)=-1$.
:::

::: input Suppose a zero $0.7+100i$ has been found. How many zeros does it bring along, counting itself?
wrong: That would be so for a zero on the critical line.
wrong: There are two symmetries, and together they give four.
hint: $\rho,\ \bar\rho,\ 1-\rho,\ 1-\bar\rho$.

$0.7\pm100i$ and $0.3\pm100i$.
:::

::: quiz Why is $\zeta(-2)=0$?
- [x] The formula has the factor $\sin\frac{\pi s}2$, which is zero at $s=-2$ :: The other factors are finite: $\Gamma(3)\zeta(3)$.
- [ ] The sum of squares is zero :: The sum of squares is infinite, it is the continuation that gets zero.
- [ ] Because of a pole of gamma :: The poles of $\Gamma\left(\frac s2\right)$ cancel these zeros in $\Lambda$, but the zeros come from the sine.
:::

::: quiz On a segment of the critical line $\Lambda$ changed its sign. What does it prove?
- [ ] The Riemann hypothesis at this height :: There could be another zero nearby, off the line. A complete count is needed.
- [x] There is at least one zero on the segment :: A real continuous function does not change sign without passing zero.
- [ ] Nothing: the values are complex :: On this line they are real.
:::

::: do Find the first zero
Bring the point $p$ to the crossing with the axis. You need about two digits after the point, and the slider can be refined by typing a number.
:::
