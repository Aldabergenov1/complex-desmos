title: Zeros and prime numbers
stage: Gamma and zeta
short: The staircase of primes is made of waves

Primes are scattered haphazardly: $89$ and $97$ are far apart, $101$ and $103$ are close. But if they are counted on average, order appears, and the deviations from it are described by the zeros of the zeta function. Every zero adds one wave, and these waves add up to the exact staircase of primes.

## How many zeros below a given height

The Riemann hypothesis is verified numerically, and for this we must know that no zero has been missed. The argument principle counts them (lesson {{winding}}): go around a rectangle that surrounds the critical strip and see how many turns the image has made.

::: try A counter of zeros
$N$ is the number of zeros between the heights $5$ and $T$. Raise $T$: the counter jumps at $14.13$, $21.02$, $25.01$, $30.42$, $32.94$. $A$ is a smooth estimate, it runs through the middle of the steps.
:::

::: def The Riemann–von Mangoldt formula
The number of zeros with $0<\operatorname{Im}\rho\le T$ is approximately
$$\frac T{2\pi}\ln\frac T{2\pi e}+\frac78.$$
:::

The logarithmic term comes from the gamma factor: Stirling's formula makes it easy to compute how much $\Gamma\!\left(\frac s2\right)$ turns along the contour. Then two numbers are compared. The argument principle gives all the zeros in the rectangle, and the sign changes from lesson {{functional-equation}} give the zeros on the line. If the numbers are equal, the hypothesis is true at this height.

## The staircase

It is more convenient to count primes with a weight. For every prime $p$ and every power of it we add $\ln p$.

::: def The Chebyshev function
$$\psi(x)=\sum_{p^k\le x}\ln p.$$
For example, $\psi(4)=\ln2+\ln3+\ln2$: for $2$, $3$ and $4=2^2$.
:::

The weight is not chosen at random. From Euler's product

$$-\frac{\zeta'(s)}{\zeta(s)}=\sum_p\sum_{k\ge1}\frac{\ln p}{p^{ks}}=s\int_1^\infty\psi(x)\,x^{-s-1}\,dx.$$

The substitution $x=e^t$ turns the right-hand side into a Laplace transform. So $\psi$ can be recovered by residues, as in lesson {{inverse-laplace}}: $\psi(x)$ is the sum of the residues of $-\dfrac{\zeta'(s)}{\zeta(s)}\cdot\dfrac{x^s}s$.

::: example Example: collecting the residues
**Given.** Find all residues of $-\dfrac{\zeta'}{\zeta}\cdot\dfrac{x^s}s$.

**Step 1.** The pole of zeta $s=1$: the logarithmic derivative has residue $-1$, with the minus sign $+1$. The contribution is $x$.

**Step 2.** Every zero $\rho$ contributes $-\dfrac{x^\rho}\rho$.

**Step 3.** The point $s=0$ contributes $-\dfrac{\zeta'(0)}{\zeta(0)}=-\ln2\pi$.

**Step 4.** The trivial zeros $-2k$ give $\sum\dfrac{x^{-2k}}{2k}=-\dfrac12\ln\left(1-x^{-2}\right)$.

**Answer:**
$$\boxed{\psi(x)=x-\sum_\rho\dfrac{x^\rho}\rho-\ln2\pi-\dfrac12\ln\left(1-x^{-2}\right)}$$
:::

This is an exact equality, not an approximation (at the jumps it gives the middle of the step).

::: try Waves add up to a staircase
The staircase is $\psi(x)$, the curve is the formula. For $k=m=0$ only the smooth part is visible. Turn on $k$: the waves of the first three zeros are added, and the curve begins to follow the steps. Turn on $m$, which is seven more zeros. Primes and their powers are visible as places of steep rise, although there is not a single prime in the formula.
:::

## The prime number theorem

The term of a zero $\rho=\beta+i\tau$ grows as $x^\beta$ and oscillates with $\cos(\tau\ln x)$. The main term $x$ defeats all the waves if the zeros have $\beta<1$.

::: def The prime number theorem
$\psi(x)\sim x$, and the number of primes up to $x$ is $\pi(x)\sim\dfrac x{\ln x}$. Near a large $x$ about one number in $\ln x$ is prime.
:::

Hadamard and de la Vallée Poussin proved it independently in 1896. The decisive step is to show that there are no zeros on the line $\operatorname{Re}s=1$.

::: more Why there are no zeros on the line Re s = 1
For any angle $3+4\cos\alpha+\cos2\alpha=2(1+\cos\alpha)^2\ge0$. By Euler's product $\ln|\zeta(\sigma+it)|=\sum\frac{\cos(kt\ln p)}{kp^{k\sigma}}$, so for $\sigma>1$
$$|\zeta(\sigma)|^3\,|\zeta(\sigma+it)|^4\,|\zeta(\sigma+2it)|\ge1.$$
Let $\zeta(1+it)=0$. As $\sigma\to1$, the first factor grows as $(\sigma-1)^{-3}$, the second decays at least as $(\sigma-1)^4$, and the third is bounded. The product tends to zero, but it must be at least one.
:::

::: guess What the Riemann hypothesis gives
If all zeros have $\beta=\frac12$, how accurate does the estimate $\psi(x)\approx x$ become?
---
The waves grow only as $\sqrt x$, and the error is at most $\sqrt x\,\ln^2x$ times some constant. For numbers of a hundred digits this means that about half of the digits are right. Without the hypothesis the proven estimates are much weaker.
:::

::: try A walk along the critical line
This is the path of the point $\zeta\left(\frac12+it\right)$ for $t$ from $0$ to $T$. It starts at $-1.46$ and passes exactly through zero again and again. Replace $0.5$ by `0.6` in both rows: the loops will miss it.
:::

## Problems

::: input Find $\psi(10)$. You may enter an expression with `ln`.
wrong: That is only the primes $2,3,5,7$. Add the powers $4$, $8$ and $9$.
wrong: That is how many primes there are up to ten, but $\psi$ adds logarithms.
hint: $\ln2$ each for $2,4,8$ and $\ln3$ each for $3,9$.

$e^{\psi(n)}$ is the least common multiple of the numbers from $1$ to $n$, here $2520$.
:::

::: input Use the Riemann–von Mangoldt formula to estimate the number of zeros up to the height $T=100$. Round to an integer.
wrong: Do not forget $\frac78$.
wrong: The logarithm contains $\frac T{2\pi e}$, not $\frac T{2\pi}$.
hint: $\dfrac{100}{2\pi}\approx15.915$, $\ \ln\dfrac{15.915}e\approx1.767$.

$15.915\cdot1.767+0.875\approx29.0$. There are indeed $29$ zeros.
:::

::: input Approximately what share of numbers near $e^{20}\approx4.85\cdot10^8$ are prime?
wrong: Half of them are odd, but there are far fewer primes.
wrong: A share is less than one: turn it over.
hint: The density is $\dfrac1{\ln x}$.

About one in twenty is prime.
:::

::: input The wave of the first zero, $\tau\approx14.13$, oscillates as $\cos(\tau\ln x)$. By what factor must $x$ grow for one period to pass?
wrong: That is how much $\ln x$ grows. Go back to $x$.
wrong: The period of the cosine is $2\pi$, and $\tau$ is a factor.
hint: $\tau\ln x$ must grow by $2\pi$.

$e^{0.4445}\approx1.56$.
:::

::: input The Möbius function: $\mu(n)=0$ if $n$ is divisible by the square of a prime, otherwise $(-1)^k$, where $k$ is the number of prime divisors. Find $\displaystyle\sum_{n=1}^\infty\frac{\mu(n)}{n^2}$.
wrong: That is $\zeta(2)$, and you need its reciprocal.
wrong: It is $\sum\frac{\mu(n)}n$ that is zero, and this is equivalent to the prime number theorem.
hint: Expand the brackets in $\displaystyle\prod_p\left(1-p^{-s}\right)$.

$\displaystyle\sum\frac{\mu(n)}{n^s}=\frac1{\zeta(s)}$.
:::

::: quiz Suppose zeta had a zero with $\beta=0.9$. What would change?
- [ ] The prime number theorem would be false :: It needs only $\beta<1$.
- [x] Primes would deviate from the average much more, as $x^{0.9}$ :: The wave of such a zero would overshadow all the others for large $x$.
- [ ] Nothing, a single zero does not matter :: The rightmost one matters, and one is enough.
:::

::: quiz Where does the main term $x$ in the formula for $\psi$ come from?
- [x] From the pole of zeta at $1$ :: The residue of $\frac{x^s}s$ at $s=1$ is $x$. The existence of this pole is what means that there are many primes.
- [ ] From the first zero :: Zeros give oscillations.
- [ ] From the trivial zeros :: They give a correction that quickly vanishes.
:::

::: do Exactly three zeros
Raise the upper edge of the rectangle so that there are exactly three zeros inside.
:::

## What next

Riemann surfaces and elliptic functions are still ahead. The theta function connects them with this section: functions with two periods are built from it. For more about zeta see Edwards, "Riemann's Zeta Function", which begins by going through that very eight-page paper.
