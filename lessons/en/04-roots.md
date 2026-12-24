title: Roots and polygons
stage: The plane and functions
short: A polynomial as a product of arrows
book: 1.1.2, 1.3.5, 2.2
terms: fundamental theorem of algebra

A polynomial is given by its coefficients, but they show almost nothing. It is better to look at the roots: every factor $z-c$ is an arrow from the root $c$ to the point $z$.

## A polynomial from distances to its roots

::: def The factor theorem
If $P(c)=0$, then $P(z)=(z-c)\,Q(z)$, where the degree of $Q$ is one less. So a polynomial of degree $n$ with leading coefficient $1$ and roots $c_1,\dots,c_n$ equals
$$P(z)=(z-c_1)(z-c_2)\cdots(z-c_n).$$
:::

Join all the roots to the point $z$. The length of $P(z)$ is the **product of the lengths** of the arrows, the angle of $P(z)$ is the **sum of their angles**. You can find the value with a protractor and a ruler.

That there are exactly $n$ roots is the fundamental theorem of algebra. Lesson {{winding}} proves it.

::: try A relief on three legs
The relief at the bottom right has height $|f(z)|$. The surface touches the ground exactly at the roots, on three legs. Rotate it and move the roots. Bring two roots together: the two legs merge into one with a flat bottom. This is a multiple root.
:::

## Roots of unity

The equation $z^n=1$ can be solved without algebra. Let the point $z$ run around the unit circle at constant speed. Then $z^n$ runs around the same circle $n$ times faster. It is at $1$ each time $z$ has covered another $\frac1n$ of the circle.

::: def The $n$-th roots of unity
$$1,\ \omega,\ \omega^2,\dots,\omega^{n-1},\qquad\omega=e^{2\pi i/n}.$$
They are the vertices of a regular $n$-gon inscribed in the unit circle. For $n>1$ their sum is zero.
:::

Why the sum is zero: turn the polygon by one step. It goes to itself, so the sum does not change. But the sum must turn together with it. Only zero does not change under a rotation.

::: guess A product of distances
A regular pentagon is inscribed in the unit circle with one vertex at $1$. A point $x>1$ lies on the real axis. What is the product of the distances from $x$ to all five vertices?
---
$x^5-1$. Indeed $z^5-1$ factors into $z-\omega^k$, and the modulus of a product is the product of the distances. Roger Cotes found this theorem in 1716, when nobody had drawn the complex plane yet.
:::

::: try Cotes's theorem
The third line multiplies five distances (the vertices come in symmetric pairs, hence the squares), the fourth takes $|p^5-1|$. Move $p$ along the axis. If you take $p$ off the axis, the squares are no longer correct, but the product of all five arrows still gives $f(p)$.
:::

## Real polynomials

If all the coefficients are real, then $P(\bar z)=\overline{P(z)}$. So together with a root $c$ there is a root $\bar c$. The pair gives a real quadratic factor:

$$(z-c)(z-\bar c)=z^2-2\operatorname{Re}(c)\,z+|c|^2.$$

::: example Example: factor $x^4+1$
**Given.** Factor $x^4+1$ into real factors.

**Step 1.** The roots of $z^4=-1$ are $e^{\pm i\pi/4}$ and $e^{\pm3i\pi/4}$.

**Step 2.** For the pair $e^{\pm i\pi/4}$ the real part is $\frac{\sqrt2}2$ and the modulus is $1$. The factor is $x^2-\sqrt2x+1$.

**Step 3.** The pair $e^{\pm3i\pi/4}$ gives $x^2+\sqrt2x+1$.

**Answer:** $\boxed{(x^2-\sqrt2x+1)(x^2+\sqrt2x+1)}$
:::

## How it all began: the cubic equation

People say that complex numbers were invented for $x^2=-1$. In fact such equations were simply dismissed as having no solution. What forced the new numbers on mathematicians was the cubic, which always has a solution.

Cardano's formula for $x^3=3px+2q$:

$$x=s+t,\qquad s^3=q+\sqrt{q^2-p^3},\quad t^3=q-\sqrt{q^2-p^3},\quad st=p.$$

::: example Bombelli's example, 1572
**Given.** $x^3=15x+4$. By inspection $x=4$.

**Step 1.** $p=5$, $q=2$, so $q^2-p^3=4-125=-121$. The number under the root is negative although the solution is an ordinary one.

**Step 2.** $s^3=2+11i$. Bombelli guessed that $s=2+ni$ and checked: $(2+i)^3=8+12i-6-i=2+11i$. So $n=1$ works.

**Step 3.** In the same way $t=2-i$.

**Answer:** $x=s+t=(2+i)+(2-i)=\boxed{4}$. The road to a real answer went through complex numbers.
:::

There are three values of $s$, the vertices of an equilateral triangle. When $q^2\le p^3$, the number $t$ is always the conjugate of $s$, so $x=2\operatorname{Re}s$ and all three roots are real. Solving such an equation turns out to mean dividing an angle into three parts.

::: try Three roots at once
$s,u,v$ are the three cube roots of $2+11i$. The last lines are twice their real parts, that is, the solutions of $x^3=15x+4$. Check that they add up to zero.
:::

## Cassini's curves

The condition $|P(z)|=\text{const}$ means that the product of the distances to the roots is constant. It is a horizontal section of the relief. For two roots these lines were studied by Cassini, who thought that planets move along them.

::: try Bernoulli's figure eight
The edges of the bands on the portrait are the lines $|z^2-1|=\dots,\frac12,1,2,\dots$ Near the roots they are two ovals. At the value $1$ the ovals meet at zero and form a figure eight, the lemniscate. After that one line surrounds both roots.

On the relief this is a water level: first two lakes, then they merge over the pass.
:::

## Problems

::: input What is the product of the distances from the point $2$ to the vertices of the regular pentagon inscribed in the unit circle with a vertex at $1$?
wrong: Do not forget to subtract one: $|z^5-1|$.
hint: It is $|P(2)|$ for $P(z)=z^5-1$.

$2^5-1=31$.
:::

::: input From the vertex $1$ of a regular heptagon inscribed in the unit circle, segments are drawn to all the other vertices. What is the product of their lengths?
wrong: That would happen if you also counted the distance to the point $1$ itself.
hint: Divide $z^7-1$ by $z-1$ to get $1+z+\dots+z^6$. Put $z=1$.

$1+1+\dots+1=7$. For an $n$-gon the answer is $n$.
:::

::: input A polynomial with real coefficients has the root $2-3i$. Write the corresponding quadratic factor with leading coefficient $1$.
wrong: The coefficient of $z$ is minus twice the real part.
wrong: The constant term is $|c|^2=4+9$.
hint: The other root is $2+3i$.

$z^2-2\cdot2z+(4+9)$.
:::

::: input Find the largest root of $x^3=6x+4$.
wrong: That is a root too, but the smallest one.
wrong: Check: $8\ne16$.
hint: $p=2$, $q=2$, $s^3=2+2i$. The modulus of $s$ is $\sqrt2$, the angle is $15^\circ$.

$x=2\sqrt2\cos15^\circ=1+\sqrt3\approx2.732$. The other roots are $-2$ and $1-\sqrt3$.
:::

::: input For which $c$ does the curve $|z^2-9|=c$ become a figure eight?
wrong: That is for the roots $\pm1$. Here the roots are $\pm3$.
wrong: That is the distance from zero to a root. You need the product of two distances.
hint: The figure eight passes through the midpoint between the roots.

At the point $0$ the value is $|0-9|=9$.
:::

::: quiz The points $1,\omega,\dots,\omega^{5}$ are the vertices of a regular hexagon. Each was squared. What is the result?
- [ ] A hexagon again :: Opposite vertices $z$ and $-z$ have the same square.
- [x] An equilateral triangle, each vertex twice :: The angles doubled: $0^\circ,120^\circ,240^\circ$, and once more.
- [ ] The single point $1$ :: That happens for the sixth power.
:::

::: do Make the polynomial real
Move only $c$. The coefficients must become real, and $f(0)$ must equal $4$.
:::
