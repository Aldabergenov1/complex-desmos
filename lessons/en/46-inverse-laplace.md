title: Back to time: a sum of residues
stage: Laplace and control
short: Every pole contributes its own term
terms: causality

The transform $F(s)$ has been found. How do we get $f(t)$ back? People usually look in a table, but tables run out quickly. There is a general formula: an integral over a vertical line. It is almost always computed by residues, and the computation shows why the response of a system consists of exponentials.

## An integral over a vertical line

::: def The inversion formula
Let the line $\operatorname{Re}s=c$ lie to the right of all singularities of $F$. Then
$$f(t)=\frac1{2\pi i}\int_{c-i\infty}^{c+i\infty}F(s)\,e^{st}\,ds.$$
It is associated with the names of Mellin and Bromwich.
:::

A single pole shows where it comes from. For $F=\frac1{s-a}$ the integral must give $e^{at}$, and this is the residue of $\frac{e^{st}}{s-a}$ at $a$. It remains to see why the line can be replaced by a closed contour.

::: def Which way to close
Let $|F(s)|\to0$ on large arcs.

For $t>0$ the factor $e^{st}$ is small on the left, so close to the left and collect all the poles:
$$f(t)=\sum\operatorname{Res}\bigl(F(s)e^{st}\bigr).$$
For $t<0$ it is small on the right, so close to the right. There are no poles there, and $f(t)=0$.
:::

This is the same Jordan's lemma as in lesson {{real-integrals}}, only rotated by $90^\circ$. Zero for $t<0$ means causality: a system does not respond before it is pushed.

::: try A line against a circle
$I$ is the line cut off at $\pm80i$, $J$ is both residues at once. For $T>0$ they almost agree. Make $T$ negative: $I$ becomes almost zero and $J$ does not, because one had to close to the right. The line may be moved as long as it does not pass through a pole.
:::

## Reading the answer off the poles

::: example Example: two simple poles
**Given.** $F(s)=\dfrac{s+3}{(s+1)(s+2)}$.

**Step 1.** The residue at $-1$: $\ \dfrac{-1+3}{-1+2}e^{-t}=2e^{-t}$.

**Step 2.** The residue at $-2$: $\ \dfrac{-2+3}{-2+1}e^{-2t}=-e^{-2t}$.

**Answer:** $\boxed{f(t)=2e^{-t}-e^{-2t}}$. Check: $f(0)=1$, and $sF(s)\to1$ as $s\to\infty$.
:::

The general rule: a simple pole $a$ gives $ce^{at}$, a pole of order $m$ gives $e^{at}$ times a polynomial in $t$ of degree $m-1$. A pair of conjugate poles $\sigma\pm i\omega$ adds up to $e^{\sigma t}\cos(\omega t+\varphi)$ with some factor.

| Where the pole is | What its term does |
|---|---|
| left of the imaginary axis | decays |
| on the axis, simple | oscillates or stays constant |
| on the axis, multiple | grows as a power of $t$ |
| right of the axis | grows exponentially |

::: try A pole and its response
Drag $p$. The graph on the right is the response $e^{\sigma t}\cos\omega t$ of this pair of poles. To the left the response dies out faster, upward it oscillates more often. Cross the imaginary axis, and it starts to grow.
:::

::: guess Stability at a glance
A fraction $F(s)$ with polynomials above and below is given. How can you tell whether $f(t)$ decays without computing it?
---
Check that all the poles lie strictly to the left of the imaginary axis. Residues affect the sizes of the terms, but the fate of each is decided only by the position of its pole.
:::

## When there are no poles

$F(s)=\dfrac1{\sqrt s}$ has a branch point instead of a pole. The cut goes along the negative half-axis, and the contour closed to the left goes around it, as in the keyhole (lesson {{clever-contours}}).

::: example Example: a root
**Given.** $F(s)=\dfrac1{\sqrt s}$, $t>0$.

**Step 1.** On the upper edge of the cut $s=-x$, $\sqrt s=i\sqrt x$, on the lower one $-i\sqrt x$. The contributions of the edges add up:
$$f(t)=\frac1\pi\int_0^\infty\frac{e^{-xt}}{\sqrt x}\,dx.$$

**Step 2.** The substitution $x=\frac{u^2}t$ gives $\dfrac2{\pi\sqrt t}\displaystyle\int_0^\infty e^{-u^2}du=\dfrac2{\pi\sqrt t}\cdot\dfrac{\sqrt\pi}2$.

**Answer:** $\boxed{f(t)=\dfrac1{\sqrt{\pi t}}}$. This is how the surface of a thick wall cools: the decay is a power, without exponentials.
:::

::: try It pays to bend the line
The line is bent into a parabola that goes left around the cut. By Cauchy's theorem the integral is the same, but $e^{Tz}$ vanishes at the ends, and only a short piece has to be computed. Programs for numerical inversion work on this idea (Talbot's contour).
:::

## Delay

The factor $e^{-sT}$ shifts everything to the right in time. For $t<T$ the exponent $s(t-T)$ contains a negative time, so we must close to the right, and the result is zero. After the moment $T$ everything is as usual, only with $t-T$ instead of $t$.

## Problems

::: input $F(s)=\dfrac1{(s+1)(s+2)}$. Find $f(\ln2)$.
wrong: The residue at $-2$ is negative, it must be subtracted.
wrong: That is only the term of the pole $-1$.
hint: $f(t)=e^{-t}-e^{-2t}$.

$\dfrac12-\dfrac14=\dfrac14$. This is the largest value of $f$.
:::

::: input $F(s)=\dfrac1{(s+1)^3}$. Find $f(2)$.
wrong: Do not forget $\frac1{2!}$: $\ f=\frac{t^2}2e^{-t}$.
wrong: A pole of order three gives another factor $\frac{t^2}2$.
hint: The coefficient of $(s+1)^2$ in the series of $e^{st}$ around $-1$.

$\dfrac{2^2}2e^{-2}\approx0.271$.
:::

::: input $F(s)=\dfrac1{(s^2+1)^2}$: an oscillating system is pushed at its own frequency. Find $f(\pi)$.
wrong: $\sin\pi=0$, but there is also the term $-t\cos t$.
wrong: $-\pi\cos\pi=+\pi$.
hint: $f(t)=\dfrac{\sin t-t\cos t}2$.

The poles $\pm i$ are double, so a factor $t$ appears: this is resonance, the swing grows.
:::

::: input $F(s)=\dfrac{e^{-3s}}{s}$. What is $f(5)$?
wrong: It is zero before the moment $3$, and $5>3$.
wrong: That is the time since the step was switched on. The step has not grown since then.
hint: A unit step switched on at the moment $3$.

$f(t)=0$ for $t<3$ and $1$ afterwards.
:::

::: input $F(s)=\dfrac1{\sqrt s}$. Find $f\!\left(\dfrac4\pi\right)$.
wrong: Substitute into $\frac1{\sqrt{\pi t}}$: under the root there is $\pi\cdot\frac4\pi$.
wrong: Do not forget the root.
hint: $f(t)=\dfrac1{\sqrt{\pi t}}$.

$\dfrac1{\sqrt4}=\dfrac12$.
:::

::: quiz The poles of $F$ are $-0.1$ and $-5\pm20i$. What does $f(t)$ look like?
- [ ] Long fast oscillations :: The oscillations die out as $e^{-5t}$, almost nothing is left of them after a second.
- [x] A short tremor, then a slow decay :: The fast pair disappears first, the pole $-0.1$ lives for tens of seconds.
- [ ] A fast decay without oscillations :: The pole $-0.1$ is close to the axis, it decays slowly.
:::

::: quiz Why is the contour closed to the right for $t<0$?
- [x] $e^{st}$ is small there :: For $t<0$ and a large positive $\operatorname{Re}s$ the exponent goes to $-\infty$.
- [ ] There are no poles there :: That follows from the choice of the line. We may close there because the arc vanishes.
- [ ] Either way will do :: When closing to the left the arc makes an enormous contribution.
:::

::: do Tune the damping
Choose the pole $p$ so that during the time $\pi$ the oscillation makes a whole number of periods and weakens by a factor of $e$. $A$ shows what has become of $e^{pt}$ by the moment $\pi$. It is convenient to type exact numbers into the row.
:::
