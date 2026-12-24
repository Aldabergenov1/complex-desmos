title: The derivative
stage: Analyticity
short: Why the Cauchy–Riemann equations are so strong
book: 4.1–4.8, 5.1.2, 12.1

At first glance the definition of the derivative is the same as in real calculus. But on the line $h$ comes to zero from the left or from the right, while on the plane it comes from any side, and the limit must be the same for all directions. Even the harmless $\bar z$ fails this test.

## Definition

$$f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}{h},\qquad h\in\mathbb C.$$

::: def Analytic function
$f$ is analytic (holomorphic) in a region if $f'(z)$ exists at every point of it.
:::

::: example Example: the derivative of $z^2$ from the definition
**Given.** Find $f'(a)$ for $f(z)=z^2$.

**Step 1.** $\dfrac{(a+h)^2-a^2}{h}=\dfrac{2ah+h^2}{h}=2a+h$.

**Step 2.** As $h\to0$ this tends to $2a$, wherever $h$ comes from.

**Answer:** $\boxed{f'(a)=2a}$
:::

::: example Example: $\bar z$ has no derivative
**Given.** $f(z)=\bar z$.

**Step 1.** $\dfrac{\overline{a+h}-\bar a}{h}=\dfrac{\bar h}{h}$.

**Step 2.** For real $h$ this is $1$. For $h=it$ it is $\dfrac{-it}{it}=-1$.

**Answer:** the limit depends on the direction, so $f'(a)$ does not exist at any point.
:::

And yet $\bar z$ is just a reflection, perfectly smooth as a map of the plane. Complex differentiability is stricter than smoothness.

## The Cauchy–Riemann equations

Write $f=u+iv$ with real $u(x,y)$ and $v(x,y)$, and approach $a$ along two paths.

- $h=t$ real: $f'=u_x+iv_x$.
- $h=it$ purely imaginary: $f'=\dfrac{u_y+iv_y}{i}=v_y-iu_y$.

The limit is the same, so the real parts agree and the imaginary parts agree.

::: def Cauchy–Riemann equations
$$u_x=v_y,\qquad u_y=-v_x.$$
If $u,v$ have continuous partial derivatives and the equations hold in a region, then $f$ is analytic there.
:::

::: more Why two directions were enough
Since $u$ and $v$ are differentiable, for $h=s+it$

$$f(a+h)-f(a)=(u_x+iv_x)s+(u_y+iv_y)t+o(|h|).$$

By the Cauchy–Riemann equations $u_y+iv_y=-v_x+iu_x=i(u_x+iv_x)$. So the right-hand side equals $(u_x+iv_x)(s+it)+o(|h|)$, that is $f'\cdot h+o(|h|)$. The direction of $h$ no longer matters.
:::

::: example Example: check the exponential
**Given.** $e^z=e^x\cos y+ie^x\sin y$.

**Step 1.** $u_x=e^x\cos y$ and $v_y=e^x\cos y$. They agree.

**Step 2.** $u_y=-e^x\sin y$ and $-v_x=-e^x\sin y$. They agree.

**Step 3.** $f'=u_x+iv_x=e^x\cos y+ie^x\sin y$.

**Answer:** $e^z$ is analytic on the whole plane and $\boxed{(e^z)'=e^z}$
:::

## Harmonic functions

Differentiate the equations once more: $u_{xx}=v_{yx}$, $u_{yy}=-v_{xy}$. Add them:

$$u_{xx}+u_{yy}=0.$$

This is Laplace's equation, and it holds for $v$ as well. The real part of an analytic function is always harmonic. The converse is true too: in a region without holes, a harmonic $u$ determines $v$ up to a constant.

::: example Example: recover a function from its real part
**Given.** $u=x^2-y^2+3x$, $f(0)=0$. Find $f(z)$.

**Step 1.** $f'=u_x-iu_y=(2x+3)+2iy$. Here we used $v_x=-u_y$.

**Step 2.** Recognize $2(x+iy)+3=2z+3$.

**Step 3.** Integrate: $f=z^2+3z+C$, and $f(0)=0$ gives $C=0$.

**Answer:** $\boxed{z^2+3z}$
:::

This is the link between complex analysis and physics: steady temperature, electric potential and flow potential all satisfy Laplace's equation.

## What the derivative looks like

Near the point $a$

$$f(a+h)\approx f(a)+f'(a)\,h.$$

Multiplying by the number $f'(a)$ rotates and stretches. So a small figure around $a$ turns by $\arg f'(a)$, is stretched by $|f'(a)|$ and keeps its shape. Angles between lines are preserved too. This property is called conformality, and it holds wherever $f'(a)\ne0$.

Tristan Needham coined the word **amplitwist** for this action: amplification plus twist. The derivative of a real function tells how much a small segment was stretched. The complex derivative tells the same and adds by how much it was turned.

::: example Example: the derivative of $z^2$ without limits
**Given.** Find the amplitwist of $z\to z^2$ at $z=re^{i\varphi}$ by looking at the picture.

**Step 1.** A small arrow along the circle of radius $r$, covering the angle $\delta$, has length $r\delta$. Its image runs along the circle of radius $r^2$ through the angle $2\delta$, so its length is $2r^2\delta$. The stretch is $2r$.

**Step 2.** The original arrow pointed at angle $\varphi+90^\circ$, the image at $2\varphi+90^\circ$. The twist is $\varphi$.

**Answer:** $f'=2r\cdot e^{i\varphi}=\boxed{2z}$. The same amplitwist must come out for an arrow along the ray. Check: the length $dr$ goes to $2r\,dr$, the angle $\varphi$ to $2\varphi$.
:::

::: try A small circle stays a circle
Two perpendicular segments stay perpendicular. Here $f'(p)=2p=2+i$: the stretch is $\sqrt5\approx2.24$ and the rotation is about $27^\circ$.

Now drag $p$ to zero. There $f'=0$, and the $90^\circ$ angle becomes $180^\circ$.
:::

::: try Read the amplitwist from a number
The calculator understands the prime: $w=f'(p)$. The modulus of $w$ is the stretch, the angle of $w$ is the twist of the segment on the second plane. Lead $p$ to a point where $w$ is almost zero: the picture on the right collapses.
:::

::: try A function without a derivative
The circle became an ellipse and the right angle is gone. Along the real axis the stretch is $1.5$, along the imaginary axis $0.5$. One complex number cannot describe that, so $f'$ does not exist.
:::

If $f'(a)=0$ and the first nonzero derivative has number $m$, angles at $a$ are multiplied by $m$. For $z^2$ at zero, $m=2$.

Lesson {{critical-points}} explains what else happens at such points.

## Conformal means analytic

If $f'\ne0$, angles are preserved. Is the converse true: if a smooth map preserves angles together with their direction everywhere, is it analytic?

Take a tiny triangle. Its image is almost a triangle, and all three angles are the same. So it is similar to the original and is obtained from it by a stretch and a turn. This is an amplitwist.

::: def Three descriptions of the same thing
For a smooth map of a region without critical points the following are equivalent:

- $f$ is analytic;
- $f$ preserves angles and their direction;
- small disks go to small disks, and orientation does not change.
:::

For all other smooth maps a small disk becomes an ellipse. Every linear map of the plane can be written as $\alpha z+\beta\bar z$. On the circle $|z|=1$ the two terms rotate in opposite directions. Where they point the same way we get the semi-major axis, where they are opposite, the semi-minor one:

$$|\alpha|+|\beta|,\qquad\bigl||\alpha|-|\beta|\bigr|.$$

A disk stays a disk only if one of the terms is absent. For $\beta=0$ it is an amplitwist, for $\alpha=0$ an amplitwist with a reflection.

## What can be differentiated

The rules are the same as in ordinary calculus: sum, product, quotient, chain rule. The proofs carry over word for word. So polynomials, $e^z$, $\sin z$, $\cos z$ are analytic, and so are fractions where the denominator is not zero. If $\bar z$, $|z|$ or $\operatorname{Re}z$ remains in the formula and does not cancel, the function is not analytic.

## Problems

::: quiz Which function is analytic on the whole plane?
- [ ] $|z|^2$ :: $u=x^2+y^2$, $v=0$. The Cauchy–Riemann equations hold only at zero.
- [ ] $\operatorname{Re}z$ :: $u_x=1$ but $v_y=0$.
- [x] $z^3-2iz$ :: A polynomial in $z$. Its derivative is $3z^2-2i$.
:::

::: input Find the derivative of $f(z)=z^2e^{z}$.
wrong: That is only one of the two terms. Use the product rule.
hint: $(gh)'=g'h+gh'$.

$2z\cdot e^z+z^2\cdot e^z=(z^2+2z)e^z$.
:::

::: input What is $f'(1+i)$ for $f(z)=\dfrac1z$?
wrong: Check the sign: $(1+i)^2=2i$, and $-\frac1{2i}=\frac{i}{2}$.
hint: $f'(z)=-\dfrac1{z^2}$.

$-\dfrac{1}{(1+i)^2}=-\dfrac1{2i}=\dfrac i2$.
:::

::: input For which $a$ can $u=x^2+ay^2$ be the real part of an analytic function?
wrong: Then $u_{xx}+u_{yy}=4$, but it must be zero.
hint: $u$ has to be harmonic.

$u_{xx}+u_{yy}=2+2a=0$, so $a=-1$. This gives $u=\operatorname{Re}z^2$.
:::

::: input Find the analytic $f(z)$ with real part $u=x^2-y^2-2y$ and $f(0)=0$.
wrong: Check: $\operatorname{Re}(-2iz)=2y$.
wrong: $\operatorname{Re}(-2z)=-2x$, but the problem has $-2y$.
hint: $f'=u_x-iu_y$. Assemble $z$ from the result.

$f'=2x-i(-2y-2)=2(x+iy)+2i=2z+2i$, so $f=z^2+2iz$.
:::

::: input By what factor does $f(z)=z^2-2z$ stretch small figures near the point $1+3i$?
wrong: That is the derivative itself. The stretch is its modulus.
hint: You need $|f'(1+3i)|$.

$f'(z)=2z-2$, $f'(1+3i)=6i$, the modulus is $6$. Everything also turns by $90^\circ$.
:::

::: do Find a point where angles break
Move $p$ to a place where the right angle between the segments becomes a straight angle. First work out where $f'=0$.
:::

::: input The map $3z+i\bar z$ turns the unit circle into an ellipse. What is its semi-major axis?
wrong: That is the semi-minor axis, $3-1$.
wrong: The second term contributes too.
hint: $|\alpha|+|\beta|$.

$|3|+|i|=4$. It is reached at $z=e^{i\pi/4}$: there $3z$ and $i\bar z$ point the same way.
:::

::: quiz A smooth map sends every small square to a small rectangle with sides in the ratio $2:1$. Is it analytic?
- [ ] Yes, the right angles survived :: Only the angles between the sides survived. The angle between the diagonals changed.
- [x] No :: The stretch depends on the direction, one number cannot describe it.
- [ ] It depends on the size of the square :: We speak of squares in the limit of small size.
:::
