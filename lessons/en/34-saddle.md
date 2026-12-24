title: The saddle point method
stage: Residues
short: How to compute an integral by looking at one point
terms: saddle; Stirling's formula; Airy function

The number $100!$ has one hundred and fifty-eight digits. There is no need to multiply: the contour integral for it is collected almost entirely near one point, and it is enough to see what happens there. This point is a saddle on the relief of a function, and the art of the method is to lead the contour through it in the right direction.

## An integral that eats itself

Compute

$$I=\int_{-\infty}^\infty e^{-x^2+6ix}\,dx.$$

On the real axis the modulus of the integrand reaches $1$, but the factor $e^{6ix}$ rotates quickly, and almost everything cancels. The answer is $\sqrt\pi\,e^{-9}\approx0.0002$. Looking for such a number by adding quantities of order one is a bad idea.

But the function is analytic, and the contour can be lifted (lesson {{cauchy-theorem}}). On the line $z=x+ih$ the modulus is $e^{-x^2+h^2-6h}$. At $h=3$ it is the smallest, and the rotation disappears at the same place: $-z^2+6iz=-x^2-9$. Only positive numbers are added.

::: try Lift the contour
At $h=0$ the path turns for a long time and returns almost to the start. Move $h$ up. The number $I$ does not change, while the largest modulus $M$ falls, and at $h=3$ the path becomes a straight segment: nothing superfluous.
:::

The point $3i$ differs from the others: $f'=0$ there. On the relief it is a mountain pass (lesson {{critical-points}}).

## Which way to cross the saddle

Write the integrand as $e^{\varphi(z)}$. Near a point $c$ where $\varphi'(c)=0$,

$$\varphi(z)\approx\varphi(c)+\tfrac12\varphi''(c)(z-c)^2.$$

In one direction through the saddle the modulus grows both ways, in the perpendicular one it falls. We must take the second: $\varphi''(c)(z-c)^2$ has to be real and negative. Then two things happen at once. The modulus decreases as fast as possible, so only a small piece near $c$ matters. And $\operatorname{Im}\varphi$ stands still along the path, so there is no rotation.

::: guess Why it is the same direction
The steepest descent of the modulus and a constant phase are different demands. Why does one path satisfy both?
---
$|e^\varphi|=e^{\operatorname{Re}\varphi}$, and the level lines of $\operatorname{Im}\varphi$ are perpendicular to the level lines of $\operatorname{Re}\varphi$ (lesson {{harmonic}}). To go across the level lines of $\operatorname{Re}\varphi$, that is, most steeply, means to go along a line $\operatorname{Im}\varphi=\text{const}$.
:::

::: try A saddle on the relief
The black line is the real axis, and along it zero is the lowest point. Along the imaginary axis it is the highest one: the contour $\gamma$ crosses the saddle over the ridge. Rotate the relief and find both directions. However the contour goes from the lower valley to the upper one, it cannot pass lower than this saddle.
:::

## The formula

Along the path of descent the integral $\int e^{-at^2/2}dt=\sqrt{\frac{2\pi}a}$ remains.

::: def The saddle point method
If the contour passes through a simple saddle $c$ in the direction of descent and $\lambda$ is large, then
$$\int_\gamma g(z)\,e^{\lambda\varphi(z)}\,dz\approx g(c)\,e^{\lambda\varphi(c)}\sqrt{\frac{2\pi}{-\lambda\varphi''(c)}}.$$
The sign of the root is chosen so that it points in the direction of motion along the contour. The relative error is of order $\frac1\lambda$.
:::

::: example Example: Stirling's formula
**Given.** $\dfrac1{n!}=\dfrac1{2\pi i}\displaystyle\oint\frac{e^z}{z^{n+1}}\,dz$ (lesson {{coefficients}}).

**Step 1.** $\dfrac{e^z}{z^n}=e^{\varphi}$ with $\varphi=z-n\ln z$, and $g=\dfrac1z$.

**Step 2.** $\varphi'=1-\dfrac nz=0$ at $c=n$. $\ \varphi''(c)=\dfrac n{c^2}=\dfrac1n>0$.

**Step 3.** Since $\varphi''>0$, the descent goes along the imaginary direction, and the circle $|z|=n$ is vertical at the point $n$. The root is $i\sqrt{2\pi n}$.

**Step 4.** $\dfrac1{n!}\approx\dfrac1{2\pi i}\cdot\dfrac1n\cdot\dfrac{e^n}{n^n}\cdot i\sqrt{2\pi n}=\dfrac{e^n}{n^n\sqrt{2\pi n}}$.

**Answer:** $\boxed{n!\approx\sqrt{2\pi n}\left(\frac ne\right)^n}$. For $n=10$ it gives $3\,598\,696$ instead of $3\,628\,800$, an error of $0.8\%$.
:::

## The rainbow and the Airy function

In 1838 Airy was looking for the brightness of light at the edge of a rainbow and arrived at the integral

$$\operatorname{Ai}(x)=\frac1{2\pi}\int_{-\infty}^\infty e^{i\left(z^3/3+xz\right)}dz.$$

The saddles are found from $z^2+x=0$. For $x>0$ they are imaginary, $\pm i\sqrt x$, and a path of descent goes through the upper one:

$$\operatorname{Ai}(x)\approx\frac{e^{-\frac23x^{3/2}}}{2\sqrt\pi\,x^{1/4}}.$$

For $x<0$ there are two saddles on the axis, $\pm\sqrt{|x|}$, their contributions are added with different phases, and oscillations appear. On one side of the edge of a rainbow it is dark, on the other alternating bands are seen. The transition between them is the merging of two saddles into one.

::: try A path through the Airy saddle
The contour comes from one valley and leaves into another. Move $h$: $I=\operatorname{Ai}(x)$ does not change, only the shape of the path does. It is straightest when the corner hits the saddle $s$. Compare $I$ with the approximation $A$ at $x=1$ and at $x=4$.
:::

## Problems

::: input Find the saddle of the function $\dfrac{e^{2z}}{z^6}$.
wrong: The factor $2$ in the exponent is differentiated too.
wrong: Upside down: $2=\dfrac6z$.
hint: $\varphi=2z-6\ln z$.

$\varphi'=2-\dfrac6z=0$ at $z=3$.
:::

::: input Where in the upper half-plane is the saddle of $e^{i\left(z^3/3+4z\right)}$?
wrong: A root has to be taken from $z^2=-4$.
wrong: That is the second saddle, it is in the lower half-plane.
hint: $z^2+4=0$.

$z=\pm2i$, the upper one is $2i$.
:::

::: input Find $\displaystyle\int_{-\infty}^\infty e^{-x^2}\cos2x\,dx$.
wrong: It would be so without the cosine.
wrong: The value at the saddle: $-i^2+2i\cdot i=-1$.
hint: Lift the contour of $e^{-z^2+2iz}$ to the saddle $z=i$.

On the line $z=x+i$ the function equals $e^{-x^2-1}$, the integral is $\dfrac{\sqrt\pi}e\approx0.652$.
:::

::: input At a saddle $\varphi''(c)=-2i$. At what angle to the real axis does the path of descent go? Answer in degrees, from $-90$ to $90$.
wrong: Check: $(e^{i\pi/4})^2=i$, and $-2i\cdot i=2>0$. This is an ascent.
wrong: $(i)^2=-1$ gives $2i$: the modulus does not change.
hint: We need $-2i\,e^{2i\theta}<0$.

$-2i\,e^{-i\pi/2}=-2i\cdot(-i)=-2$. The angle is $-45^\circ$.
:::

::: input Apply the method to $\dbinom{2n}n=\dfrac1{2\pi i}\displaystyle\oint\frac{(1+z)^{2n}}{z^{n+1}}dz$, the saddle is $z=1$. What does the formula give for $\dfrac{4^n}{\binom{2n}n}$ at $n=100$?
wrong: The width of the pass is of order $\frac1{\sqrt n}$, hence the root.
wrong: $\sqrt\pi$ is missing.
hint: $\varphi=2\ln(1+z)-\ln z$, $\ \varphi''(1)=\frac12$.

$\binom{2n}n\approx\dfrac1{2\pi}\cdot4^n\cdot\sqrt{\dfrac{4\pi}n}=\dfrac{4^n}{\sqrt{\pi n}}$. The exact ratio is $17.75$, the formula gives $17.72$.
:::

::: quiz Why is the contour led exactly through the saddle and not a little aside?
- [ ] The integral is different aside :: If there are no singular points between the contours, the integral is the same.
- [x] There the largest modulus on the contour is minimal, and there is nothing to cancel :: Aside the moduli are larger while the answer is the same, so large terms destroy each other.
- [ ] The function is zero at the saddle :: On the contrary, the contribution of the saddle is the answer.
:::

::: quiz For $x>0$ the Airy function decays quickly, for $x<0$ it oscillates. What has changed in the picture of saddles?
- [ ] The saddles have disappeared :: There are always two of them, except at $x=0$, where they have merged.
- [x] They have moved from the imaginary axis to the real one, and both work :: Two contributions with different phases give a cosine.
- [ ] The order of the saddle has become higher :: That is so only at $x=0$, where $\varphi''=0$.
:::

::: do Lead the path through the pass
Lift the contour to the saddle. Check yourself by the path of the integral: at the pass it becomes straight.
:::
