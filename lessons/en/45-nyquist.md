title: The Nyquist criterion
stage: Laplace and control
short: Stability from the number of turns around −1

In the 1920s engineers at Bell Labs learned to correct the distortion of amplifiers with feedback: part of the output was returned to the input. Sometimes the circuit began to whistle instead of amplifying. The equations were too bulky to look for roots. In 1932 Harry Nyquist proposed drawing a single curve, which can be measured with an instrument, and counting how many times it goes around the point $-1$.

## Feedback moves the poles

The plant $L(s)$ is enclosed in a negative feedback loop: its input is the difference between the reference and the output. Then $Y=L(R-Y)$, hence

::: def The closed loop
$$\frac YR=\frac{L(s)}{1+L(s)}.$$
Its poles are the zeros of $1+L(s)$. Stability means no such zeros in the right half-plane.
:::

The poles of $1+L$ are the same as those of $L$, and they are known. The zeros are unknown, and we only need to find out how many of them are on the right. The argument principle does this (lesson {{winding}}).

## A contour around the right half-plane

Take the contour $D$: up the imaginary axis from $-iR$ to $iR$, then back through the right half-plane. It runs clockwise, so the image makes $P-Z$ counterclockwise turns around zero, where $Z$ and $P$ are the numbers of zeros and poles of $1+L$ on the right.

Adding $1$ means shifting the picture. The turns of $1+L$ around zero are the turns of $L$ around the point $-1$. And the distant part of the contour contributes almost nothing to the image: $L\approx0$ there. What remains is the curve $L(i\omega)$, that is, the frequency response. It is called the Nyquist plot.

::: def The Nyquist criterion
$$Z=P+N,$$
where $N$ is the number of **clockwise** turns of the curve $L(i\omega)$, $-\infty<\omega<\infty$, around the point $-1$, and $P$ is the number of poles of $L$ on the right. The closed loop is stable if $Z=0$.
:::

::: try A counter of unstable poles
The contour goes around a piece of the right half-plane. The second panel shows its image under $1+L$, where zero is the point $-1$ for $L$. Increase $k$: after $8$ the loop captures zero, and $N$ jumps to $-2$. Two poles have moved to the right.
:::

::: example Example: the critical gain
**Given.** $L(s)=\dfrac k{(s+1)^3}$, $k>0$. For which $k$ is the closed loop stable?

**Step 1.** $P=0$, so the plot must not go around $-1$.

**Step 2.** The curve crosses the negative half-axis when $3\arctan\omega=\pi$, that is, $\omega=\sqrt3$.

**Step 3.** There $(1+i\sqrt3)^3=-8$, and $L=-\dfrac k8$.

**Answer:** $\boxed{k<8}$. Routh–Hurwitz gives the same answer for $s^3+3s^2+3s+1+k$: $9>1+k$.
:::

::: guess Two at once
Why did two unstable poles appear at once when $k$ passed through $8$?
---
The coefficients are real, so poles move in conjugate pairs. They crossed the imaginary axis simultaneously at $\pm i\sqrt3$. On the border the system oscillates at exactly this frequency, and this is the whistle you hear.
:::

## Margins

A real plant is not known exactly. So it is not enough to know that $-1$ is not encircled, we want the curve to pass well away from it.

::: def Stability margins
The gain margin is how many times $k$ can be increased before stability is lost. The phase margin is the angle by which the curve can be turned: it is $\pi+\arg L(i\omega_c)$ at the crossover frequency $\omega_c$, where $|L(i\omega_c)|=1$.
:::

::: try The plot and the point −1
The point $m$ is the intersection with the unit circle, and $F$ is the phase margin in degrees. For $k=4$ it is about $27^\circ$. The frequency is written as $\omega=\tan t$ to make the curve smooth. Move $k$ toward $8$: the curve approaches $n=-1$, and the margin melts to zero.
:::

The distance from $-1$ to the curve is $|1+L(i\omega)|$. Feedback weakens disturbances of frequency $\omega$ by exactly this factor. If the curve passes close to $-1$, then at this frequency the system amplifies disturbances instead of suppressing them.

## Delay

The signal takes time $T$ to reach the plant. This is the factor $e^{-sT}$: it does not change the gain but takes away phase, $-\omega T$. The higher the frequency, the larger the turn, and the plot winds into a spiral. The characteristic equation is no longer a polynomial, it has infinitely many roots, and Routh–Hurwitz does not help. The Nyquist criterion works without changes.

::: try Feedback that comes late
Half of the curve is shown, $\omega>0$. For $T=0$ it is a semicircle, and $-1$ is far away. The point $m$ lies on the unit circle for every $T$. Increase the delay and find the moment when $m$ arrives at $-1$.
:::

::: example Example: how late is too late
**Given.** $L(s)=\dfrac{2e^{-sT}}{s+1}$.

**Step 1.** The crossover frequency: $\dfrac2{\sqrt{1+\omega^2}}=1$, $\ \omega_c=\sqrt3$.

**Step 2.** Without the delay the phase is $-\arctan\sqrt3=-\dfrac\pi3$, and the margin is $\dfrac{2\pi}3$.

**Step 3.** The delay eats up $\omega_cT$. The border: $\sqrt3\,T=\dfrac{2\pi}3$.

**Answer:** $\boxed{T<\dfrac{2\pi}{3\sqrt3}\approx1.21}$
:::

A shower with a long pipe behaves the same way: you turn the tap, the water does not change at once, you turn it more, and a swing between boiling and freezing begins. It helps either to decrease $k$ by turning more carefully or to shorten the pipe.

## An unstable plant

If $L$ itself has a pole on the right, then zero encirclements is bad news: $Z=P$. To stabilize the plant, the curve must go around $-1$ **counterclockwise** exactly $P$ times.

::: more An inverted pendulum in its simplest form
$L=\dfrac k{s-1}$ has one pole on the right. The plot is a circle with diameter $[-k,0]$ traversed once counterclockwise. For $k<1$ the point $-1$ is outside, $Z=1$. For $k>1$ it is inside: $N=-1$, $Z=0$. A direct check: $1+L=0$ at $s=1-k$.

Here feedback that is too weak is worse than strong feedback. This is how a stick is balanced on a palm: to keep it standing you must react sharply enough.
:::

::: more A pole on the imaginary axis itself
The integrator $\frac1s$ has a pole on the contour. It is bypassed on the right along a small semicircle, as in lesson {{clever-contours}}. The image of this arc is a huge semicircle traversed clockwise, which closes the plot through the right side. Forget about it, and the number of turns will not add up.
:::

## Problems

::: input $L(s)=\dfrac k{(s+1)^3}$ and $k=2$. What is the gain margin?
wrong: That is the critical $k$. Divide it by the current one.
wrong: The gain margin is a ratio, not a difference.
hint: $\dfrac8k$.

$\dfrac82=4$. The gain can be raised four times.
:::

::: input $L(s)=\dfrac{\sqrt2}{s(s+1)}$. Find the phase margin (in radians).
wrong: That is $|\arg L|$. The margin is how much is left to $\pi$.
wrong: That is what one integrator takes away, and there is also the factor $\frac1{s+1}$.
hint: $\omega_c=1$: $\ |i(1+i)|=\sqrt2$.

The phase is $-\dfrac\pi2-\dfrac\pi4$, and $\dfrac\pi4$ is left to $-\pi$.
:::

::: input $L$ has one pole in the right half-plane, and the plot goes around $-1$ twice clockwise. How many unstable poles does the closed loop have?
wrong: Clockwise turns are added: $Z=P+N$.
wrong: Do not forget the pole of $L$ itself.
hint: $Z=P+N$.

$Z=1+2$.
:::

::: input The plant $\dfrac1{s-2}$ is stabilized by a gain $k$. What number must it exceed?
wrong: That is for a pole at $1$. The circle of the plot has diameter $\left[-\frac k2,0\right]$.
wrong: At $\omega=0$ the plot is at $-\frac k2$, which must be to the left of $-1$.
hint: $1+\dfrac k{s-2}=0$ at $s=2-k$.

$s=2-k<0$.
:::

::: input $L(s)=\dfrac{e^{-sT}}s$ is an integrator with a delay. For which $T$ does the system lose stability?
wrong: The integrator has already taken half of the margin.
wrong: The crossover frequency is $1$, and the delay eats up the angle $T$, which is compared with $\frac\pi2$.
hint: $\omega_c=1$, the phase is $-\dfrac\pi2-T$.

$\dfrac\pi2+T=\pi$. The equation $y'(t)=-y(t-T)$ stops decaying at exactly this border.
:::

::: quiz Why do we watch the point $-1$ and not zero?
- [x] The poles of the closed loop are the solutions of $L(s)=-1$ :: The turns of $1+L$ around zero coincide with the turns of $L$ around $-1$.
- [ ] A gain is never negative :: The sign is irrelevant here, the point is the roots of $1+L=0$.
- [ ] Zero is always inside the plot :: Not always, and it does not matter for stability.
:::

::: quiz The plot of a stable system passed very close to $-1$. What should you expect?
- [ ] Nothing special, the criterion is satisfied :: The criterion promises decay but does not say how fast.
- [x] Long oscillations and sensitivity to disturbances :: $|1+L|$ is small at this frequency, and a pole of the closed loop is next to the imaginary axis.
- [ ] A faster response without overshoot :: The overshoot will in fact grow.
:::

::: do Bring it to a whistle
The plant is different now: $\dfrac k{(s+1)^2(s+2)}$. The point $u$ is where the plot crosses the negative half-axis. Find the gain at which the system starts to whistle.
:::

## What next

These four lessons went beyond Needham's book. You can continue toward discrete systems, where the $z$-transform replaces the Laplace transform and the unit circle replaces the imaginary axis. In pure mathematics Riemann surfaces, elliptic functions and the zeta function come next, and the last one begins where lesson {{continuation}} ended.
