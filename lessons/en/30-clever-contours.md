title: A contour for the problem
stage: Residues
short: A sector, a keyhole and a turned ray
book: 9.3.3, 9.5
terms: Fresnel integrals; keyhole

A semicircle does not work for $\displaystyle\int_0^\infty\frac{dx}{1+x^3}$. The function is not even, and on the negative half-axis it has a pole at $-1$. So another contour is needed. It is always chosen by the same rule: the extra piece must either vanish or repeat the original integral with a known factor.

## A sector

On what other ray does $\frac1{1+z^3}$ behave as it does on the real axis? Where $z^3$ is again real and positive: at the angle $\frac{2\pi}3$. On this ray $z=e^{2\pi i/3}x$, so $z^3=x^3$ and $dz=e^{2\pi i/3}dx$. The integral is the same, only multiplied by $e^{2\pi i/3}$.

::: example Example: a sector for $1+x^3$
**Given.** $I=\displaystyle\int_0^\infty\frac{dx}{1+x^3}$.

**Step 1.** The contour goes along the axis from $0$ to $R$, along an arc to the ray at angle $\frac{2\pi}3$, and along the ray back to $0$. The arc vanishes as $R\to\infty$. The whole contour gives $I-e^{2\pi i/3}I$.

**Step 2.** There is one pole inside, $p=e^{i\pi/3}$. The residue is $\dfrac1{3p^2}=\dfrac p{3p^3}=-\dfrac p3$.

**Step 3.** $\left(1-e^{2\pi i/3}\right)I=-\dfrac{2\pi i}3e^{i\pi/3}$. Divide both sides by $-e^{i\pi/3}$: on the left $\left(e^{i\pi/3}-e^{-i\pi/3}\right)I=2i\sin\frac\pi3\cdot I$, on the right $\frac{2\pi i}3$.

**Answer:** $\boxed{\dfrac{\pi/3}{\sin(\pi/3)}=\dfrac{2\pi}{3\sqrt3}}$
:::

For any integer $n\ge2$ the argument is the same.

::: def The sector integral
$$\int_0^\infty\frac{dx}{1+x^n}=\frac{\pi/n}{\sin(\pi/n)}.$$
:::

::: guess A smaller angle
Why not take the ray at angle $\frac\pi3$? It is closer, and $z^3$ is real on it too.
---
Real but negative: $z^3=-x^3$. On that ray there is a different function, $\frac1{1-x^3}$, and the ray runs straight through a pole.
:::

::: try Three sides of a sector
$S$ is the whole contour, it does not depend on $R$. $I$ is the segment of the axis. Increase $R$: $I$ creeps toward the last row, which is the answer $\frac{2\pi}{3\sqrt3}\approx1.209$.
:::

## A keyhole

Now an integral with a fractional power:

$$I=\int_0^\infty\frac{x^{a-1}}{1+x}\,dx,\qquad0<a<1.$$

$z^{a-1}$ has a branch point at zero (lesson {{logarithm}}), so a cut cannot be avoided. Usually one tries to get the cut out of the way. Here we lay it right on the path of integration, along the positive half-axis, and it does all the work.

Count angles from $0$ to $2\pi$. On the upper edge of the cut we have $x^{a-1}$. On the lower edge the angle has grown by $2\pi$, and there we have $e^{2\pi i(a-1)}x^{a-1}=e^{2\pi ia}x^{a-1}$. The contour goes right along the upper edge, around the large circle, back along the lower edge, and around zero.

::: example Example: the edges do not cancel
**Given.** $I=\displaystyle\int_0^\infty\frac{x^{a-1}}{1+x}dx$.

**Step 1.** Both circles vanish: on the large one $|f|\approx R^{a-2}$ with length $2\pi R$, on the small one $|f|\approx r^{a-1}$ with length $2\pi r$.

**Step 2.** Together the edges give $\left(1-e^{2\pi ia}\right)I$.

**Step 3.** Inside is the pole $-1$. Its angle is $\pi$, the residue is $e^{\pi i(a-1)}=-e^{\pi ia}$.

**Step 4.** $\left(1-e^{2\pi ia}\right)I=-2\pi i\,e^{\pi ia}$. Divide by $-e^{\pi ia}$: $\ 2i\sin(\pi a)\,I=2\pi i$.

**Answer:** $\boxed{\dfrac\pi{\sin\pi a}}$. For $a=\frac12$ we get $\displaystyle\int_0^\infty\frac{dx}{\sqrt x\,(1+x)}=\pi$.
:::

::: try Assemble the keyhole
On the portrait the cut lies on the positive half-axis, and the colors on its two edges differ. That is why $\lambda$ and $\mu$ do not cancel each other. The last two rows agree for every $a$: there is one pole inside.
:::

## Turning a ray

The Fresnel integrals $\displaystyle\int_0^\infty\cos x^2\,dx$ and $\displaystyle\int_0^\infty\sin x^2\,dx$ are needed in optics. The functions under them do not decay, they only oscillate faster and faster. Take $e^{iz^2}$ at once and turn the ray by $45^\circ$. On it $z=e^{i\pi/4}x$, $z^2=ix^2$, and the oscillation becomes an honest decay: $e^{iz^2}=e^{-x^2}$.

::: example Example: the Fresnel integrals
**Given.** $\displaystyle\int_0^\infty e^{ix^2}dx$. It is known that $\displaystyle\int_0^\infty e^{-x^2}dx=\frac{\sqrt\pi}2$.

**Step 1.** Take a sector with angle $\frac\pi4$. $e^{iz^2}$ has no poles, so the integral over the whole contour is zero.

**Step 2.** The arc vanishes, which is proved like Jordan's lemma in lesson {{real-integrals}}.

**Step 3.** So the integral along the axis equals the integral along the ray: $e^{i\pi/4}\cdot\dfrac{\sqrt\pi}2$.

**Answer:** the real and imaginary parts are equal, both Fresnel integrals are $\boxed{\dfrac{\sqrt{2\pi}}4\approx0.627}$
:::

::: try Oscillation turns into decay
The broken line of the integral $J$ is open: it is almost straight and arrives quickly. Click the $\oint$ sign next to the row $I$. The same answer is collected along a spiral that circles its target for a long time.
:::

## A pole on the contour itself

If a simple pole stands in the way, go around it along a small semicircle. It gives half of a full turn.

::: def Half a residue
A small arc of angle $\theta$ around a simple pole $a$, traversed counterclockwise, gives $i\theta\operatorname{Res}_af$ in the limit. For a semicircle this is $\pi i\operatorname{Res}_af$.
:::

The reason is simple. Near the pole $f=\frac{c_{-1}}{z-a}+{}$a bounded part. The first term gives $c_{-1}\cdot i\theta$, the second vanishes together with the length of the arc. For a pole of order two this is no longer true: $\frac1{(z-a)^2}$ grows on a small arc.

## Problems

::: input Find $\displaystyle\int_0^\infty\frac{dx}{1+x^5}$.
wrong: That is only the numerator. Divide by $\sin\frac\pi5$.
wrong: The function is not even, there is nothing to double.
hint: A sector with angle $\dfrac{2\pi}5$.

$\dfrac{\pi/5}{\sin(\pi/5)}\approx1.069$.
:::

::: input Find $\displaystyle\int_0^\infty\frac{dx}{\sqrt[3]x\,(1+x)}$.
wrong: Find $a$ from $a-1=-\frac13$.
wrong: That is the answer for the square root.
hint: $a-1=-\dfrac13$, so $a=\dfrac23$.

$\dfrac\pi{\sin(2\pi/3)}=\dfrac{2\pi}{\sqrt3}\approx3.63$.
:::

::: input Find $\displaystyle\int_0^\infty\frac{x\,dx}{1+x^4}$.
wrong: That is the integral without the factor $x$.
wrong: Check the factor on the second ray: $z\,dz=i\cdot i\,x\,dx$.
hint: A sector with angle $\frac\pi2$. On the ray $z=ix$ the integrand changes sign.

$2I=2\pi i\cdot\dfrac p{4p^3}=\dfrac{2\pi i}{4p^2}=\dfrac{2\pi i}{4i}=\dfrac\pi2$, where $p=e^{i\pi/4}$.
:::

::: input Find $\displaystyle\int_{-\infty}^\infty\sin x^2\,dx$.
wrong: That is the integral from zero. The function is even, you need twice as much.
wrong: The sine is of $x^2$ here, the function is even.
hint: Double the Fresnel integral from the example.

$2\cdot\dfrac{\sqrt{2\pi}}4=\sqrt{\dfrac\pi2}\approx1.253$.
:::

::: input Find $\displaystyle\int_{-\infty}^\infty\frac{1-\cos x}{x^2}\,dx$.
wrong: The integrand is non-negative.
wrong: A semicircle gives half of the residue.
hint: Take $\dfrac{1-e^{iz}}{z^2}$: at zero it has a simple pole with residue $-i$. Go around it from above.

There are no poles inside the contour and the large arc vanishes, so the integral along the axis is $\pi i\cdot(-i)=\pi$.
:::

::: quiz At what angle should the second ray of the sector go for $\displaystyle\int_0^\infty\frac{dx}{1+x^6}$?
- [ ] $\frac\pi6$ :: There is a pole on it: $z^6=-x^6$.
- [x] $\frac\pi3$ :: $z^6=x^6$, and there is exactly one pole inside.
- [ ] $\pi$ :: It works too, the function is even. But there will be three poles inside instead of one.
:::

::: quiz Why do the two edges of the cut in the keyhole contour not cancel?
- [x] The function has different values on them :: The angle on the lower edge is greater by $2\pi$, and the power gets the factor $e^{2\pi ia}$.
- [ ] They are traversed in the same direction :: In opposite ones. Without the factor they would cancel.
- [ ] There is a pole between them :: The pole stands at $-1$, on the other side of zero.
:::

::: do Move the ray through a pole
Right now $J$ is almost equal to $I$, although the ray has already left the axis. Increase the angle $u$: the ratio $J/I$ stays put and then jumps to $i$. Get to this jump and think what the ray has crossed.
:::
