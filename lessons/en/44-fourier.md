title: The Fourier transform
stage: Laplace and control
short: Wind a signal onto a circle and find its frequencies
terms: spectrum; uncertainty principle

The ear hears separate notes in a chord, although a single oscillation of pressure arrives at the eardrum. How can the frequencies be pulled out of a graph that shows only their sum? There is a mechanical way: wind the graph onto a circle at different speeds and watch where the center of mass goes.

## Winding

Take a signal $f(t)$ and multiply it by $e^{-i\omega t}$. The point $f(t)e^{-i\omega t}$ turns around zero with frequency $\omega$, and the signal sets its distance from zero. If $f$ contains no oscillation of this frequency, the loops lie in all directions, and the mean is near zero. If it does, the humps fall on the same side every time.

::: try Catch the frequency
$M$ is the center of mass of the winding, marked with a small circle. Move $w$ from $0$ to $5$. Almost all the time the circle is near zero, and at $w=3$ it jumps to $\frac12$: the frequency is found. At $w=0$ the center is at the point $1$, which is the constant part of the signal.
:::

## Definition

Drop the division by the length and take the whole axis. The result is a function of frequency, called the spectrum.

::: def The Fourier transform
$$\hat f(\omega)=\int_{-\infty}^\infty f(t)\,e^{-i\omega t}\,dt,\qquad f(t)=\frac1{2\pi}\int_{-\infty}^\infty\hat f(\omega)\,e^{i\omega t}\,d\omega.$$
The second integral assembles the signal back from the rotations $e^{i\omega t}$, each with its own complex weight. Conventions about the factor $\frac1{2\pi}$ and the sign differ from book to book.
:::

::: example Example: the Gaussian bell
**Given.** $f(t)=e^{-t^2/2}$.

**Step 1.** Complete the square: $\ -\dfrac{t^2}2-i\omega t=-\dfrac{(t+i\omega)^2}2-\dfrac{\omega^2}2$.

**Step 2.** The contour $t+i\omega$ is a line at height $\omega$. The function $e^{-z^2/2}$ is analytic and small on the lateral sides, so the line can be lowered onto the axis.

**Step 3.** What remains is $\displaystyle\int e^{-t^2/2}dt=\sqrt{2\pi}$.

**Answer:** $\boxed{\hat f(\omega)=\sqrt{2\pi}\,e^{-\omega^2/2}}$. The bell goes into itself.
:::

## A narrow signal, a wide spectrum

Compress the signal $a$ times: $f(at)$. A change of variable gives $\frac1a\hat f\left(\frac\omega a\right)$, that is, the spectrum has stretched by the same factor.

::: try Compress the bell
Above is $e^{-(at)^2/2}$, below is the shape of its spectrum. It is impossible to narrow both at once. That is why a short click contains all frequencies, and a pure note has no exact beginning. In quantum mechanics the same inequality is called the uncertainty principle.
:::

## The spectrum by residues

If $f$ is a fraction, the integral is computed by closing the contour. For $\omega>0$ the factor $e^{-i\omega z}$ is small in the lower half-plane, and this is where we close. It is Jordan's lemma from lesson {{real-integrals}} turned upside down.

::: example Example: the spectrum of a fraction
**Given.** $f(t)=\dfrac1{1+t^2}$, $\ \omega>0$.

**Step 1.** Below there is one pole $-i$. The residue: $\dfrac{e^{-i\omega(-i)}}{2(-i)}=\dfrac{e^{-\omega}}{-2i}$.

**Step 2.** The lower contour is traversed clockwise, so the factor is $-2\pi i$.

**Answer:** $\boxed{\hat f(\omega)=\pi e^{-\omega}}$. For $\omega<0$ we close upward and get $\pi e^\omega$, together $\pi e^{-|\omega|}$.
:::

::: try The axis against a pole
$I$ is almost the whole axis, $J$ is a small circle around the pole, traversed clockwise. The numbers are almost equal, although the path for $I$ wanders for a long time. Increase $w$: both quantities fall as $e^{-w}$.
:::

Look where the rate of decay came from. The exponent contains the distance from the axis to the pole.

::: def Poles and the decay of the spectrum
If $f$ continues analytically into the strip $|\operatorname{Im}z|<a$ and decays in it at infinity at least as $\frac1{|z|^2}$, then
$$|\hat f(\omega)|\le C_b\,e^{-b|\omega|}\quad\text{for every }b<a.$$
:::

The proof is the same as for the bell: shift the contour to the height $-b$, and the factor $e^{-b\omega}$ comes out of $e^{-i\omega z}$. The farther the singular point is from the axis, the faster high frequencies die out. A signal with a corner has a singular point right on the axis, and its spectrum decays only as a power: for $e^{-|t|}$ it is $\dfrac2{1+\omega^2}$.

::: guess A rectangle
$f=1$ on the segment $[-1,1]$ and zero outside. How does the spectrum decay?
---
Slowly: $\hat f=\dfrac{2\sin\omega}\omega$. There is a jump at the points $\pm1$. That is why an abruptly cut sound clicks: the cut adds high frequencies.
:::

## Energy and the link with Laplace

::: def Parseval's identity
$$\int_{-\infty}^\infty|f(t)|^2dt=\frac1{2\pi}\int_{-\infty}^\infty|\hat f(\omega)|^2d\omega.$$
The energy of a signal can be counted both over time and over frequencies.
:::

Now let the signal begin at the moment $t=0$. Allow the frequency to be complex and write $s=i\omega$. Then $\hat f$ turns into $\displaystyle\int_0^\infty f(t)e^{-st}dt$, the Laplace transform from lesson {{laplace}}. Fourier sees it only on the imaginary axis, while Laplace has access to the poles.

## Problems

::: input Find $\hat f(0)$ for $f(t)=e^{-|t|}$.
wrong: That is a half: the signal exists for $t<0$ too.
wrong: At $\omega=0$ there is no rotation, and the area under the graph remains.
hint: $\hat f(0)=\displaystyle\int f(t)\,dt$.

$2\displaystyle\int_0^\infty e^{-t}dt=2$.
:::

::: input Find $\displaystyle\int_{-\infty}^\infty\frac{\cos3t}{1+t^2}\,dt$.
wrong: That is for zero frequency.
wrong: Close the contour where the exponential is small.
hint: This is $\hat f(3)$ from the example.

$\pi e^{-3}\approx0.156$.
:::

::: input The spectrum of $\dfrac1{t^2+2t+5}$ decays as $e^{-a|\omega|}$. What is $a$?
wrong: A shift of the pole along the axis changes only the phase.
wrong: That is the distance from the pole to zero, and the distance to the axis is needed.
hint: Find the roots of $t^2+2t+5$.

The poles are $-1\pm2i$, the distance to the axis is $2$.
:::

::: input Using Parseval's identity for the rectangle find $\displaystyle\int_{-\infty}^\infty\frac{\sin^2\omega}{\omega^2}\,d\omega$.
wrong: The energy on the left is $2$, and $|\hat f|^2=\dfrac{4\sin^2\omega}{\omega^2}$.
wrong: That is the integral over half of the axis.
hint: $2=\dfrac1{2\pi}\displaystyle\int\frac{4\sin^2\omega}{\omega^2}d\omega$.

$\dfrac{2\cdot2\pi}4=\pi$. The same as for the integral without the square.
:::

::: input Let $\hat f(\omega)=\sqrt{2\pi}\,e^{-\omega^2/2}$. What is the spectrum of $f(2t)$ at $\omega=0$?
wrong: Compression reduces the area under the graph.
wrong: The factor is $\frac1a$, not $a$.
hint: $\dfrac1a\hat f\!\left(\dfrac\omega a\right)$ with $a=2$.

$\dfrac{\sqrt{2\pi}}2\approx1.253$.
:::

::: quiz The inverse transform contains $e^{i\omega t}$. In which half-plane of $\omega$ should the contour be closed for $t>0$?
- [x] In the upper one :: $|e^{i\omega t}|=e^{-t\operatorname{Im}\omega}$ is small for $\operatorname{Im}\omega>0$.
- [ ] In the lower one :: That is for the direct transform, with a minus sign.
- [ ] In either :: In one of the half-planes the exponential grows, and the arc does not vanish.
:::

::: quiz The recording of a note was cut down to a hundredth of a second. What has happened to its spectrum?
- [ ] Nothing, the frequency is the same :: The frequency in the center is the same, but the peak has spread.
- [x] The peak has become wider :: The shorter the signal, the wider the spectrum.
- [ ] The peak has become narrower :: On the contrary: a narrow peak needs a long signal.
:::

::: do Find a silent frequency
$I$ is the spectrum of a rectangular pulse. There are frequencies that are completely absent from it. Find the first one: the winding $\gamma$ must go around the whole circle.
:::
