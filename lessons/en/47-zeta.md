title: The zeta function
stage: Gamma and zeta
short: Why people write that 1+2+3+… is −1/12

The internet loves to show the equality $1+2+3+\dots=-\frac1{12}$. The sum of the positive integers is of course infinite. But the function that adds powers really does have the value $-\frac1{12}$ at the right point, and the number can be computed in half a page. The same function knows everything about prime numbers.

## The series and its border

::: def The zeta function
$$\zeta(s)=\sum_{n=1}^\infty\frac1{n^s}=1+\frac1{2^s}+\frac1{3^s}+\dots,\qquad\operatorname{Re}s>1.$$
Here $n^{-s}=e^{-s\ln n}$, so $s$ can be any complex number.
:::

The modulus of a term is $\frac1{n^{\operatorname{Re}s}}$, so for $\operatorname{Re}s>1$ the series converges. For $s=2$ it gives $\frac{\pi^2}6$ from lesson {{series-sums}}, for $s=1$ it is the harmonic series, which diverges.

::: try A spiral around the answer
The broken line adds $n^{-p}$. Every step is shorter than the previous one and turned, but the turns get slower, and in the end the line unwinds in wide loops. Move $p$ to the left through the line $\operatorname{Re}p=1$. The spiral no longer converges, but its loops still go around the point $w=\zeta(p)$: the function exists even where the series does not.
:::

## Primes inside

::: def Euler's product
$$\zeta(s)=\prod_p\frac1{1-p^{-s}},$$
the product over all primes $p$, $\operatorname{Re}s>1$.
:::

Every factor is a geometric series $1+p^{-s}+p^{-2s}+\dots$ Expand the brackets: choosing a power of a prime from each, we get all positive integers. Each occurs exactly once, because factorization into primes is unique.

::: guess There are infinitely many primes
How can Euler's product show that there are infinitely many primes?
---
If there were finitely many, the product would tend to a finite number as $s\to1$. But $\zeta(s)$ grows to infinity, because the harmonic series diverges.
:::

::: example Example: coprime numbers
**Given.** Two random positive integers. What is the probability that they have no common divisors?

**Step 1.** Both are divisible by a prime $p$ with probability $\frac1{p^2}$.

**Step 2.** For different primes this is independent, so multiply $1-\frac1{p^2}$.

**Answer:** $\boxed{\dfrac1{\zeta(2)}=\dfrac6{\pi^2}\approx0.61}$
:::

::: try Four primes against all of them
$E$ is the first four factors. For large $s$ they give an almost exact answer, for $s$ near $1$ all primes are needed. Switch to the portrait of $f$: the poles of $E$ stand on the imaginary axis, while $\zeta$ has a single pole at $1$.
:::

## Continuation through alternating signs

Take the series with alternating signs: $\eta(s)=1-\frac1{2^s}+\frac1{3^s}-\frac1{4^s}+\dots$ It converges already for $\operatorname{Re}s>0$. It differs from zeta by twice the sum over even numbers:

$$\eta(s)=\zeta(s)-2\cdot2^{-s}\zeta(s).$$

::: def Zeta to the left of one
$$\zeta(s)=\frac{\eta(s)}{1-2^{1-s}}.$$
The continuation is analytic on the whole plane except for a simple pole $s=1$ with residue $1$.
:::

::: more Why the residue is 1 and there are no other poles
Near $s=1$: $\ 1-2^{1-s}\approx(s-1)\ln2$, and $\eta(1)=1-\frac12+\frac13-\dots=\ln2$. The quotient behaves like $\frac1{s-1}$.

The denominator also vanishes at the points $1+\frac{2\pi ik}{\ln2}$. There $\eta$ is zero too, and no poles appear. The easiest way to see it is to do the same with threes instead of twos: the suspicious points turn out to be different.
:::

::: example Example: where $-\frac1{12}$ comes from
**Given.** Find $\zeta(-1)$, that is, the value that the continuation assigns to the sum $1+2+3+\dots$

**Step 1.** $\eta(-1)=1-2+3-4+\dots$ This series diverges, but the power series $1-2x+3x^2-\dots=\dfrac1{(1+x)^2}$ has the limit $\dfrac14$ as $x\to1$. It agrees with the continuation.

**Step 2.** $1-2^{1-(-1)}=1-4=-3$.

**Answer:** $\boxed{\zeta(-1)=\dfrac{1/4}{-3}=-\dfrac1{12}}$
:::

This number has not become an ordinary sum. The correct way to write it is $\zeta(-1)=-\frac1{12}$. In physics such values appear for good reason: for example, in the computation of the Casimir force between two mirrors what remains is exactly the finite part given by zeta.

::: try The portrait
The only pole is at $1$. On the left there are zeros $-2,-4,-6,\dots$ on the axis: so the continuation assigns zero to the sum $1^2+2^2+3^2+\dots$ Move the view up to $14i$ and look for another zero there, the next two lessons are about it.
:::

## Problems

::: input Find the sum over odd numbers: $1+\dfrac1{3^4}+\dfrac1{5^4}+\dots$ It is known that $\zeta(4)=\dfrac{\pi^4}{90}$.
wrong: Even terms are smaller than odd ones, you cannot divide by two.
wrong: That is the sum over even numbers: $\frac1{16}\zeta(4)$.
hint: Remove the factor with $p=2$ from Euler's product.

$\left(1-\dfrac1{16}\right)\dfrac{\pi^4}{90}=\dfrac{\pi^4}{96}\approx1.0147$.
:::

::: input What is $\zeta(0)$?
wrong: That is $\eta(0)$. Divide by $1-2$.
wrong: The first term alone is not enough.
hint: $\eta(0)=1-1+1-\dots$, the limit of $\dfrac1{1+x}$ as $x\to1$.

$\dfrac{1/2}{1-2}=-\dfrac12$.
:::

::: input What value does the series $1-8+27-64+\dots=\eta(-3)$ get? It is known that $\zeta(-3)=\dfrac1{120}$.
wrong: The factor $1-2^4$ is negative.
wrong: The exponent $1-s$ at $s=-3$ is $4$.
hint: $\eta(s)=(1-2^{1-s})\zeta(s)$.

$-15\cdot\dfrac1{120}=-\dfrac18$.
:::

::: input Find $\displaystyle\prod_p\left(1+\frac1{p^2}\right)$ over all primes.
wrong: That is $\prod\frac1{1-p^{-2}}$.
wrong: That is $\prod\left(1-p^{-2}\right)$.
hint: $1+x=\dfrac{1-x^2}{1-x}$ with $x=p^{-2}$.

$\dfrac{\zeta(2)}{\zeta(4)}=\dfrac{\pi^2}6\cdot\dfrac{90}{\pi^4}=\dfrac{15}{\pi^2}\approx1.52$.
:::

::: input Find $\displaystyle\oint\zeta(s)\,ds$ over the circle $|s|=2$ counterclockwise.
wrong: There is a pole $s=1$ inside.
wrong: $\zeta(0)=-\frac12$ is a value, not a residue.
hint: There is one pole, its residue is $1$.

Zeta has no other singular points.
:::

::: quiz In what sense is "$1+2+3+\dots=-\frac1{12}$" true?
- [ ] The partial sums tend to $-\frac1{12}$ :: They grow to infinity.
- [x] It is the value of the analytic continuation of zeta at $-1$ :: The series itself diverges there, but the function is defined.
- [ ] In no sense, it is a mistake :: As an equality for an ordinary sum it is, but the number $\zeta(-1)$ is real.
:::

::: quiz Why does $\zeta$ have no zeros for $\operatorname{Re}s>1$?
- [x] A convergent product of non-zero factors is not zero :: Every factor $\frac1{1-p^{-s}}$ is non-zero, and the product converges absolutely.
- [ ] All the terms are positive :: For complex $s$ they are complex.
- [ ] There are no poles there :: The absence of poles says nothing about zeros.
:::

::: do When the sum equals two
As $s\to\infty$ the sum tends to $1$, as $s\to1$ to infinity. Find the real $s$ for which it is exactly $2$. The tolerance is small, you may need to type three digits after the point.
:::
