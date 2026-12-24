title: The Laplace transform
stage: Laplace and control
short: How a derivative turns into multiplication
terms: convolution

A weight on a spring, a circuit with a capacitor and the drive of a robot are described by linear differential equations. There is a way to solve them without ever guessing the form of the solution: turn a function of time into a function of a complex variable, solve an ordinary equation with fractions, and return. One integral shows why it works.

## Definition

::: def The Laplace transform
$$F(s)=\int_0^\infty f(t)\,e^{-st}\,dt.$$
The function $f$ is given for $t\ge0$, the variable $s=\sigma+i\omega$ is complex.
:::

The factor $e^{-st}$ does two things at once: it damps $f$ with strength $\sigma$ and rotates it with frequency $\omega$. Without damping, at $\sigma=0$, what remains is the Fourier transform from lesson {{fourier}}. In the calculator the argument of a function is called $z$, so the scenes have $z$ instead of $s$.

::: example Example: an exponential
**Given.** $f(t)=e^{at}$, where $a$ is any complex number.

**Step 1.** $\displaystyle\int_0^Re^{(a-s)t}\,dt=\frac{e^{(a-s)R}-1}{a-s}$.

**Step 2.** For $\operatorname{Re}s>\operatorname{Re}a$ the exponential in the numerator vanishes as $R\to\infty$.

**Answer:** $\boxed{F(s)=\dfrac1{s-a}}$
:::

::: try An integral as a spiral
Here $p$ is $s$, and the broken line adds up the pieces $f(t)e^{-pt}dt$. It winds around the point $\frac1{p-a}$. Move $p$ to the left: the spiral settles more and more slowly, and to the left of $a$ it flies off to infinity.
:::

## Where the integral converges

If $|f(t)|\le Ce^{\alpha t}$, the integral converges for $\operatorname{Re}s>\alpha$. So the region of convergence is always a right half-plane, and $F$ is analytic there.

But the answer $\frac1{s-a}$ makes sense farther left too: this is analytic continuation (lesson {{continuation}}). From now on we use the continuation on the whole plane, and the most interesting things happen on the left, near the poles.

::: guess A function without a transform
Which function has no Laplace transform for any $s$?
---
For example, $e^{t^2}$. It grows faster than any exponential, and $e^{-st}$ cannot damp it.
:::

## Table

Cosine and sine come from the exponential: $\cos\omega t=\frac{e^{i\omega t}+e^{-i\omega t}}2$.

| $f(t)$ | $F(s)$ | Poles |
|---|---|---|
| $1$ | $\dfrac1s$ | $0$ |
| $e^{at}$ | $\dfrac1{s-a}$ | $a$ |
| $t^n$ | $\dfrac{n!}{s^{n+1}}$ | $0$, order $n+1$ |
| $\cos\omega t$ | $\dfrac s{s^2+\omega^2}$ | $\pm i\omega$ |
| $\sin\omega t$ | $\dfrac\omega{s^2+\omega^2}$ | $\pm i\omega$ |
| $e^{at}f(t)$ | $F(s-a)$ | shifted by $a$ |
| $tf(t)$ | $-F'(s)$ | the order is $1$ higher |
| $f(t-T)$, a delay | $e^{-sT}F(s)$ | the same |

Look at the third column. Decay, growth and the frequency of oscillation are read off the poles, the formula for $f$ itself is not needed.

::: try The relief of a transform
This is the transform of $e^{-t}\cos2t$. Two volcanoes stand over the poles $-1\pm2i$: the real part tells about the decay $e^{-t}$, the imaginary part about the frequency $2$. The zero at $-1$ is responsible for the formula having a cosine and not a sine.
:::

## The derivative

::: def The derivative rule
$$f'(t)\ \longmapsto\ sF(s)-f(0),\qquad f''(t)\ \longmapsto\ s^2F(s)-sf(0)-f'(0).$$
:::

The proof takes one line, by parts: $\int_0^\infty f'e^{-st}dt=\left[fe^{-st}\right]_0^\infty+s\int_0^\infty fe^{-st}dt$. Differentiation became multiplication by $s$, and the initial conditions entered the equation by themselves.

::: example Example: an equation turns into a fraction
**Given.** $y''+2y'+5y=0$, $\ y(0)=1$, $\ y'(0)=-1$.

**Step 1.** Transform: $\ s^2Y-s+1+2(sY-1)+5Y=0$.

**Step 2.** $Y=\dfrac{s+1}{s^2+2s+5}=\dfrac{s+1}{(s+1)^2+4}$.

**Step 3.** By the table this is a shifted cosine.

**Answer:** $\boxed{y=e^{-t}\cos2t}$
:::

The denominator $s^2+2s+5$ is the characteristic polynomial of the equation. Its roots became the poles.

::: try The solution as a graph
$\gamma$ is the graph of $y(t)=e^{-kt}\cos wt$, time runs to the right. On the left the poles $-k\pm iw$ are marked on the same plane. Set $k=0$: the poles come to the imaginary axis, and the oscillations stop decaying.
:::

## Convolution

If the input of a system is $u(t)$ and its response to a short kick is $g(t)$, then the output is made of the responses to all past kicks:

$$y(t)=\int_0^tg(t-\tau)\,u(\tau)\,d\tau.$$

::: def The convolution theorem
A convolution of functions corresponds to a product of transforms: $Y(s)=G(s)U(s)$.
:::

::: more Why a product
Write $G(s)U(s)$ as a double integral over $\tau$ and $\theta$: $\iint g(\theta)u(\tau)e^{-s(\theta+\tau)}d\theta\,d\tau$. Collect the points where $\theta+\tau=t$. For every $t$ exactly $\int_0^tg(t-\tau)u(\tau)d\tau$ is left inside, and the factor $e^{-st}$ comes out. The same thing happens when power series are multiplied and exponents add up.
:::

The theory of linear systems rests on this: instead of an integral over the past it is enough to multiply two fractions. Lesson {{transfer}} continues.

## Problems

::: input Find the Laplace transform of $te^{-2t}$ (write the argument as $z$).
wrong: That is the transform of $e^{-2t}$. The factor $t$ raises the order of the pole.
wrong: The pole must be at $-2$: the function decays.
hint: $t\mapsto\dfrac1{s^2}$, then a shift.

Shift $\dfrac1{s^2}$ by $-2$.
:::

::: input Find $\displaystyle\int_0^\infty e^{-t}\sin t\,dt$.
wrong: $\frac1{s^2+1}$ at $s=1$.
wrong: The decay breaks the balance: the first half-wave of the sine outweighs the others.
hint: This is $F(1)$ for $f=\sin t$.

$F(s)=\dfrac1{s^2+1}$, $\ F(1)=\dfrac12$.
:::

::: input Solve in transforms: $y'+2y=6$, $y(0)=0$. What is $Y(s)$ (write the argument as $z$)?
wrong: The right-hand side is the constant $6$, its transform is $\frac6s$.
wrong: Check the numerator: it is $6$.
hint: $sY+2Y=\dfrac6s$.

$Y=\dfrac3s-\dfrac3{s+2}$, so $y=3-3e^{-2t}$.
:::

::: input To the right of which vertical line $\operatorname{Re}s=\alpha$ does the integral converge for $f(t)=e^{3t}\cos5t$?
wrong: The frequency does not affect convergence, $|\cos5t|\le1$.
wrong: The function grows, it must be damped with strength greater than $3$.
hint: The poles are at $3\pm5i$.

It is the real part of the rightmost pole.
:::

::: input The function $\sin t$ was switched on with a delay $\pi$: zero before the moment $\pi$, then $\sin(t-\pi)$. Find the value of its transform at $s=1$.
wrong: That is without the delay. Multiply by $e^{-sT}$.
wrong: A delay makes the transform smaller: the signal begins when $e^{-st}$ is already small.
hint: $e^{-\pi s}\cdot\dfrac1{s^2+1}$.

$\dfrac{e^{-\pi}}2\approx0.0216$.
:::

::: quiz Why is the region of convergence always a right half-plane and not, say, a disk?
- [x] Convergence depends only on $\operatorname{Re}s$ :: $|e^{-st}|=e^{-t\operatorname{Re}s}$, and the larger $\operatorname{Re}s$, the stronger the damping.
- [ ] The poles are always to the left of zero :: Not always: $e^{3t}$ has a pole at $3$.
- [ ] By convention :: It follows from the estimate of the modulus.
:::

::: quiz $F(s)$ has poles at $-1$ and at $-4\pm3i$ (a pair). What can be said about $f(t)$ for large $t$?
- [ ] It oscillates with frequency $3$ :: The oscillations die out as $e^{-4t}$, much faster.
- [x] It decays as $e^{-t}$ :: The term of the rightmost pole lives longest.
- [ ] It tends to a constant :: That needs a pole at zero.
:::

::: do Find the point
$I$ is the transform of $e^{-t}$ at the point $p$. Find the $p$ for which it equals $\frac{1-i}2$. The point will turn out to be on the imaginary axis, and lesson {{transfer}} explains why this matters.
:::
