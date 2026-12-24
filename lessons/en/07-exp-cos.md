title: The exponential and the cosine
stage: The plane and functions
short: Rays, spirals, ellipses and hyperbolas
book: 2.4, 2.5

The real cosine never exceeds one. The complex one does: $\cos i\approx1.54$. To see where this comes from, we first take apart the exponential, which in lesson {{mappings}} rolled a strip into circles and rays, and then build the cosine from it.

## The exponential as many small steps

A bank adds interest $n$ times, each time multiplying by $1+\frac xn$. As $n\to\infty$ the result is $e^x$. The same definition works for complex numbers:

$$e^z=\lim_{n\to\infty}\left(1+\frac zn\right)^n.$$

Take $z=x+iy$ and a large $n$. The number $1+\frac zn$ is almost one. Multiplying by it stretches by about $1+\frac xn$ and turns by about the angle $\frac yn$. Repeat $n$ times: the stretches give $\left(1+\frac xn\right)^n\to e^x$, and the turns add up to $y$.

::: def The geometry of the exponential
$$e^{x+iy}=e^x\cdot e^{iy}.$$
The point $e^z$ lies at distance $e^x$ from zero at angle $y$.
:::

::: try Six steps instead of infinity
The broken line shows the powers of $1+\frac p6$. It comes close to $w=e^p$ although there are only six steps. Move $p$ up: the angle of $w$ grows. Move it right: the distance grows. If you want more accuracy, change six to $12$ in the definition of $q$ and add the missing powers.
:::

The rule $e^{a+b}=e^ae^b$ is visible too: angles add, distances multiply.

## Where lines go

- A vertical line becomes a circle: the angle grows, the distance stays.
- A horizontal line becomes a ray: the distance grows, the angle stays.
- A slanted line gives the spiral from lesson {{euler}}, where both grow steadily.

::: guess A small square
Take a tiny square in the $z$ plane with sides along the axes. What does the exponential turn it into?
---
Almost a square. A vertical side of length $\varepsilon$ becomes an arc of length $e^x\varepsilon$, a horizontal one becomes a piece of a ray of about the same length, and a ray is perpendicular to a circle. Lesson {{derivative}} explains why all good functions behave this way.
:::

::: try A slanted line becomes a spiral
$\gamma$ crosses the horizontal line $\sigma$ at some angle. The image of $\gamma$ is a spiral, the image of $\sigma$ is a ray, and they cross at the same angle. Turn $\gamma$ by its ends and compare.
:::

## Cosine and sine of a complex argument

Take Euler's formulas as the definition for every $z$:

$$\cos z=\frac{e^{iz}+e^{-iz}}2,\qquad\sin z=\frac{e^{iz}-e^{-iz}}{2i}.$$

All the school identities survive: $\cos^2z+\sin^2z=e^{iz}e^{-iz}=1$, and the addition formulas are the same. The period is still $2\pi$.

::: def On the imaginary axis the cosine grows
$$\cos(iy)=\frac{e^{-y}+e^{y}}2=\cosh y,\qquad\sin(iy)=i\sinh y.$$
The complex cosine is not bounded. The hyperbolic functions are the same cosine and sine, only turned by $90^\circ$.
:::

::: example Example: solve $\cos z=2$
**Given.** Find $z$ with $\cos z=2$.

**Step 1.** Let $u=e^{iz}$. Then $u+\frac1u=4$, that is $u^2-4u+1=0$, $u=2\pm\sqrt3$.

**Step 2.** $iz=\ln(2\pm\sqrt3)+2\pi ik$. Note that $\ln(2-\sqrt3)=-\ln(2+\sqrt3)$.

**Answer:** $\boxed{z=2\pi k\pm i\ln(2+\sqrt3)}$, where $\ln(2+\sqrt3)\approx1.317$.
:::

The zeros of the sine, however, are only the real numbers $\pi k$: $e^{iz}=e^{-iz}$ gives $e^{2iz}=1$, that is $2iz=2\pi ik$.

## Ellipses and hyperbolas

Let $z$ move along a horizontal line, $z=t-ic$. Then $\frac12e^{iz}$ turns counterclockwise on a circle of radius $\frac12e^{c}$, and $\frac12e^{-iz}$ turns clockwise on a circle of radius $\frac12e^{-c}$. The cosine is the sum of two opposite rotations.

::: def Images of lines under the cosine
From $\cos(x+iy)=\cos x\cosh y-i\sin x\sinh y$:

- the line $\operatorname{Im}z=y$ goes to an ellipse with semi-axes $\cosh y$ and $|\sinh y|$;
- the line $\operatorname{Re}z=x$ goes to a branch of a hyperbola with semi-axes $|\cos x|$ and $|\sin x|$.

All these curves share the same foci: $\pm1$.
:::

For the ellipse the distance from the center to a focus is $\sqrt{\cosh^2y-\sinh^2y}=1$, for the hyperbola it is $\sqrt{\cos^2x+\sin^2x}=1$.

::: try Common foci
$\gamma$ gives an ellipse and $\sigma$ a hyperbola. Decrease $c$ to zero: the ellipse flattens into the segment $[-1,1]$, and what remains is the ordinary real cosine running back and forth. The curves always cross at a right angle.
:::

The right angle can be explained without calculation. A ray of light from one focus is reflected by an ellipse to the other focus, and by a hyperbola as if it came from the other focus. For that the tangents at the common point must be perpendicular.

## Problems

::: input Compute $\cos i$, with three digits or as a formula.
wrong: That is the cosine of the real number one. An imaginary argument gives a hyperbolic cosine.
hint: $\cos(iy)=\dfrac{e^y+e^{-y}}2$.

$\dfrac{e+e^{-1}}2\approx1.543$. It is greater than one, which is normal for the complex cosine.
:::

::: input What is the smallest nonzero period of $e^{2z}$ in the upper half-plane?
wrong: That is the period of $e^z$. Here $z$ is multiplied by $2$.
wrong: The period is purely imaginary: $e^{2\pi}\ne1$.
hint: $2\cdot T=2\pi i$.

$e^{2(z+\pi i)}=e^{2z}e^{2\pi i}=e^{2z}$.
:::

::: input The cosine maps the line $\operatorname{Im}z=\ln2$ to an ellipse. What is its semi-major axis?
wrong: That is the semi-minor axis, $\sinh\ln2$.
wrong: You need $\cosh(\ln2)$, the average of $2$ and $\frac12$.
hint: $\cosh y=\dfrac{e^y+e^{-y}}2$.

$\dfrac{2+\frac12}2=\dfrac54$. Check the foci: $\left(\frac54\right)^2-\left(\frac34\right)^2=1$.
:::

::: input Solve $\sin z=2i$ and enter the root on the imaginary axis.
wrong: Substitute: $\sin2\approx0.91$.
wrong: That is a root of $\cos z=2$.
hint: $\sin(iy)=i\sinh y$, so $\sinh y=2$.

$e^y-e^{-y}=4$, so $e^y=2+\sqrt5$, $y\approx1.444$.
:::

::: quiz Where does the cosine send the line $\operatorname{Re}z=\dfrac\pi2$?
- [ ] To an ellipse :: Ellipses come from horizontal lines.
- [ ] To the segment $[-1,1]$ :: That is the image of the real axis.
- [x] To the imaginary axis :: $\cos\left(\frac\pi2+iy\right)=-i\sinh y$. The hyperbola with semi-axis $\cos\frac\pi2=0$ straightened out.
:::

::: quiz Why is $|\sin z|\le1$ false on the plane although $\sin^2z+\cos^2z=1$?
- [x] Squares of complex numbers can be negative :: On the imaginary axis $\sin^2$ is negative and $\cos^2$ is greater than one, and the sum is still $1$.
- [ ] The identity fails for complex $z$ :: It holds: $e^{iz}e^{-iz}=1$.
- [ ] The sine is not defined off the real axis :: It is defined everywhere by the formula with exponentials.
:::

::: do Fit a line to an ellipse
Move the horizontal line so that its image passes through the point $2$.
:::
