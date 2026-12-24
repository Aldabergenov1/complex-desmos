title: Euler's formula and spirals
stage: The plane and functions
short: An exponent as a rotation
book: 1.2, 1.3.2, 1.3.4

What could "multiply $e$ by itself $i$ times" mean? Literally nothing. So start from the property that matters most for the exponential: it equals its own derivative.

## The motion behind $e^{it}$

The function $e^{kt}$ is the only one with $Z'=kZ$ and $Z(0)=1$. Demand the same for $k=i$:

$$Z'(t)=i\,Z(t),\qquad Z(0)=1.$$

Let $t$ be time and $Z(t)$ the position of a point in the plane. Then $Z'$ is its velocity. The condition reads: **the velocity is always the position turned by $90^\circ$**.

::: guess Where will the point run
The point stands at $1$. Its velocity is always perpendicular to the arrow drawn to it from zero and has the same length as that arrow. What line does it draw, and when does it return?
---
The unit circle. Moving across the arrow does not change its length, so the distance to zero stays $1$, and so does the speed. The circle has length $2\pi$, so one trip takes time $2\pi$.
:::

In time $\varphi$ the point covers an arc of length $\varphi$, that is, it turns by the angle $\varphi$. This is Euler's formula: $e^{i\varphi}=\cos\varphi+i\sin\varphi$.

## The same formula from hinged rods

Take the series $e^{x}=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\dots$ and imagine its terms as rods joined into one line. For $x=i\varphi$ the rods have the same lengths, but each is turned by $90^\circ$ relative to the previous one, because of the extra factor $i$. The straight line folds into a square spiral.

::: try The spiral lands on the circle
Every rod is one term of the series, and the point $w$ is $e^{ia}$. Change $a$: the spiral grows and shrinks, but it always ends at the point $w$ on the circle. Pull the slider almost to the end, to $a\approx3.14$, and it arrives at $-1$. This is $e^{i\pi}=-1$.
:::

## Cosine and sine as halves of an exponential

The points $e^{i\varphi}$ and $e^{-i\varphi}$ are symmetric about the real axis. Their midpoint lies on the axis at $\cos\varphi$, and half of their difference is $i\sin\varphi$:

$$\cos\varphi=\frac{e^{i\varphi}+e^{-i\varphi}}2,\qquad\sin\varphi=\frac{e^{i\varphi}-e^{-i\varphi}}{2i}.$$

Now trigonometry becomes algebra. Every complex equation states two real facts at once.

::: example Example: cosine and sine of a triple angle
**Given.** Express $\cos3\varphi$ and $\sin3\varphi$ through $C=\cos\varphi$, $S=\sin\varphi$.

**Step 1.** $e^{3i\varphi}=(C+iS)^3=C^3+3iC^2S-3CS^2-iS^3$.

**Step 2.** Real parts: $\cos3\varphi=C^3-3CS^2=4C^3-3C$.

**Step 3.** Imaginary parts: $\sin3\varphi=3C^2S-S^3=3S-4S^3$.

**Answer:** $\boxed{4C^3-3C}$ and $\boxed{3S-4S^3}$, both formulas in one step.
:::

::: example Example: lower a power
**Given.** Write $\cos^4\varphi$ through cosines of multiple angles.

**Step 1.** $2^4\cos^4\varphi=\left(e^{i\varphi}+e^{-i\varphi}\right)^4$. By the binomial formula this is $\left(e^{4i\varphi}+e^{-4i\varphi}\right)+4\left(e^{2i\varphi}+e^{-2i\varphi}\right)+6$.

**Step 2.** Each bracket is twice a cosine: $2\cos4\varphi+8\cos2\varphi+6$.

**Answer:** $\boxed{\tfrac18\left(\cos4\varphi+4\cos2\varphi+3\right)}$. This form is convenient to integrate.
:::

## A spiral: growth and rotation together

Combine both motions: $Z(t)=e^{at}e^{ibt}=e^{(a+ib)t}$. The factor $e^{ibt}$ turns the point with angular speed $b$, the factor $e^{at}$ stretches the arrow.

::: def Velocity on the spiral
$$Z'=(a+ib)Z.$$
To get the velocity, turn the arrow $Z$ by the angle $\arg(a+ib)$ and stretch it by $|a+ib|$. The angle is the same at every point, so the spiral crosses all rays from zero at a constant angle.
:::

::: try The arrow and the velocity
Move the time $T$. The angle between $Z$ and the velocity does not change, and the speed grows together with $Z$. Set $a=0$: the velocity becomes perpendicular and the spiral turns into a circle. Make $a$ negative.
:::

Each further derivative is one more multiplication by $a+ib$. So a derivative of any order comes down to raising a number to a power, even the hundredth, which in real calculus one would be afraid to start.

::: example Example: the hundredth derivative
**Given.** Find the hundredth derivative of $e^x\sin x$.

**Step 1.** $e^x\sin x=\operatorname{Im}e^{(1+i)x}$.

**Step 2.** The hundredth derivative of $e^{(1+i)x}$ is $(1+i)^{100}e^{(1+i)x}$.

**Step 3.** $1+i=\sqrt2\,e^{i\pi/4}$, so $(1+i)^{100}=2^{50}e^{25\pi i}=-2^{50}$.

**Answer:** $\boxed{-2^{50}\,e^x\sin x}$
:::

The same idea works for integrals: the antiderivative of $e^{(a+ib)t}$ is $\frac{1}{a+ib}e^{(a+ib)t}$, and $\int e^{at}\cos bt\,dt$ needs no integration by parts.

## Problems

::: input Compute $(\cos10^\circ+i\sin10^\circ)^9$.
wrong: The angle is multiplied by $9$ and equals $90^\circ$, the direction of $i$.
hint: This is $\left(e^{i\pi/18}\right)^9$.

$e^{i\pi/2}=i$.
:::

::: input A point moves by the law $Z(t)=e^{(3+4i)t}$. What is its speed at $t=0$?
wrong: The squares add up: $3$ and $4$ are the legs.
wrong: That is only the speed of moving away from zero. The point also rotates.
hint: $|Z'(0)|=|(3+4i)Z(0)|$.

$|3+4i|\cdot|1|=5$.
:::

::: input What is the tenth derivative of $e^x\sin x$ at $0$?
wrong: The sine vanishes at zero, but differentiation mixed it with the cosine.
wrong: Check: $(1+i)^2=2i$, and $(2i)^5=32\,i^5=32i$.
hint: $\operatorname{Im}(1+i)^{10}$.

$(1+i)^{10}=(2i)^5=32i$, the imaginary part is $32$.
:::

::: input Find $\displaystyle\int_0^{\infty}e^{-x}\cos2x\,dx$.
wrong: That is the imaginary part, which belongs to the integral with $\sin2x$.
wrong: That would be the answer without the cosine.
hint: The real part of $\displaystyle\int_0^\infty e^{(-1+2i)x}dx=\dfrac{1}{1-2i}$.

$\dfrac1{1-2i}=\dfrac{1+2i}5$. As a bonus, $\int_0^\infty e^{-x}\sin2x\,dx=\frac25$.
:::

::: quiz When does the point $e^{(a+ib)t}$ spiral into zero as $t\to\infty$?
- [ ] $b<0$ :: The sign of $b$ sets only the direction of rotation.
- [x] $a<0$ :: The distance to zero is $e^{at}$, and it decreases for $a<0$.
- [ ] $a<0$ and $b<0$ :: The first condition is enough, and $b$ can be anything.
:::

::: do Hit the point $-2$ with a spiral
The point starts at $1$ and must arrive at $-2$ in time $2\pi$. Find $c$. You may type it as a formula: the real part is responsible for the distance, the imaginary part for the angle.
:::
