title: Sums of series and the sine as a product
stage: Residues
short: Where π comes from in a sum of squares
book: 9.3.4–9.3.5, 9.5

The Bernoullis could not find the sum $1+\frac14+\frac19+\frac1{16}+\dots$ Euler did it in 1734 and got $\frac{\pi^2}6$. Where did $\pi$ come from among the integers? From a function whose poles are the integer points.

## A function that stands on the integers

In lesson {{real-integrals}} we already used the fact that $\pi\cot\pi z$ has a simple pole with residue $1$ at every integer. After multiplication by $f(z)$ the residue at $n$ becomes $f(n)$. Surround everything by a huge square on which the integral vanishes, and

$$\sum_{n}f(n)=-\sum_{\text{poles of }f}\operatorname{Res}\bigl(\pi\cot(\pi z)f(z)\bigr).$$

::: more Why the integral over the square vanishes
Take the square with vertices $\left(N+\frac12\right)(\pm1\pm i)$. On the vertical sides $z=\pm\left(N+\frac12\right)+iy$, and

$$|\cot\pi z|=\left|\frac{1-e^{-2\pi y}}{1+e^{-2\pi y}}\right|\le1.$$

On the horizontal ones $|\cot\pi z|$ is almost $1$, because one of the two exponentials is much larger than the other. So on the whole square $|\pi\cot\pi z|\le2\pi$. The function satisfies $|f|\le\frac C{N^2}$, the perimeter is $8N+4$, and the ML estimate gives zero in the limit.
:::

::: example Example: a shifted sum
**Given.** $\displaystyle\sum_{n=-\infty}^\infty\frac1{n^2+a^2}$, $a>0$.

**Step 1.** The poles of $f(z)=\frac1{z^2+a^2}$ are $\pm ia$.

**Step 2.** The residue at $ia$ is $\dfrac{\pi\cot(\pi ia)}{2ia}$. Since $\cot(iy)=-i\coth y$, it equals $-\dfrac\pi{2a}\coth\pi a$. At $-ia$ it is the same.

**Answer:** $\boxed{\dfrac\pi a\coth\pi a}$. For large $a$ this is almost $\frac\pi a$, that is $\displaystyle\int_{-\infty}^\infty\frac{dx}{x^2+a^2}$: the sum hardly differs from the area.
:::

::: try A balance of residues
The poles on the axis give the positive terms $\frac1{n^2+1}$, the poles $\pm i$ give negative ones. Stretch the circle to $1.5$, $2.5$, $3.5$: the sum creeps toward zero.
:::

## Alternating signs

If we take $\dfrac\pi{\sin\pi z}$, the poles stay in the same places and the residues become $(-1)^n$. This is how alternating sums are computed.

::: def The rule for alternating signs
$$\sum_n(-1)^nf(n)=-\sum_{\text{poles of }f}\operatorname{Res}\frac{\pi f(z)}{\sin\pi z}.$$
:::

::: guess And the sum of cubes?
Try to find $\displaystyle\sum_{n=1}^\infty\frac1{n^3}$ in the same way. What goes wrong?
---
The sum runs over all integers $n$, and for an odd power the terms with $n$ and $-n$ are opposite. You get the true equality $0=0$. Nobody knows a short formula for this sum. In 1978 Apéry proved that the number is irrational.
:::

## The sine is a polynomial with infinitely many roots

Take $f(z)=\dfrac1{(z-w)^2}$ with a non-integer $w$. It has one pole of order two, and the residue is the derivative of $\pi\cot\pi z$ at $w$, that is $-\dfrac{\pi^2}{\sin^2\pi w}$. So

$$\frac{\pi^2}{\sin^2\pi w}=\sum_{n=-\infty}^\infty\frac1{(w-n)^2}.$$

The periodicity of the sine is visible at once: when $w$ is replaced by $w+1$, the terms just move by one place.

Integrate this equality twice, keeping track of the constants. First comes the cotangent, then the logarithm of the sine, and after exponentiation a product remains.

::: def Euler's formulas
$$\pi\cot\pi z=\frac1z+\sum_{n=1}^\infty\frac{2z}{z^2-n^2},\qquad\sin\pi z=\pi z\prod_{n=1}^\infty\left(1-\frac{z^2}{n^2}\right).$$
:::

The second formula factors the sine by its roots, like a polynomial in lesson {{roots}}. The roots of $\sin\pi z$ are all the integers, and every pair $\pm n$ gives the factor $1-\frac{z^2}{n^2}$.

::: try Assemble the sine from its roots
$P$ is the product of the first four pairs. Switch between the portraits of $f$ and $P$: near zero they are almost the same, and farther away the polynomial runs out of roots. Add the factor `(1-z^2/25)`.
:::

::: example How Euler reasoned
**Given.** Find $\displaystyle\sum\frac1{n^2}$ by comparing two expressions for the sine.

**Step 1.** The series: $\sin\pi z=\pi z-\dfrac{\pi^3z^3}6+\dots$

**Step 2.** The product: to get $z^3$, take $-\frac{z^2}{n^2}$ from one bracket and ones from the others. The coefficient is $-\pi\sum\frac1{n^2}$.

**Step 3.** Equate them: $\pi\sum\dfrac1{n^2}=\dfrac{\pi^3}6$.

**Answer:** $\boxed{\dfrac{\pi^2}6}$
:::

## Sums as broken lines

There is another way: notice that a series is the value of a known function on the boundary of the disk of convergence. From the series of the logarithm (lesson {{logarithm}})

$$\sum_{n=1}^\infty\frac{e^{ina}}n=-\ln\left(1-e^{ia}\right),\qquad0<a<2\pi.$$

The imaginary part on the right is $\frac{\pi-a}2$. The result is a strange sum: $\displaystyle\sum\frac{\sin na}n=\frac{\pi-a}2$, sines add up to a straight line.

::: try A spiral to the logarithm
Every link is shorter than the previous one and turned by the angle $a$. The broken line winds around $w$. Change $a$ and watch the height of the point: it is $\frac{\pi-a}2$. For small $a$ the links hardly turn, and the road to the target is long.
:::

## Problems

::: input Find $\displaystyle\sum_{n=1}^\infty\frac1{n^2+1}$.
wrong: That is the sum over all integers $n$, including zero.
wrong: First subtract the term with $n=0$, then divide by two.
hint: Subtract the term $n=0$ from $\pi\coth\pi$ and divide by two. Hyperbolic functions are typed `cosh` and `sinh`.

$\dfrac{\pi\coth\pi-1}2\approx1.0767$.
:::

::: input Find $1-\dfrac14+\dfrac19-\dfrac1{16}+\dots$
wrong: That is the sum without alternating signs.
wrong: The first term is $+1$, the sum is positive.
hint: The residue of $\dfrac{\pi}{z^2\sin\pi z}$ at zero is $\dfrac{\pi^2}6$.

The sum of $\frac{(-1)^n}{n^2}$ over $n\ne0$ is $-\frac{\pi^2}6$. Take half and change the sign.
:::

::: input Find the sum over odd numbers: $1+\dfrac19+\dfrac1{25}+\dfrac1{49}+\dots$
wrong: You cannot take half: the even terms are smaller than the odd ones.
wrong: That is the sum over even numbers.
hint: From the whole sum subtract $\displaystyle\sum\frac1{(2n)^2}=\frac14\cdot\frac{\pi^2}6$.

$\dfrac{\pi^2}6-\dfrac{\pi^2}{24}=\dfrac{\pi^2}8$.
:::

::: input What is $\displaystyle\prod_{n=1}^\infty\left(1-\frac1{4n^2}\right)$?
wrong: All the factors are less than one.
wrong: The factors quickly approach one, the product is not zero.
hint: Substitute $z=\frac12$ into the product for the sine.

$\sin\frac\pi2=1=\frac\pi2\prod\left(1-\frac1{4n^2}\right)$. This is Wallis's formula.
:::

::: input Find $\sin1+\dfrac{\sin2}2+\dfrac{\sin3}3+\dots$ (angles in radians).
wrong: That is the limit as $a\to0$.
wrong: Check the sign: the first term $\sin1>0$ is the largest.
hint: $\dfrac{\pi-a}2$ with $a=1$.

$\dfrac{\pi-1}2\approx1.071$.
:::

::: quiz Why do we take $\dfrac\pi{\sin\pi z}$ and not $\pi\cot\pi z$ for $\displaystyle\sum\frac{(-1)^n}{n^2+1}$?
- [ ] The cotangent has no poles at the integers :: It does, with residue $1$ at each.
- [x] The residues of $\dfrac\pi{\sin\pi z}$ at the integers are $(-1)^n$ :: $\dfrac\pi{\pi\cos\pi n}=(-1)^n$, the required sign appears by itself.
- [ ] The sine decays at infinity :: On the plane it grows, and this is why $\frac1{\sin\pi z}$ is small on a large square.
:::

::: quiz What happens if the factor with $n=3$ is removed from the product for the sine?
- [x] The function loses its zeros at $\pm3$ :: Every factor is responsible for its own pair of roots.
- [ ] The function becomes a polynomial :: There are still infinitely many factors.
- [ ] Nothing changes :: The function gets divided by $1-\frac{z^2}9$.
:::

::: do Collect a sum with a circle
The residue at $n\ne0$ is $\frac1{n^2}$. Place the circle so that it collects $1+\frac14$, and do not touch zero.
:::
