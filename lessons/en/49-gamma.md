title: The gamma function
stage: Gamma and zeta
short: The factorial of a half and poles at the integers
terms: factorial

What is $\frac12!$? The factorial is defined for integers, and the question looks meaningless. In 1729 Euler found a formula that gives the usual factorials at integers and something sensible between them. The answer for a half is $\frac{\sqrt\pi}2$. Where $\pi$ comes from will be clear by the middle of the lesson.

## Euler's integral

::: def The gamma function
$$\Gamma(z)=\int_0^\infty t^{z-1}e^{-t}\,dt,\qquad\operatorname{Re}z>0.$$
:::

Integration by parts gives the main property: $\Gamma(z+1)=z\,\Gamma(z)$. And $\Gamma(1)=\int_0^\infty e^{-t}dt=1$. Hence $\Gamma(n+1)=n!$, with a shift by one that takes some getting used to.

::: example Example: the factorial of a half
**Given.** $\frac12!=\Gamma\!\left(\frac32\right)$.

**Step 1.** $\Gamma\!\left(\frac32\right)=\frac12\Gamma\!\left(\frac12\right)$.

**Step 2.** $\Gamma\!\left(\frac12\right)=\displaystyle\int_0^\infty\frac{e^{-t}}{\sqrt t}dt$. The substitution $t=x^2$ turns it into $2\displaystyle\int_0^\infty e^{-x^2}dx=\sqrt\pi$.

**Answer:** $\boxed{\dfrac{\sqrt\pi}2\approx0.886}$
:::

::: try An integral with a complex exponent
Drag $p$ in the right half-plane. The imaginary part twists the integrand: $t^{i\beta}=e^{i\beta\ln t}$, and the broken line curls up. The larger the imaginary part, the smaller the answer. Move $p$ to the left, and the integral diverges near zero.
:::

## Continuation to the left

The integral works only to the right of the imaginary axis. But the equality $\Gamma(z)=\dfrac{\Gamma(z+1)}z$ allows a step to the left by one, then by another one, and so on. This is analytic continuation (lesson {{continuation}}), and there can be no other.

Division by $z$ creates a pole at zero. The next step carries it to $-1$, then to $-2$.

::: def The poles of the gamma function
$\Gamma$ is analytic everywhere except at $0,-1,-2,\dots$ There it has simple poles with residues
$$\operatorname{Res}_{-n}\Gamma=\frac{(-1)^n}{n!}.$$
:::

::: try Residues on the way left
Move the circle along the axis. The residues $1,\,-1,\,\frac12,\,-\frac16,\dots$ decrease quickly. If the circle is stretched over all the poles at once, the sum approaches $\frac1e$: this is the series for $e^{-1}$.
:::

::: more Where the residues come from
Cut the integral at the point $1$. The part from $1$ to $\infty$ converges for every $z$. In the part from $0$ to $1$ expand the exponential:
$$\int_0^1t^{z-1}\sum_n\frac{(-t)^n}{n!}\,dt=\sum_n\frac{(-1)^n}{n!}\cdot\frac1{z+n}.$$
Every term is a pole at $-n$ with the required residue.
:::

## The reflection formula

$\Gamma(z)$ has poles at $0,-1,-2,\dots$, and $\Gamma(1-z)$ at $1,2,3,\dots$ The product has poles at all the integers, like $\frac1{\sin\pi z}$.

::: def The reflection formula
$$\Gamma(z)\,\Gamma(1-z)=\frac\pi{\sin\pi z}.$$
:::

For $z=\frac12$ we get $\Gamma\!\left(\frac12\right)^2=\pi$. This is where $\pi$ in the factorial of a half comes from.

::: more A derivation through the keyhole
Write the product as a double integral and substitute $t=ux$, where $u$ is the second variable:
$$\Gamma(z)\Gamma(1-z)=\int_0^\infty\!\!\int_0^\infty t^{z-1}u^{-z}e^{-t-u}\,dt\,du=\int_0^\infty\frac{x^{z-1}}{1+x}\,dx.$$
The last integral was computed in lesson {{clever-contours}}, it equals $\frac\pi{\sin\pi z}$ for $0<\operatorname{Re}z<1$. Then the equality continues to the whole plane.
:::

The right-hand side is never zero, so $\Gamma$ has no zeros. Therefore $\frac1\Gamma$ is analytic on the whole plane.

::: try A function without poles
$\frac1\Gamma$ has zeros at $0,-1,-2,\dots$ and not a single pole. It is half of a sine: the other half of the zeros, on the right, is given by $\frac1{\Gamma(1-z)}$. Move $q$ and compare the last two rows.
:::

::: guess Gamma without an integral
The sine factors over its zeros (lesson {{series-sums}}). What does a similar product for $\frac1\Gamma$ look like?
---
$\dfrac1{\Gamma(z)}=ze^{\gamma z}\displaystyle\prod_{n=1}^\infty\left(1+\frac zn\right)e^{-z/n}$. The factors $e^{-z/n}$ are needed for convergence: for the sine the factors with $n$ and $-n$ helped each other, and here only the negative ones are left. The number $\gamma\approx0.577$ is Euler's constant.
:::

## Integrals that reduce to gamma

Substitutions turn many integrals into gamma: $\displaystyle\int_0^\infty x^ne^{-ax}dx=\frac{n!}{a^{n+1}}$, $\ \displaystyle\int_0^\infty e^{-x^m}dx=\Gamma\!\left(1+\frac1m\right)$.

::: def The beta function
$$B(a,b)=\int_0^1x^{a-1}(1-x)^{b-1}dx=\frac{\Gamma(a)\Gamma(b)}{\Gamma(a+b)}.$$
:::

::: example Example: a ball in any dimension
**Given.** Find the volume $V_n$ of the unit ball in $n$-dimensional space.

**Step 1.** Compute $\int e^{-|x|^2}dx$ over the whole space in two ways. By coordinates it is $\pi^{n/2}$.

**Step 2.** By spheres: the area of a sphere of radius $r$ is $nV_nr^{n-1}$, so the integral equals $nV_n\displaystyle\int_0^\infty r^{n-1}e^{-r^2}dr=\frac n2V_n\Gamma\!\left(\frac n2\right)=V_n\Gamma\!\left(\frac n2+1\right)$.

**Answer:** $\boxed{V_n=\dfrac{\pi^{n/2}}{\Gamma\left(\frac n2+1\right)}}$. The five-dimensional ball has the largest volume, $5.26$, and after that the volumes decrease to zero.
:::

For large $z$ Stirling's formula $\Gamma(z+1)\approx\sqrt{2\pi z}\left(\frac ze\right)^z$ works, and lesson {{coefficients}} explains its meaning through a mountain pass.

## Problems

::: input Find $\Gamma\!\left(\frac52\right)$. You may enter an expression with `sqrt(π)`.
wrong: That is $\Gamma\left(\frac32\right)$. Multiply by another $\frac32$.
wrong: That is $\Gamma\left(\frac72\right)$, one step too many.
hint: $\frac32\cdot\frac12\cdot\Gamma\!\left(\frac12\right)$.

$\dfrac34\sqrt\pi\approx1.329$.
:::

::: input What is the residue of $\Gamma$ at $-3$?
wrong: The sign is $(-1)^3$.
wrong: The denominator is $3!$, not $3$.
hint: $\dfrac{(-1)^n}{n!}$ with $n=3$.

$\dfrac{(-1)^3}{3!}=-\dfrac16$.
:::

::: input Find $\displaystyle\int_0^\infty x^3e^{-2x}\,dx$.
wrong: That is without the factor $2$ in the exponent. The substitution $u=2x$ gives another $\frac1{2^4}$.
wrong: Divide by $2^4$, not by $2^3$.
hint: $\dfrac{n!}{a^{n+1}}$.

$\dfrac{3!}{2^4}=\dfrac38$.
:::

::: input Find $\left|\Gamma\!\left(\frac12+i\right)\right|^2$.
wrong: That is for zero imaginary part.
wrong: The argument is multiplied by $\pi$: $\ \sin\pi\left(\frac12+i\right)=\cos\pi i=\cosh\pi$.
hint: The conjugate of $\frac12+i$ is $1-\left(\frac12+i\right)$.

$\Gamma(z)\Gamma(1-z)$ at $z=\frac12+i$ equals $\dfrac\pi{\sin\pi z}=\dfrac\pi{\cosh\pi}\approx0.271$.
:::

::: input Find $\displaystyle\int_0^1\sqrt{x(1-x)}\,dx$.
wrong: Is that the area of a half-disk of radius $\frac12$? Check: $\frac12\pi\cdot\frac14$.
wrong: Do not forget $\Gamma(3)=2$ in the denominator and the square of $\frac12$ in the numerator.
hint: $B\!\left(\frac32,\frac32\right)$.

$\dfrac{\left(\sqrt\pi/2\right)^2}2=\dfrac\pi8$. The graph is a semicircle of radius $\frac12$, and the answer agrees with its area.
:::

::: quiz Why does $\Gamma$ have no zeros?
- [x] By the reflection formula: $\frac\pi{\sin\pi z}$ is never zero :: A zero of $\Gamma(z)$ could be cancelled only by a pole of $\Gamma(1-z)$, but those are at positive integers, where $\Gamma(z)=(z-1)!\ne0$.
- [ ] The integrand is positive :: For complex $z$ it is complex, and the integral does not extend to the left anyway.
- [ ] Analytic functions with poles have no zeros :: They may have: $\frac{z}{z-1}$.
:::

::: quiz $\Gamma(z+1)=z\Gamma(z)$ and $\Gamma(1)=1$. Do these two conditions determine the function uniquely?
- [ ] Yes :: Multiply $\Gamma$ by $1+\sin2\pi z$: both conditions still hold.
- [x] No, a condition on growth or convexity is also needed :: For example, the Bohr–Mollerup theorem requires $\ln\Gamma(x)$ to be convex for $x>0$.
- [ ] No, such functions do not exist at all :: We have just built one of them.
:::

::: do The lowest point
$\Gamma(1)=\Gamma(2)=1$, and the graph sags between them. Find the $x$ where it is lowest. $D$ is the derivative at this point.
:::
