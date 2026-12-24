title: The transfer function
stage: Laplace and control
short: A system as a relief crossed by a frequency
terms: resonance; overshoot

Feed a sine into a linear system, wait until the transient dies down, and look at the output. It is a sine of the same frequency, only with a different height and a shift. Everything the system can do to any frequency is written in one complex function, and it must be read along the imaginary axis.

## Input, system, output

Let $y''+2\zeta\omega_0y'+\omega_0^2y=\omega_0^2u$ with zero initial conditions. After the Laplace transform only a multiplication is left:

::: def Transfer function
$$Y(s)=G(s)U(s),\qquad G(s)=\frac{\omega_0^2}{s^2+2\zeta\omega_0s+\omega_0^2}.$$
The poles of $G$ are the roots of the characteristic polynomial. The system is stable if all of them lie in the left half-plane.
:::

Give the system a short kick, $U=1$: the output is $Y=G$, so the response to a kick is the inverse transform of $G$ itself. Connect two systems in series: the transfer functions are multiplied.

## What happens to a sine

::: example Example: the input $e^{i\omega t}$
**Given.** $U(s)=\dfrac1{s-i\omega}$, the poles of $G$ are to the left of the imaginary axis.

**Step 1.** $y(t)$ is the sum of the residues of $\dfrac{G(s)e^{st}}{s-i\omega}$.

**Step 2.** The poles of $G$ give decaying terms, this is the transient.

**Step 3.** The pole $s=i\omega$ gives $G(i\omega)e^{i\omega t}$, and this term stays forever.

**Answer:** $\boxed{y(t)\to G(i\omega)\,e^{i\omega t}}$
:::

::: def Frequency response
At the output a sine of frequency $\omega$ is multiplied by $|G(i\omega)|$ and shifted in phase by $\arg G(i\omega)$.
:::

::: try A section of the relief along the imaginary axis
$H(z)=G(iz)$ is turned by $90^\circ$ so that the imaginary axis lies on the real one. The black line on the relief is $|G(i\omega)|$. Decrease the damping $k$: the volcano approaches the line, and a resonance peak grows on it.
:::

## Geometry instead of formulas

The denominator factors over the poles, $G=\dfrac1{(s-p_1)(s-p_2)}$. So

$$|G(i\omega)|=\frac1{|i\omega-p_1|\cdot|i\omega-p_2|},$$

and the phase is minus the sum of the angles at which the point $i\omega$ is seen from the poles. Zeros of the numerator give the same kind of factors on top.

::: try Walk along the imaginary axis
Move $w$ up. When the point passes by $p$, the upper segment becomes short, and the gain $G$ jumps. At the same moment the phase quickly changes by about $180^\circ$. For every $k$ the poles lie on the circle of radius $\omega_0=1$.
:::

::: guess Where the peak is
For what damping does the resonance peak disappear completely?
---
For $\zeta\ge\frac1{\sqrt2}$. The square of the denominator $(1-\omega^2)^2+4\zeta^2\omega^2$ has its minimum at $\omega^2=1-2\zeta^2$, and if this number is not positive, the gain only falls as the frequency grows.
:::

## The transient

The input is a step, $U=\frac1s$. $Y=\frac{G(s)}s$ gets an extra pole at zero with residue $G(0)$, and this is the steady value. The poles $-\zeta\omega_0\pm i\omega_d$, where $\omega_d=\omega_0\sqrt{1-\zeta^2}$, are responsible for the way there.

::: def Numbers of the transient
For $\zeta<1$ the first maximum comes at the moment $\dfrac\pi{\omega_d}$. The overshoot is
$$M=e^{-\pi\zeta/\sqrt{1-\zeta^2}}.$$
The oscillations die out as $e^{-\zeta\omega_0t}$, down to $2\%$ in about $\dfrac4{\zeta\omega_0}$.
:::

$M$ depends only on the direction from zero to the pole. All poles on one ray give the same overshoot, and the distance along the ray sets the speed.

::: try Step response
Time runs to the right, and the horizontal line is the steady value $1$. The first maximum rises above it by $M$. Set $k=0.7$: the overshoot is about $5\%$, and the system calms down quickly. Engineers often choose damping near this value.
:::

## Stability without roots

For polynomials of high degree it is inconvenient to look for the roots. The Routh–Hurwitz criterion checks signs using the coefficients.

::: def Stability of a cubic polynomial
All roots of $s^3+as^2+bs+c$ lie to the left of the imaginary axis if and only if $a>0$, $c>0$ and $ab>c$.
:::

On the border $ab=c$ the polynomial equals $(s+a)(s^2+b)$, and a pair of roots $\pm i\sqrt b$ stands exactly on the axis.

When a feedback loop is closed around a system, the denominator changes together with the gain, and the poles start to move. Lesson {{nyquist}} explains how to follow them using the frequency response alone.

## Problems

::: input $G(s)=\dfrac{10}{s+2}$. The input is the constant $1$. What value does the output approach?
wrong: Substitute $s=0$: the denominator is $2$.
wrong: Only the transient decays. The pole of the input $\frac1s$ remains.
hint: $G(0)$.

$G(0)=\dfrac{10}2=5$.
:::

::: input $G(s)=\dfrac1{s+2}$, the input is $\sin2t$. What is the amplitude of the output after the transient?
wrong: Complex numbers are added, not lengths: $|2+2i|=2\sqrt2$.
wrong: That is the gain at zero frequency.
hint: $|G(2i)|$.

$\dfrac1{|2+2i|}=\dfrac1{2\sqrt2}\approx0.354$. The output lags by $45^\circ$.
:::

::: input An oscillating unit has $\omega_0=1$, $\zeta=0.1$. What is the gain at the frequency $\omega=1$?
wrong: $\frac1{2\zeta}$, not $\frac1\zeta$.
wrong: That is the gain at zero frequency.
hint: At $\omega=\omega_0$ only $2\zeta i$ is left in the denominator.

$\dfrac1{2\cdot0.1}=5$.
:::

::: input The poles of a second-order system are $-1\pm i$, and there are no zeros. Find the overshoot $M$.
wrong: The time to the maximum is $\frac\pi{\omega_d}=\pi$, and the damping by that moment is $e^{-\sigma\pi}$.
wrong: A $\pi$ is missing in the exponent.
hint: $M=e^{-\pi\sigma/\omega_d}$, where the poles are $-\sigma\pm i\omega_d$.

$e^{-\pi}\approx4.3\%$, this is $\zeta=\frac1{\sqrt2}$.
:::

::: input For which $k$ does the polynomial $s^3+2s^2+3s+k$ lose stability?
wrong: The condition is $ab>c$: multiply, do not divide.
wrong: Compare with the product $2\cdot3$.
hint: $ab=c$.

For $k=6$ the roots are $-2$ and $\pm i\sqrt3$.
:::

::: quiz The poles of a system were moved twice as far from zero along the same rays. What changes in the step response?
- [ ] The overshoot doubles :: It depends only on the angle.
- [x] Everything happens twice as fast, the shape is the same :: Multiplying all poles by $2$ is replacing $t$ by $2t$.
- [ ] The system gets closer to instability :: The opposite, the poles moved farther from the axis.
:::

::: quiz $G(s)$ has zeros at $3i$ and $-3i$. What will the system do to $\sin3t$?
- [x] Suppress it completely after the transient :: $G(3i)=0$. This is how a notch filter works.
- [ ] Amplify it to infinity :: A pole would do that.
- [ ] Pass it unchanged :: That needs $G(3i)=1$.
:::

::: do An overshoot of $5\%$
$M$ is the overshoot in percent. Choose the damping $k$ for which it equals $5$. The slider may not be precise enough: solve the equation and type a formula or a number with four digits.
:::
