title: The pendulum and two periods
stage: Riemann surfaces
short: Why a real pendulum has imaginary time
terms: pendulum; lemniscate

At school the period of a pendulum is $2\pi\sqrt{l/g}$ and does not depend on the amplitude. This is false: at an amplitude of $90^\circ$ a pendulum lags by $18\%$. The exact formula contains an integral that cannot be taken in any familiar functions. But it has a geometric meaning: it is a loop on a doughnut, and a doughnut has two loops.

## The period of the sine as an integral over a loop

Begin with something simple. The arcsine is the integral $\displaystyle\int_0^x\frac{dt}{\sqrt{1-t^2}}$, and the sine is its inverse function. The surface of the root $\sqrt{1-z^2}$ has two sheets, with branch points $\pm1$. If you go around both, you return to the same sheet, but the integral changes.

::: example Example: where the sine gets its period
**Given.** $\displaystyle\oint\frac{dz}{\sqrt{z^2-1}}$ over a contour around the segment $[-1,1]$.

**Step 1.** Outside the segment the function is single-valued, so the contour can be inflated.

**Step 2.** For large $z$ it equals $\frac1z+\frac1{2z^3}+\dots$, the residue is $1$.

**Answer:** $\boxed{2\pi i}$. For $\sqrt{1-z^2}$ it is $\pm2\pi$. The argument of the arcsine has returned to its place, but the value has shifted by $2\pi$. That is why the sine is periodic with period $2\pi$.
:::

::: try A loop around the cut
The cut goes from $-1$ to $1$. Move and stretch the circle: as long as the whole cut is inside, the integral does not change.
:::

## The pendulum

Deflect a pendulum by an angle $\theta_0$ and let it go. Conservation of energy gives $\dot\theta^2=\frac{2g}l(\cos\theta-\cos\theta_0)$. The substitution $\sin\frac\theta2=k\sin\varphi$ with $k=\sin\frac{\theta_0}2$ brings the period to the form

::: def The complete elliptic integral
$$T=4\sqrt{\frac lg}\,K(k),\qquad K(k)=\int_0^{\pi/2}\frac{d\varphi}{\sqrt{1-k^2\sin^2\varphi}}=\int_0^1\frac{dx}{\sqrt{(1-x^2)(1-k^2x^2)}}.$$
:::

As $k\to0$ the integral is $\frac\pi2$, and the school formula comes out. As $k\to1$ it grows to infinity: a pendulum placed upright can stand as long as it likes.

::: try The amplitude and the shape of oscillations
The two curves are the angle of the pendulum and a sine of the same amplitude. $A$ is the ratio of the true period to the school one. For $k=0.7$ (an amplitude of $89^\circ$) the period is $18\%$ longer. Move $k$ to $0.95$: the period becomes $1.65$ times longer, and the tops of the wave get wider because the pendulum lingers there.
:::

## The second loop

Now there are four points under the root: $\pm1$ and $\pm\frac1k$. The surface is a torus, and a torus has two essentially different loops: around the hole and around the tube itself. Each gives its own period.

::: def Periods of an elliptic integral
The integral $\displaystyle\int\frac{dz}{\sqrt{P(z)}}$, where $P$ has degree $3$ or $4$ and no multiple roots, is defined up to $mA+nB$, where $m$, $n$ are integers and $A$ and $B$ are the integrals over the two loops. The ratio $\frac BA$ is never real.
:::

::: try Two periods in one picture
$\gamma$ goes around the points $1$ and $a$. The second loop goes around $0$ and $1$ but crosses the cut twice, so it is easier to compute it as twice the segment between the points. One period is imaginary, the other is real. For $a=2$ they have equal moduli: the lattice is square.
:::

::: guess What an imaginary period means
Physical time is real. What does the imaginary period of a pendulum describe?
---
The substitution $t\to it$ changes the sign of acceleration, that is, it turns gravity upside down. An inverted pendulum with the same initial position swings around the top point, and its period is the imaginary period of the original one. Appell explained it this way in 1878.
:::

## The inverse function

In 1827 Abel and Jacobi did with these integrals what we did with the arcsine: they took the inverse function. The integral is defined up to $mA+nB$, so the inverse function has two periods.

::: def Elliptic function
A function meromorphic on the whole plane (it has no singularities except poles) with two periods $A$ and $B$ whose ratio is not real. It is enough to know it in one parallelogram.
:::

The angle of a pendulum is written through the elliptic sine: $\sin\frac\theta2=k\operatorname{sn}t$. Its first period is real, the second is imaginary. Lesson {{weierstrass}} builds the simplest of such functions.

::: more What else they are needed for
The length of an arc of an ellipse is expressed by the same kind of integral, hence the name "elliptic". The rotation of a rigid body, the shape of a wave in a shallow canal, and the arithmetic-geometric mean, with which Gauss computed $K$ to an enormous accuracy, belong here too: $K(k)=\dfrac\pi{2M(1,\sqrt{1-k^2})}$. The last formula is the fastest way to compute the period of a pendulum on a pocket calculator.
:::

## Problems

::: input What is $K(0)$?
wrong: There is a one under the integral, not a zero.
wrong: The period is made of four such quarters.
hint: $\displaystyle\int_0^{\pi/2}d\varphi$.

Then $T=4\cdot\dfrac\pi2\sqrt{\dfrac lg}=2\pi\sqrt{\dfrac lg}$.
:::

::: input How many times longer is the period of a pendulum with amplitude $90^\circ$ than the school one? It is known that $K\!\left(\frac1{\sqrt2}\right)=\dfrac{\Gamma(1/4)^2}{4\sqrt\pi}$. Enter a number with three digits or an expression with `gamma`.
wrong: That is $K$ itself. Divide it by $\frac\pi2$.
wrong: That is the first correction $1+\frac{\theta_0^2}{16}$. At such an amplitude it is not enough.
hint: The ratio is $\dfrac{2K}\pi$.

$\dfrac{2\cdot1.8541}\pi\approx1.180$.
:::

::: input An elliptic function has periods $2$ and $2i$. Which point of the square $0\le x<2$, $0\le y<2$ is equivalent to the point $7+5i$?
wrong: Only whole numbers of periods may be subtracted: $7-6=1$.
wrong: Check the real part: $7$ is odd.
hint: Subtract $3\cdot2$ and $2\cdot2i$.

$7+5i-3\cdot2-2\cdot2i=1+i$.
:::

::: input The length of the lemniscate $r^2=\cos2\varphi$ is $4\displaystyle\int_0^1\frac{dx}{\sqrt{1-x^4}}$. Find it: a number with three digits or an expression with `gamma`.
wrong: The lemniscate lies inside the unit circle and is shorter.
wrong: That is one integral, and there are four of them.
hint: The substitution $u=x^4$ reduces the integral to the beta function: $\frac14B\!\left(\frac14,\frac12\right)$.

$\approx5.244$. This number is the counterpart of $2\pi$ for the lemniscate, Gauss noticed it in 1797.
:::

::: input How many independent loops are there on a surface of genus $2$?
wrong: Two for each handle.
wrong: Loops come in pairs: around the hole and around the tube.
hint: A torus, $g=1$, has two.

$2g=4$. So integrals of $\sqrt{z^5-1}$ have four periods, and they no longer have an inverse function of one variable.
:::

::: quiz Why can the ratio of two periods not be a real irrational number?
- [x] Then the shifts $mA+nB$ would come arbitrarily close to zero, and the function would be constant :: An analytic function that repeats a value at accumulating points is constant (lesson {{continuation}}).
- [ ] A period is always complex :: One of the periods may well be real.
- [ ] The definition forbids it for no reason :: There is a reason: otherwise such functions simply do not exist.
:::

::: quiz A pendulum was deflected by $179^\circ$. What about its period?
- [ ] Almost the school one :: The school formula is true only for small angles.
- [x] Much longer: $k$ is close to $1$ :: $K(k)$ grows as $\ln\frac4{\sqrt{1-k^2}}$. Here the period is almost four times the school one.
- [ ] Infinite :: It would be so at exactly $180^\circ$.
:::

::: do A square lattice
Choose the $a$ for which the periods are perpendicular and equal in length. Think for which $a$ the points $0,1,a$ are placed symmetrically.
:::
