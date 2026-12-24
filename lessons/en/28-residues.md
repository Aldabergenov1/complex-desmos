title: Residues
stage: Residues
short: The integral is computed from the points inside
book: 8.12, 9.3.1–9.3.4
terms: residue at infinity

A function can have an arbitrarily complicated series at the point $a$, even with infinitely many negative powers. The integral around $a$ does not care: it notices a single coefficient, $c_{-1}$. The other powers give zero. This coefficient is called the residue, that is, what remains after integration.

::: def Residue and the residue theorem
$\operatorname{Res}_a f=c_{-1}$. If there are finitely many singular points $a_1,\dots,a_m$ inside the contour $\gamma$ and none on it, then
$$\oint_\gamma f(z)\,dz=2\pi i\sum_{k=1}^m\operatorname{Res}_{a_k}f.$$
:::

The proof is short. By the deformation principle shrink the contour to small circles around each $a_k$. On each of them the integral of the Laurent series is $2\pi i\,c_{-1}$.

Cauchy's theorem and Cauchy's formula are special cases: without singularities the sum is empty, and the residue of $\frac{g(z)}{z-p}$ at $p$ is $g(p)$.

For flowing water (lesson {{vector-field}}) the theorem says: whatever was poured in inside flowed out through the boundary. The real part of a residue is the strength of a source (in units of $2\pi$), the imaginary part is responsible for a vortex. The shape of the contour, the distances to the poles and their orders do not affect the total. If the contour goes around the point $a_k$ several times, its residue is multiplied by the number of turns.

::: try Three singularities and one boundary
At $1$ there is a source of strength $1$, at $-1$ of strength $2$, at $i$ a dipole, which adds nothing. The flux through the large circle is $2\pi(1+2)$. Shrink the contour and predict the flux before you look at the number.
:::

## Computing residues

First find the order of the pole, then choose a formula.

| What is at $a$ | Residue |
|---|---|
| Removable singularity | $0$ |
| Simple pole | $\lim\limits_{z\to a}(z-a)f(z)$ |
| $f=\frac gh$, $h(a)=0$, $h'(a)\ne0$ | $\frac{g(a)}{h'(a)}$ |
| Pole of order $m$ | $\frac1{(m-1)!}\lim\limits_{z\to a}\frac{d^{m-1}}{dz^{m-1}}\big[(z-a)^mf(z)\big]$ |
| Essential | expand into a series and take $c_{-1}$ |

::: more Where these formulas come from
**Simple pole.** $f=\frac{c_{-1}}{z-a}+c_0+\dots$ Multiply by $z-a$ to get $c_{-1}+c_0(z-a)+\dots$ and let $z\to a$.

**Fraction.** $h(z)=h'(a)(z-a)+\dots$, so $(z-a)\frac{g(z)}{h(z)}\to\frac{g(a)}{h'(a)}$.

**Order $m$.** $(z-a)^mf(z)=c_{-m}+\dots+c_{-1}(z-a)^{m-1}+\dots$ After $m-1$ differentiations the lower terms vanish, and at $z=a$ what remains is $(m-1)!\,c_{-1}$.
:::

::: example Example 1: simple poles
**Given.** $f(z)=\dfrac{z+1}{z(z-2)}$, the contours $|z|=1$ and $|z|=3$.

**Step 1.** The poles are $0$ and $2$, both simple.

**Step 2.** $\operatorname{Res}_0f=\dfrac{0+1}{0-2}=-\dfrac12$, $\quad\operatorname{Res}_2f=\dfrac{2+1}{2}=\dfrac32$.

**Step 3.** Inside $|z|=1$ there is only zero: $2\pi i\cdot(-\tfrac12)$. Inside $|z|=3$ there are both points: $2\pi i\cdot1$.

**Answer:** $\boxed{-\pi i}$ and $\boxed{2\pi i}$
:::

::: example Example 2: the formula $g/h'$
**Given.** The residues of $\cot z=\dfrac{\cos z}{\sin z}$.

**Step 1.** The denominator vanishes at $\pi k$, and $(\sin z)'=\cos z\ne0$ there. All the poles are simple.

**Step 2.** $\operatorname{Res}_{\pi k}=\dfrac{\cos\pi k}{\cos\pi k}=1$.

**Answer:** $\boxed{1}$ at every point $\pi k$
:::

::: example Example 3: a pole of order two
**Given.** $f(z)=\dfrac{e^z}{(z-1)^2}$ at the point $1$.

**Step 1.** $m=2$. Multiply: $(z-1)^2f(z)=e^z$.

**Step 2.** Differentiate once and put $z=1$: $e^1$.

**Answer:** $\boxed{e}$
:::

::: try Check example 1
The line $I/2\pi i$ is the sum of the residues inside. Stretch the circle to radius $3$ and you get $1$. Move it so that only the point $2$ is inside and you get $1.5$.
:::

::: try A pole of order three
$\frac{e^z}{z^3}=\frac1{z^3}+\frac1{z^2}+\frac1{2z}+\dots$, so the residue is $\frac12$. The portrait shows the order of the pole (three color cycles), but the residue cannot be seen by eye, only the integral gives it.
:::

::: try The gamma function
Simple poles at $0,-1,-2,\dots$ The residue at $-n$ is $\frac{(-1)^n}{n!}$. Drive the circle along the axis and collect $1,\,-1,\,\tfrac12,\,-\tfrac16$.
:::

## When a series is faster than a formula

The formula with a derivative requires knowing the order of the pole and differentiating a clumsy fraction. If a function is built from sines and exponentials, it is faster to take their series and go up to the power $-1$. There is no need to go further.

::: example Example 4: a residue from a series
**Given.** The residue of $\dfrac{\sin^2z}{z^5}$ at zero.

**Step 1.** $\sin^2z=\left(z-\frac{z^3}6+\dots\right)^2=z^2-\frac{z^4}3+\dots$

**Step 2.** Divide by $z^5$: $\ \frac1{z^3}-\frac1{3z}+\dots$ The pole has order three, and the required coefficient is already visible.

**Answer:** $\boxed{-\dfrac13}$. Try to get it through the second derivative of $\frac{\sin^2z}{z^2}$ and compare the time.
:::

## A plan

1. Find all singular points and mark those inside the contour.
2. Determine the kind and the order of each.
3. Compute the residues; for simple poles try $g/h'$ first.
4. Add them, multiply by $2\pi i$, check the direction of the contour.

::: more The residue at infinity
When there are many poles inside the contour and few outside, it is easier to work outside. Define $\operatorname{Res}_\infty f=-c_{-1}$, where $c_{-1}$ comes from the expansion for large $|z|$. Then the sum of all residues, including the one at infinity, is zero.

For example, $\oint_{|z|=2}\frac{z^4}{z^5-1}dz$ has five poles inside. For large $|z|$ the integrand is $\frac1z\cdot\frac1{1-z^{-5}}=\frac1z+\frac1{z^6}+\dots$, so $c_{-1}=1$ and the integral is $2\pi i$ right away.
:::

## Problems

::: input Find the residue of $\dfrac{1}{z^2+1}$ at $i$.
wrong: The derivative of the denominator at $i$ is $2i$, the factor $i$ got lost.
wrong: $\frac1{2i}=-\frac i2$, because $\frac1i=-i$.
wrong: That is already the integral: $2\pi i\cdot\left(-\frac i2\right)=\pi$.
hint: $\dfrac{g(a)}{h'(a)}$ with $h=z^2+1$.

$\dfrac1{2z}\Big|_{z=i}=\dfrac1{2i}=-\dfrac i2$.
:::

::: input Find the residue of $\dfrac{z^2}{(z-2)^2}$ at $2$.
wrong: That is the limit of $f$ at infinity. You need a derivative here.
hint: A pole of order two: multiply by $(z-2)^2$ and differentiate.

$(z^2)'=2z$, and at $z=2$ this is $4$.
:::

::: input Find the residue of $\dfrac{\cos z}{z^2}$ at zero.
wrong: That is the coefficient of $z^{-2}$. You need the one of $z^{-1}$.
wrong: That is the coefficient of $z^0$.
hint: Expand the cosine and look at the power $-1$.

$\dfrac{\cos z}{z^2}=\dfrac1{z^2}-\dfrac12+\dots$, there is no power $-1$.
:::

::: input Find the residue of $\dfrac{1}{e^z+1}$ at $\pi i$.
wrong: $h'(\pi i)=e^{\pi i}=-1$.
hint: $h(z)=e^z+1$, $h'(z)=e^z$.

$\dfrac1{e^{\pi i}}=-1$.
:::

::: input Compute $\displaystyle\oint_{|z|=2}\frac{z}{z^2+1}\,dz$.
wrong: Both poles, $i$ and $-i$, are inside.
wrong: The residues are equal, so they add up and do not cancel.
hint: At each point $\dfrac{g}{h'}=\dfrac{z}{2z}$.

Both residues are $\frac12$, the sum is $1$.
:::

::: input Compute $\displaystyle\oint_{|z|=2}\tan z\,dz$.
wrong: Check the sign: $(\cos z)'=-\sin z$.
wrong: There are two poles inside: $\frac\pi2$ and $-\frac\pi2$.
hint: $\tan z=\dfrac{\sin z}{\cos z}$, the poles are where $\cos z=0$.

$\dfrac{\sin z}{-\sin z}=-1$ at each of the poles $\pm\frac\pi2$. The sum is $-2$, multiply by $2\pi i$.
:::

::: quiz A function is even, $f(-z)=f(z)$, and has an isolated singularity at zero. What is its residue at zero?
- [x] $0$ :: Only even powers remain in the series, and $-1$ is odd.
- [ ] $1$ :: Try $f=\frac1{z^2}$.
- [ ] It depends on the function :: No: $f(-z)=f(z)$ gives $c_n=(-1)^nc_n$, so $c_{-1}=0$.
:::

::: do Build a contour with the answer $2\pi i$
First find the residues at $0$ and $1$, then move the circle. Keep the direction as it is.
:::

::: input Find the residue of $\dfrac1{z^2\sin z}$ at zero.
wrong: That is the coefficient of $z^{-3}$.
wrong: $\frac1{1-q}=1+q+\dots$, the sign becomes plus.
hint: $\dfrac1{\sin z}=\dfrac1z\cdot\dfrac1{1-\frac{z^2}6+\dots}$

$\dfrac1{z^3}\left(1+\dfrac{z^2}6+\dots\right)=\dfrac1{z^3}+\dfrac1{6z}+\dots$
:::
