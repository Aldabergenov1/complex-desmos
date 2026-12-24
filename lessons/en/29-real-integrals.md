title: Real integrals
stage: Residues
short: What it is all for: integrals you cannot get otherwise
book: 9.3.3, 9.3.5, 9.5
terms: Dirichlet integral

Richard Feynman once bet his colleagues that he could do by other methods any integral for which they needed contours. He lost the bet. The method he competed with is this. Turn a real integral into a piece of a closed contour. The whole contour is computed with residues, and the extra piece either tends to zero or can be expressed through the original integral.

## Fractions on the whole line

Let $f=\frac PQ$ be rational, let $Q$ have no zeros on the real axis, and let the degree of $Q$ exceed the degree of $P$ by at least $2$.

::: def Integral over the line by residues
$$\int_{-\infty}^{\infty}f(x)\,dx=2\pi i\sum_{\operatorname{Im}a>0}\operatorname{Res}_af.$$
The sum runs over the poles in the upper half-plane.
:::

The contour is the segment $[-R,R]$ together with the upper semicircle of radius $R$. On the arc $|f|\le\frac{C}{R^2}$, its length is $\pi R$, and by the ML estimate the integral over the arc is at most $\frac{\pi C}{R}\to0$. That is why two extra degrees are needed.

::: example Example 1
**Given.** Find $\displaystyle\int_{-\infty}^{\infty}\frac{dx}{1+x^2}$.

**Step 1.** Take $f(z)=\frac1{1+z^2}$. The upper half-plane contains one pole, $z=i$.

**Step 2.** $\operatorname{Res}_if=\dfrac1{2i}$.

**Step 3.** The whole contour gives $2\pi i\cdot\dfrac1{2i}=\pi$ for every $R>1$, and the arc tends to zero.

**Answer:** $\boxed{\pi}$. It agrees with $\arctan x\big|_{-\infty}^{\infty}$.
:::

::: try The arc hands everything to the segment
$I$ is the arc and $J$ is the segment. Increase $R$: $I$ goes to zero, $J$ goes to $\pi$, and the sum does not move. Make $R$ less than $1$: the pole is outside and the sum becomes zero.
:::

::: example Example 2: two poles
**Given.** Find $\displaystyle\int_{-\infty}^{\infty}\frac{dx}{1+x^4}$.

**Step 1.** $z^4=-1$ has the roots $e^{i\pi/4},e^{3i\pi/4},e^{5i\pi/4},e^{7i\pi/4}$. The first two are in the upper half.

**Step 2.** $\operatorname{Res}_a=\dfrac1{4a^3}=\dfrac{a}{4a^4}=-\dfrac a4$, because $a^4=-1$.

**Step 3.** The sum is $-\frac14\left(e^{i\pi/4}+e^{3i\pi/4}\right)=-\frac14\cdot i\sqrt2$.

**Step 4.** Multiply: $2\pi i\cdot\left(-\frac{i\sqrt2}4\right)=\frac{\pi\sqrt2}{2}$.

**Answer:** $\boxed{\dfrac{\pi}{\sqrt2}}$
:::

::: more A check by Feynman's method
His favorite trick was to introduce a parameter and differentiate with respect to it. From $\displaystyle\int_{-\infty}^\infty\frac{dx}{x^2+a^2}=\frac\pi a$ the derivative with respect to $a$ gives

$$\int_{-\infty}^\infty\frac{-2a\,dx}{(x^2+a^2)^2}=-\frac\pi{a^2}.$$

For $a=1$ we get $\displaystyle\int_{-\infty}^\infty\frac{dx}{(x^2+1)^2}=\frac\pi2$ without a single residue. Compare it with the answer to the problem below.
:::

## With sine and cosine

Let us find $\displaystyle\int_{-\infty}^{\infty}\frac{\cos x}{1+x^2}\,dx$. We cannot substitute $\cos z$: it grows both up and down the imaginary axis, and the arc does not vanish. The exponential helps. For $k>0$

$$|e^{ikz}|=e^{-ky},$$

which is at most one in the upper half-plane. And the cosine is a real part: $\cos kx=\operatorname{Re}e^{ikx}$.

::: example Example 3
**Given.** $\displaystyle\int_{-\infty}^{\infty}\frac{\cos x}{1+x^2}\,dx$.

**Step 1.** Take $f(z)=\dfrac{e^{iz}}{1+z^2}$, with the pole $i$ in the upper half.

**Step 2.** $\operatorname{Res}_if=\dfrac{e^{i\cdot i}}{2i}=\dfrac{e^{-1}}{2i}$.

**Step 3.** $\displaystyle\int_{-\infty}^\infty\frac{e^{ix}}{1+x^2}dx=\frac\pi e$. Its real part is the integral we want, and the imaginary part says $\int\frac{\sin x}{1+x^2}dx=0$.

**Answer:** $\boxed{\dfrac\pi e\approx1.1557}$
:::

::: try The exponential fades at the top
The top of the portrait is darker: $|f|$ is small there. That is why we take the upper arc. Below, $e^{iz}$ grows and the arc would not vanish.
:::

::: def Jordan's lemma
If $k>0$ and $|g(z)|\le M_R$ on the upper semicircle of radius $R$, where $M_R\to0$, then $\displaystyle\int_{\text{arc}}g(z)e^{ikz}\,dz\to0$.
:::

Thanks to it, one extra degree is enough when an exponential is present. For $k<0$ close the contour below: it is then traversed clockwise, so a minus sign appears in front of the sum of residues.

::: more Proof of the lemma
On the arc $|e^{ikz}|=e^{-kR\sin t}$. For $t\in[0,\frac\pi2]$ we have $\sin t\ge\frac{2t}\pi$ (the sine is concave). Hence

$$\left|\int\right|\le M_R\cdot2\int_0^{\pi/2}e^{-2kRt/\pi}R\,dt\le M_R\cdot\frac{\pi}{k}\to0.$$
:::

::: more A pole on the axis: the Dirichlet integral
We want $\int_{-\infty}^\infty\frac{\sin x}xdx$. The function $\frac{e^{iz}}z$ has a pole at zero, right on the contour. Go around it along a small upper semicircle; it runs clockwise and in the limit gives half of a full trip: $-\pi i\operatorname{Res}_0=-\pi i$.

There are no singularities inside the contour, and the large arc vanishes by Jordan's lemma, so $\text{p.v.}\int\frac{e^{ix}}xdx-\pi i=0$. The imaginary part gives $\int_{-\infty}^\infty\frac{\sin x}xdx=\pi$.
:::

## Over a period: the substitution $z=e^{it}$

If the integrand is a fraction in $\cos t$ and $\sin t$ on $[0,2\pi]$, the contour is already there: the unit circle. Substitute

$$\cos t=\frac12\left(z+\frac1z\right),\qquad\sin t=\frac1{2i}\left(z-\frac1z\right),\qquad dt=\frac{dz}{iz}.$$

::: example Example 4
**Given.** $\displaystyle\int_0^{2\pi}\frac{dt}{2+\cos t}$.

**Step 1.** $2+\cos t=\dfrac{z^2+4z+1}{2z}$, so the integral equals $\displaystyle\oint_{|z|=1}\frac{2\,dz}{i(z^2+4z+1)}$.

**Step 2.** The roots are $-2\pm\sqrt3$. Only $a=-2+\sqrt3\approx-0.27$ is inside the disk.

**Step 3.** The residue is $\dfrac{2}{i(2a+4)}=\dfrac{2}{i\cdot2\sqrt3}=\dfrac1{i\sqrt3}$. Multiply by $2\pi i$.

**Answer:** $\boxed{\dfrac{2\pi}{\sqrt3}}$
:::

::: try One pole inside, one outside
The integral sees only the pole inside the circle. Stretch the circle to radius $4$: the second pole joins with the opposite residue, and the sum vanishes.
:::

## Sums of series

The function $\pi\cot\pi z$ has simple poles at all the integers, and every residue is $1$ (example 2 of lesson {{residues}}). Multiply it by $f(z)$: the residue at $n$ becomes $f(n)$. The sum of a series has turned into a sum of residues.

::: def Sum of a series by residues
If $|f(z)|\le\frac{C}{|z|^2}$ for large $|z|$, then the sum of all residues of $\pi\cot(\pi z)f(z)$ is zero. So the sum of $f(n)$ over the integers $n$ (except the poles of $f$) equals minus the sum of the residues at the poles of $f$.
:::

The contour here is a large square passing between the integers. On it $\cot\pi z$ is bounded, and the integral tends to zero.

::: example Example 5: the sum of inverse squares
**Given.** $\displaystyle\sum_{n=1}^\infty\frac1{n^2}$.

**Step 1.** $f=\frac1{z^2}$. At zero there is a pole of order three: $\pi\cot\pi z=\frac1z-\frac{\pi^2z}{3}-\dots$, so the residue of $\frac{\pi\cot\pi z}{z^2}$ is $-\frac{\pi^2}3$.

**Step 2.** The sum over all $n\ne0$ is $\frac{\pi^2}3$. The terms with $n$ and $-n$ are equal, so take half.

**Answer:** $\boxed{\dfrac{\pi^2}{6}}$
:::

::: try Poles at the integers
Stretch the circle to the radii $1.5$, $2.5$, $3.5$. To the residue at zero you add $2$, then $2\cdot\frac14$, then $2\cdot\frac19$, and the sum creeps to zero.
:::

## Which method to choose

| Integral | Contour | What to take |
|---|---|---|
| $\int_{-\infty}^\infty\frac{P}{Q}\,dx$ | semicircle | $f(z)=\frac PQ$ |
| $\int_{-\infty}^\infty\frac PQ\cos kx\,dx$ | semicircle | $f(z)=\frac PQe^{ikz}$, then $\operatorname{Re}$ |
| $\int_0^{2\pi}R(\cos t,\sin t)\,dt$ | $\lvert z\rvert=1$ | substitute $z=e^{it}$ |
| $\int_0^\infty$ of an even function | semicircle | half of the integral over the line |

If no row of the table fits, a contour is invented for the problem, see lesson {{clever-contours}}. Lesson {{series-sums}} deals with sums of series in detail.

## Problems

::: input Find $\displaystyle\int_{-\infty}^{\infty}\frac{dx}{x^2+9}$.
wrong: The residue at $3i$ is $\frac1{6i}$, not $\frac1{18i}$.
wrong: The pole here is at $3i$, not at $i$.
hint: The pole is $3i$, the residue is $\dfrac1{2\cdot3i}$.

$2\pi i\cdot\dfrac1{6i}=\dfrac\pi3$.
:::

::: input Find $\displaystyle\int_{-\infty}^{\infty}\frac{dx}{(1+x^2)^2}$.
wrong: Check the residue: $\left(\frac1{(z+i)^2}\right)'=-\frac2{(z+i)^3}$.
wrong: The pole has order two, so you need the formula with a derivative.
hint: The pole $i$ has order two: $\dfrac{d}{dz}\dfrac1{(z+i)^2}$ at $z=i$.

$-\dfrac{2}{(2i)^3}=-\dfrac2{-8i}=\dfrac1{4i}$, multiply by $2\pi i$: $\dfrac\pi2$.
:::

::: input Find $\displaystyle\int_{-\infty}^{\infty}\frac{\cos2x}{1+x^2}\,dx$.
wrong: That is the answer for $\cos x$. Here you need $e^{2iz}$ at $i$.
wrong: The factor $2$ stands only in the exponent.
hint: $f(z)=\dfrac{e^{2iz}}{1+z^2}$.

$2\pi i\cdot\dfrac{e^{-2}}{2i}=\dfrac{\pi}{e^2}\approx0.425$.
:::

::: input Find $\displaystyle\int_0^{2\pi}\frac{dt}{5+4\cos t}$.
wrong: You cannot drop the cosine, even though its average is zero.
wrong: The integrand is positive. Check which pole is inside.
hint: After the substitution the denominator is $2z^2+5z+2=(2z+1)(z+2)$.

$\displaystyle\oint\frac{dz}{i(2z+1)(z+2)}$, with $z=-\frac12$ inside. The residue is $\dfrac1{i\cdot2\cdot\frac32}=\dfrac1{3i}$, the answer is $\dfrac{2\pi}3$.
:::

::: input Find $\displaystyle\int_0^{\infty}\frac{dx}{1+x^4}$.
wrong: That is the integral over the whole line. The function is even, so take half.
hint: Use the result of example 2.

$\dfrac12\cdot\dfrac{\pi}{\sqrt2}\approx1.11$.
:::

::: input Find $\displaystyle\int_{-\infty}^{\infty}\frac{x^2\,dx}{(x^2+1)(x^2+4)}$.
wrong: Do not lose the residue at $i$: its sign is opposite to that of the other one.
hint: The poles are $i$ and $2i$. At $a$ put $z^2=a^2$ everywhere except in the vanishing factor.

$\operatorname{Res}_i=\dfrac{-1}{2i\cdot3}$, $\operatorname{Res}_{2i}=\dfrac{-4}{(-3)\cdot4i}=\dfrac1{3i}$. The sum is $\dfrac1{6i}$, the answer is $\dfrac\pi3$.
:::

::: quiz The integrand is $\dfrac{e^{-3ix}}{x^2+1}$. On which side should the contour be closed?
- [ ] Above :: $|e^{-3iz}|=e^{3y}$, which grows above.
- [x] Below :: For $y<0$ the factor $e^{3y}$ fades. The contour is then clockwise, do not forget the minus sign.
- [ ] It does not matter :: The arc vanishes only where the exponential is bounded.
:::

::: do Compute an integral with the calculator
In the line for $f$ type the function for the integral $\displaystyle\int_{-\infty}^\infty\frac{dx}{x^2+4x+5}$ and look at $S$. Where is the pole? Is $R=4$ enough?
:::

::: input Find $\displaystyle\sum_{n=1}^\infty\frac1{n^4}$. The expansion $\pi\cot\pi z=\frac1z-\frac{\pi^2}{3}z-\frac{\pi^4}{45}z^3-\dots$ will help.
wrong: That is the sum over all nonzero $n$. You need half of it.
wrong: All the terms of the series are positive.
hint: The residue of $\dfrac{\pi\cot\pi z}{z^4}$ at zero is the coefficient of $z^3$.

The residue at zero is $-\dfrac{\pi^4}{45}$, the sum over $n\ne0$ is $\dfrac{\pi^4}{45}$, and half of it is $\dfrac{\pi^4}{90}\approx1.0823$.
:::

::: input Find $\displaystyle\int_{-\infty}^\infty\frac{x\sin x}{x^2+1}\,dx$.
wrong: The product of two odd functions is even.
wrong: The residue is $\frac{i e^{-1}}{2i}=\frac1{2e}$, multiply by $2\pi i$ and take the imaginary part.
hint: $f(z)=\dfrac{z\,e^{iz}}{z^2+1}$, one extra degree is enough by Jordan's lemma.

$2\pi i\cdot\dfrac{i\,e^{-1}}{2i}=\dfrac{\pi i}e$, the imaginary part is $\dfrac\pi e$.
:::

::: input Find $\displaystyle\int_0^{2\pi}\frac{\sin^2t}{5-4\cos t}\,dt$.
wrong: Check the residue at zero: the pole there has order two.
wrong: That is the integral without the sine in the numerator.
hint: After the substitution there are two poles inside the circle: $0$ of order two and $\frac12$.

The integral equals $\displaystyle-\frac i4\oint\frac{(z^2-1)^2}{z^2(2z-1)(z-2)}dz$. The residues of the fraction are $\frac54$ at zero and $-\frac34$ at $\frac12$. The sum is $\frac12$, and $-\frac i4\cdot2\pi i\cdot\frac12=\frac\pi4$.
:::
