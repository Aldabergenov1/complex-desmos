title: Antiderivatives
stage: The integral
short: The chain of an integral is the image of the contour
book: 8.6.1–8.6.2, 8.7–8.8, 8.10.2
terms: antiderivative

In lesson {{integral}} we assembled an integral from the arrows $f\,\Delta z$. If $f$ has an antiderivative, there is nothing to add up: the broken line is already drawn, it is the image of the contour. It shows at once when the path matters and when it does not.

## The main picture

Let $F'=f$. A derivative is an amplitwist (lesson {{derivative}}): the map $F$ turns a small arrow $\Delta z$ into the arrow $f(z)\,\Delta z$. But these are exactly the arrows that the integral adds up.

So if we map the contour $\gamma$ by the function $F$, its small chords become the terms of the integral, already attached to one another.

::: def The fundamental theorem
If $F'=f$ on a contour $\gamma$ from $a$ to $b$, then the broken line of the integral is the image $F(\gamma)$, and
$$\int_\gamma f(z)\,dz=F(b)-F(a).$$
:::

The integral is the arrow from the start of the image to its end. For a closed contour the start and the end coincide, and the result is zero.

::: try Two panels, one curve
The Integral panel is open now: a broken line of 32 steps. Switch to Image: this is $F(\gamma)$. The shape is the same, only shifted, because the broken line starts at zero and the image at $F(a)$. Change the contour and compare again.
:::

## A power on an arc

Take $f=z^m$ and an arc of the unit circle. The steps $\Delta z$ have length $\varepsilon$ and turn by $\varepsilon$ each time. Multiplication by $z^m$ adds a turn of $m\varepsilon$. In the broken line all links are equal, and the angle between neighbors is $(m+1)\varepsilon$. This is an arc of a circle of radius

$$\frac{\varepsilon}{(m+1)\varepsilon}=\frac1{m+1}.$$

This is how the formula $\int z^m\,dz=\dfrac{z^{m+1}}{m+1}$ becomes visible: both the exponent and the divisor.

::: guess What happens as $m\to-1$
Decrease $m$ from $2$ to $-1$. The radius of the arc $\frac1{m+1}$ grows. What does the broken line become at the very moment $m=-1$?
---
A straight line. The turn of the links $(m+1)\varepsilon$ is zero, and all the arrows point up. That is why $\frac1z$ gives a logarithm instead of a power, and a full turn does not close up and gives $2\pi i$.
:::

::: try The arc straightens
Move the slider $m$ toward $-1$. The broken line in the Integral panel unbends, becomes vertical at $m=-1$, and then bends the other way.
:::

## When an antiderivative exists

There are three statements, and each follows from any other (in a connected region):

- $f$ has an antiderivative;
- the integral of $f$ depends only on the end points of the path;
- the integral of $f$ over every closed contour is zero.

We have already obtained the second from the first. The second and the third are equivalent: two paths with common ends together make a closed contour. It remains to get the first from the second.

::: more How to build an antiderivative
Fix a point $a$ and set $F(z)=\int_a^zf(\zeta)\,d\zeta$. Nothing depends on the path, so the definition is legitimate. Move by a small $h$: the path can be extended by a straight segment, and

$$F(z+h)-F(z)=\int_z^{z+h}f(\zeta)\,d\zeta=f(z)\,h+o(|h|).$$

This means exactly that $F'(z)=f(z)$.
:::

A continuous real function always has an antiderivative. A complex one does not: the derivative of an analytic function is analytic itself (lesson {{cauchy-formula}}), so a non-analytic $f$ cannot have an antiderivative. $\bar z$ has none, and lesson {{integral}} showed two different answers along two paths.

::: def Morera's theorem
If $f$ is continuous and its integral over every closed contour in a region is zero, then $f$ is analytic there.
:::

The reason is the same: the antiderivative $F$ exists and is analytic, and $f$ is its derivative.

## The logarithm as an integral

$\frac1z$ has the antiderivative $\ln z$ in any region where one cannot go around zero. On the whole plane without zero there is no single antiderivative, but the integral along a path still has a clear meaning. A small step consists of a radial step $dr$ and a step across $r\,d\varphi$, and

$$\frac{dz}z=\frac{dr}r+i\,d\varphi.$$

::: def The logarithm along a path
$$\int_\gamma\frac{dz}z=\ln\left|\frac ba\right|+i\cdot(\text{accumulated angle}).$$
:::

The branches of the logarithm got a simple meaning: they correspond to paths that went around zero a different number of times.

::: try The angle accumulates
The point moves away along a spiral. Move $T$: the imaginary part of $I$ grows together with the angle and does not stop at $2\pi$, the real part is $\ln|b|=0.06\,T$. The broken line is straight because on such a spiral $\frac{dz}z$ always points the same way.
:::

## What it gives to real analysis

::: example Example: two integrations by parts in one line
**Given.** $\displaystyle\int_0^\pi e^x\cos x\,dx$.

**Step 1.** $e^x\cos x=\operatorname{Re}e^{(1+i)x}$.

**Step 2.** The antiderivative is $\dfrac{e^{(1+i)x}}{1+i}$, so $\displaystyle\int_0^\pi e^{(1+i)x}dx=\frac{e^{\pi}e^{i\pi}-1}{1+i}=-\frac{(e^\pi+1)(1-i)}2$.

**Step 3.** Take the real part.

**Answer:** $\boxed{-\dfrac{e^\pi+1}2}$. The imaginary part immediately gives $\int_0^\pi e^x\sin x\,dx$ as well.
:::

## Problems

::: input Compute $\displaystyle\int_1^i\frac{dz}{z^2}$ along any path that avoids zero.
wrong: The antiderivative is $-\frac1z$, check the order: end minus start.
wrong: $-\frac1i=i$.
hint: $F=-\dfrac1z$.

$-\frac1i+1=i+1$. You may pass zero on either side: the antiderivative of $\frac1{z^2}$ is single-valued.
:::

::: input Compute $\displaystyle\int_0^iz\,e^{z^2}dz$.
wrong: $i^2=-1$, the exponent becomes $-1$.
wrong: The factor $\frac12$ is lost.
hint: $\left(\frac12e^{z^2}\right)'=ze^{z^2}$.

$\frac12\left(e^{-1}-e^0\right)\approx-0.316$.
:::

::: input A path goes from $1$ to $i$ and on the way makes one extra counterclockwise turn around zero. What is $\displaystyle\int\frac{dz}z$?
wrong: That is the short path, without the extra turn.
wrong: Besides the turn there is a quarter of a circle from $1$ to $i$.
hint: The distance to zero is the same at the start and at the end. How much angle was accumulated?

$2\pi+\frac\pi2=\frac{5\pi}2$, multiplied by $i$.
:::

::: input Find $\displaystyle\int_0^\pi e^x\sin x\,dx$.
wrong: That is the integral with the cosine.
wrong: $e^{i\pi}=-1$, so the numerator is $-e^\pi-1$.
hint: The imaginary part of the same expression as in the example.

$\operatorname{Im}\left(-\dfrac{(e^\pi+1)(1-i)}2\right)=\dfrac{e^\pi+1}2\approx12.07$.
:::

::: input Find the antiderivative of $z\cos z$ that is zero at the point $0$.
wrong: Its derivative is $\sin z+z\cos z$. The extra sine must be removed.
wrong: The derivative is right, but the value at zero is $1$.
hint: By parts, as in ordinary calculus.

$(z\sin z+\cos z)'=\sin z+z\cos z-\sin z=z\cos z$, the constant is $-1$.
:::

::: quiz Which function has an antiderivative on the whole plane without zero?
- [ ] $\dfrac1z$ :: Its integral over a circle around zero is $2\pi i$.
- [x] $\dfrac1{z^3}$ :: It is $-\frac1{2z^2}$, a single-valued function.
- [ ] $\bar z$ :: It is not analytic and has no antiderivative in any region.
:::

::: quiz We integrate $z^2$ along an arc of the unit circle. What is the radius of the arc that the broken line of the integral follows?
- [ ] $1$ :: That would be the case for a constant function.
- [x] $\dfrac13$ :: It is the image under $\frac{z^3}3$. Angles are tripled as well.
- [ ] $3$ :: The radius is $\frac1{m+1}$, not $m+1$.
:::

::: do Choose where the path ends
Move the end $b$ so that the integral becomes $-1$. Solve the equation on paper first.
:::
