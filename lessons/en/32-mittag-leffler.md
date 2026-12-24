title: A function from a list of poles
stage: Residues
short: The Mittag-Leffler expansion and Weierstrass products
terms: principal part; entire function; Euler's constant

A fraction of polynomials splits into partial fractions, one term for every pole. In lesson {{series-sums}} the cotangent split in just the same way, although it has infinitely many poles. Is this a special case, or does it always work? Give me any list of points and say what should happen at each. Is there such a function?

## Why we cannot simply add

We would like to take the required fraction for every point $a_n$ and add them all. Try the poles $1,2,3,\dots$ with residues $1$: $\ \sum\frac1{z-n}$. For large $n$ the term is almost $-\frac1n$, and the sum $\sum\frac1n$ diverges. Even the fact that the poles themselves go far away does not help.

The repair is almost free. Add to every fraction its value at zero with the opposite sign:

$$\frac1{z-n}+\frac1n=\frac z{n(z-n)}.$$

The pole and the residue have stayed, and the term now decays as $\frac1{n^2}$.

::: try A path that has to be caught
Both paths add up the terms at the point $p$. The first one crawls away to the left and will never stop, the second one, with the correction, quickly arrives. Move $p$ toward an integer: one link becomes huge, and that is the pole.
:::

## The theorem

::: def The Mittag-Leffler theorem
Let the points $a_1,a_2,\dots$ go to infinity, and let a principal part $g_n(z)$ be given at each of them, that is, a polynomial in $\frac1{z-a_n}$ without a constant term. Then there is a function with exactly these poles and principal parts:
$$f(z)=\sum_n\bigl(g_n(z)-P_n(z)\bigr),$$
where $P_n$ are suitable polynomials. All other such functions differ from it by an entire function, that is, one analytic on the whole plane.
:::

::: more Proof
Let $a_n\ne0$. The function $g_n$ is analytic in the disk $|z|<|a_n|$, so its Taylor series converges there, and in the disk of half the radius it converges uniformly. Take so many first terms that the error in this smaller disk is less than $2^{-n}$. This is $P_n$.

Now fix any disk $|z|\le R$. All $a_n$ except finitely many are farther than $2R$, and for them the terms are less than $2^{-n}$. So the tail of the series converges uniformly and gives an analytic function, and the first terms bring the required poles.

If two functions have the same principal parts, no poles remain in the difference: it is entire.
:::

::: guess When no corrections are needed
The poles are at $1,4,9,16,\dots$, all residues are $1$. Are the polynomials $P_n$ needed?
---
No. The term $\frac1{z-n^2}$ decays as $\frac1{n^2}$ anyway. The correction depends on how densely the poles stand.
:::

## How to expand a given function

The theorem says that a function exists, but for a given $f$ the entire addition remains unknown. If $f$ is not too large, the addition reduces to a constant.

::: def Expansion over simple poles
Let $f$ have simple poles $a_n\ne0$ with residues $r_n$, and let $|f|$ be bounded by one number on growing contours around zero. Then
$$f(z)=f(0)+\sum_nr_n\left(\frac1{z-a_n}+\frac1{a_n}\right).$$
The poles are added in the order in which the contours capture them.
:::

The proof is a single use of residues. The integral of $\dfrac{f(\zeta)}{\zeta(\zeta-z)}$ over a large contour tends to zero: the integrand decays as $\frac1{|\zeta|^2}$, and the length grows as $|\zeta|$. So the sum of all residues is zero. At the point $z$ the residue is $\frac{f(z)}z$, at zero $-\frac{f(0)}z$, at a pole $\frac{r_n}{a_n(a_n-z)}$. Multiply by $z$, and the formula is ready.

::: example Example: the tangent
**Given.** $f(z)=\pi\tan\pi z$.

**Step 1.** The poles are at $\pm\left(n+\frac12\right)$, $n\ge0$. The residue at each is $-1$: the derivative of $\cos\pi z$ is $-\pi\sin\pi z$.

**Step 2.** $f(0)=0$, and on large squares the tangent is bounded just like the cotangent.

**Step 3.** In a pair $\pm a$ the corrections $\frac1a$ and $-\frac1a$ cancel: $\ -\dfrac1{z-a}-\dfrac1{z+a}=\dfrac{2z}{a^2-z^2}$.

**Answer:** $\boxed{\pi\tan\pi z=\sum_{n=0}^\infty\frac{2z}{\left(n+\frac12\right)^2-z^2}}$
:::

::: try A partial sum and the whole function
$S$ is the first three pairs of poles. Switch between the portraits. Near zero the pictures almost coincide, and the zeros between the poles were placed by $S$ itself, nobody prescribed them. Beyond the last pole the likeness ends. Add the pair `2z/(12.25-z^2)`.
:::

## The digamma function

Now let the poles stand on one side only: $0,-1,-2,\dots$, with residues $-1$. Assemble the function by the recipe:

$$F(z)=-\frac1z+\sum_{n=1}^\infty\left(\frac1n-\frac1{z+n}\right).$$

At natural points almost the whole sum cancels: $F(1)=0$, $F(2)=1$, $F(3)=1+\frac12$. The function extends the harmonic numbers $1+\frac12+\dots+\frac1{z-1}$ to the whole plane. It is the logarithmic derivative of the gamma function (lesson {{gamma}}) up to Euler's constant $\gamma\approx0.577$: $\ \dfrac{\Gamma'(z)}{\Gamma(z)}=F(z)-\gamma$.

## Zeros instead of poles

The zeros of a function $g$ are simple poles of $\frac{g'}g$, and the residue there equals the order of the zero. So a function with given zeros is built like this: first expand $\frac{g'}g$, then integrate and take the exponential. The correction $\frac1n$ turns into the factor $e^{z/n}$.

::: def The Weierstrass product
If the series $\sum\frac1{|a_n|^2}$ converges, then the function
$$g(z)=\prod_n\left(1-\frac z{a_n}\right)e^{z/a_n}$$
is analytic on the whole plane and vanishes exactly at the points $a_n$. For the gamma function
$$\frac1{\Gamma(z)}=z\,e^{\gamma z}\prod_{n=1}^\infty\left(1+\frac zn\right)e^{-z/n}.$$
:::

Without the exponentials the product $\prod\left(1+\frac zn\right)$ diverges for the same reason as the series at the beginning of the lesson. The zeros of the sine stand in pairs $\pm n$, the exponentials cancel in the pairs, and so they are not seen in Euler's formula.

## Problems

::: input What is the residue of $\pi\tan\pi z$ at $z=\dfrac12$?
wrong: The derivative of the cosine comes with a minus.
wrong: The factor $\pi$ cancels with the derivative of the denominator.
hint: $\dfrac{\pi\sin\pi z}{(\cos\pi z)'}$.

$\dfrac{\pi\sin\frac\pi2}{-\pi\sin\frac\pi2}=-1$.
:::

::: input Enter a function of $z$ that has simple poles at $1$ and $-1$ with residues $1$, no other poles, and tends to zero at infinity.
wrong: Its residues are $\frac12$ and $-\frac12$.
wrong: The residue at $-1$ came out as $-1$.
hint: Add two partial fractions.

$\dfrac1{z-1}+\dfrac1{z+1}=\dfrac{2z}{z^2-1}$. There is only one such function: the difference of two of them is entire and tends to zero, so it is zero.
:::

::: input Find $F(4)$, where $F(z)=-\dfrac1z+\displaystyle\sum_{n=1}^\infty\left(\frac1n-\frac1{z+n}\right)$.
wrong: That is $1+\frac12+\frac13+\frac14$. Do not forget the term $-\frac1z$.
wrong: What remains of the sum is the values of the terms, and their number is not the answer.
hint: $\displaystyle\sum_{n\ge1}\left(\frac1n-\frac1{n+4}\right)=1+\frac12+\frac13+\frac14$.

$1+\frac12+\frac13+\frac14-\frac14=\dfrac{11}6$.
:::

::: input Substitute $z=\dfrac14$ into the expansion of the tangent and find $\dfrac1{1\cdot3}+\dfrac1{5\cdot7}+\dfrac1{9\cdot11}+\dots$
wrong: That is Leibniz's sum $1-\frac13+\frac15-\dots$, which is twice as large.
wrong: Check the factor: $\left(n+\frac12\right)^2-\frac1{16}=\dfrac{(4n+1)(4n+3)}{16}$.
hint: On the left $\pi$, on the right $\displaystyle\sum\frac{1/2}{\left(n+\frac12\right)^2-\frac1{16}}$.

$\pi=\displaystyle\sum\frac8{(4n+1)(4n+3)}$.
:::

::: input Differentiate the expansion of the tangent and substitute $z=0$. What is the sum $\displaystyle\sum_{n=0}^\infty\frac1{\left(n+\frac12\right)^2}$?
wrong: The derivative of $\dfrac{2z}{a^2-z^2}$ at zero is $\dfrac2{a^2}$. The two remains.
wrong: That is the sum $1+\frac19+\frac1{25}+\dots$, whose terms are four times smaller.
hint: $(\pi\tan\pi z)'=\dfrac{\pi^2}{\cos^2\pi z}$.

$\pi^2=\displaystyle\sum\frac2{\left(n+\frac12\right)^2}$.
:::

::: quiz $f$ and $g$ have the same poles with the same principal parts. What can be said for certain?
- [ ] $f=g$ :: One can add $e^z$, for example, and the poles will not change.
- [x] $f-g$ is analytic on the whole plane :: All the principal parts have cancelled.
- [ ] $f-g$ is constant :: Only if it is bounded as well.
:::

::: quiz What are the factors $e^{z/a_n}$ in the Weierstrass product for?
- [ ] To shift the zeros :: The exponential is never zero and does not move zeros.
- [x] To make the product converge :: $\left(1-\frac z{a_n}\right)e^{z/a_n}=1-\frac{z^2}{2a_n^2}+\dots$: the first power is gone.
- [ ] To make the function periodic :: Only special sets of zeros give periodicity.
:::

::: do Put out the pole
Choose $k$ so as to subtract the whole principal part at the point $1$. The pole will vanish from the portrait.
:::
