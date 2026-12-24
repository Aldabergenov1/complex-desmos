title: The Weierstrass function
stage: Riemann surfaces
short: Wallpaper that satisfies an equation
terms: lattice

The exponential repeats in one direction, like a pattern on a ribbon. We need a function that repeats in two, like a pattern on wallpaper. It has to be built from scratch, and along the way it turns out that we have almost no choice: once two periods are required, Cauchy's theorem itself decides how many zeros and poles the function has and how they are placed.

## What two periods demand

Take the periods $1$ and $T$ with $\operatorname{Im}T>0$. All their integer combinations form a lattice, and the parallelogram with vertices $0,\,1,\,1+T,\,T$ is called fundamental.

::: def Liouville's three prohibitions
1. An elliptic function without poles is constant.
2. The sum of the residues in the fundamental parallelogram is zero.
3. It takes every value the same number of times in the parallelogram. This number is called the order.
:::

::: more Proofs in three lines
Without poles the function is bounded on the parallelogram, hence on the whole plane, and by Liouville's theorem it is constant.

Integrate $f$ over the boundary of the parallelogram. Opposite sides are traversed in opposite directions, the values on them are equal by periodicity, and everything cancels. By the residue theorem the sum of the residues is zero.

Apply the second statement to the function $\frac{f'}{f-c}$, which is elliptic too. The sum of its residues is the number of solutions of $f=c$ minus the number of poles. So there are as many solutions as poles.
:::

::: guess The simplest one
What is the smallest possible order of a non-constant elliptic function?
---
Two. Order $1$ would mean a single simple pole, and its residue would have to be zero. What remains is two simple poles with opposite residues (this is how the elliptic sine is built) or one double pole without a residue.
:::

## The construction

We would like to put a pole $\frac1{z^2}$ at every point of the lattice and add everything up. But the series $\sum\frac1{(z-\omega)^2}$ diverges: there are about $R$ points at distance about $R$, and the terms decrease too slowly. It helps to subtract from each term its value at zero.

::: def The Weierstrass function
$$\wp(z)=\frac1{z^2}+\sum_{\omega\ne0}\left(\frac1{(z-\omega)^2}-\frac1{\omega^2}\right).$$
It is even, has order $2$ and periods $1$ and $T$. In the calculator it is written `wp(z, T)`, and its derivative `dwp(z, T)`.
:::

There is also a fast way to compute it. In lesson {{series-sums}} we found $\sum_n\frac1{(z-n)^2}=\frac{\pi^2}{\sin^2\pi z}$, which is the sum over one row of the lattice. It remains to add the rows, and they decay exponentially. This is how the calculator does it.

::: try Wallpaper
Double poles stand at the nodes of the lattice: the colors go around each of them twice. Between them there are two zeros per parallelogram. Drag $T$: the whole pattern rearranges. Set $T=i$ and then $T=\frac12+\frac{\sqrt3}2i$, these lattices have an additional symmetry.
:::

::: try Check the prohibitions
The parallelogram can be moved by the corner $p$. The integral $I$ is always zero: there are no residues. $N$ is zeros minus poles, also zero for every $c$: each value is taken twice. The broken line of the integral returns to the start, because the second half of the path repeats the first one backward.
:::

## The equation

The derivative $\wp'$ is odd and has a triple pole. At the midpoints of the sides and at the center of the parallelogram it is zero: there $z$ and $-z$ differ by a period, and an odd function must change sign. Denote the values of $\wp$ at these points by

$$e_1=\wp\!\left(\tfrac12\right),\quad e_2=\wp\!\left(\tfrac T2\right),\quad e_3=\wp\!\left(\tfrac{1+T}2\right).$$

::: def The differential equation
$$\wp'^2=4(\wp-e_1)(\wp-e_2)(\wp-e_3)=4\wp^3-g_2\wp-g_3.$$
:::

::: example Example: a proof by Liouville's prohibition
**Given.** The ratio $\dfrac{\wp'^2}{(\wp-e_1)(\wp-e_2)(\wp-e_3)}$.

**Step 1.** Zeros. $\wp-e_1$ has a double zero at $\frac12$, because $\wp'\left(\frac12\right)=0$. $\wp'^2$ has a double one there too. They cancel, and so it is at all three points.

**Step 2.** Poles. At zero both the numerator and the denominator grow as $z^{-6}$, and their ratio is finite.

**Step 3.** An elliptic function without poles is constant. Near zero $\wp\approx z^{-2}$, $\wp'\approx-2z^{-3}$.

**Answer:** $\boxed{4}$
:::

The coefficient of $\wp^2$ is zero, so $e_1+e_2+e_3=0$.

::: try The two sides are equal
Move $p$ and $T$: the two rows agree, and the sum of the three values stays zero (there may be noise in the last digits).
:::

From the equation $\dfrac{dw}{dz}=\sqrt{4w^3-g_2w-g_3}$ we get $z=\displaystyle\int\frac{dw}{\sqrt{4w^3-g_2w-g_3}}$. The circle is closed: $\wp$ is the inverse function of the elliptic integral from lesson {{two-periods}}.

::: more When two lattices are the same
The same lattice can be given by different $T$: instead of $T$ one can take $T+1$ (another second vector) and $-\frac1T$ (the vectors exchanged roles, the lattice is rotated and stretched). These two replacements generate all the transformations $\frac{aT+b}{cT+d}$ with integer coefficients and determinant $1$. They are motions of the hyperbolic plane from lesson {{hyperbolic-motions}}, and they divide the upper half-plane into equal triangles. Every point of a triangle is a shape of a torus of its own.
:::

## Problems

::: input How many solutions does the equation $\wp(z)=10^6$ have in the fundamental parallelogram (with multiplicity)?
wrong: The function is even: together with $z$ the point $-z$ is a solution too.
wrong: It is $\wp'$ that has a triple pole, not $\wp$.
hint: The order of $\wp$.

There is one double pole, so every value is taken twice.
:::

::: input An elliptic function has three simple poles in the parallelogram. The residues of two of them are $3$ and $-1+i$. What is the third?
wrong: The sum of all three must be zero.
wrong: Check the addition: $3+(-1+i)=2+i$.
hint: Liouville's second prohibition.

$-(2+i)$.
:::

::: input For some lattice $e_1=3$, $e_2=-1$. Find $g_2$ in the equation $\wp'^2=4\wp^3-g_2\wp-g_3$.
wrong: Do not forget the factor $4$ in front of the brackets.
wrong: The equation contains $-g_2$.
hint: $e_3=-2$, expand $4(x-3)(x+1)(x+2)$.

$4(x^3-7x-6)=4x^3-28x-24$.
:::

::: input What is $\wp\!\left(\frac{1+i}2\right)$ for the square lattice, $T=i$?
wrong: That is $\wp\left(\frac12\right)$.
wrong: That is $\wp\left(\frac i2\right)$.
hint: Rotate the lattice by $90^\circ$: $\wp(iz)=-\wp(z)$. Where does the center of the square go?

$i\cdot\frac{1+i}2=\frac{-1+i}2$, which is the same point up to a period. So $e_3=-e_3$.
:::

::: input What is the order (the number of poles with multiplicity) of the function $\wp(z)\,\wp'(z)$?
wrong: The orders of poles at the same point add up: $2+3$.
wrong: That is the order of $\wp'$ alone.
hint: All the poles are at the nodes of the lattice.

$z^{-2}\cdot z^{-3}=z^{-5}$.
:::

::: quiz Why is $\frac1{\omega^2}$ subtracted in the definition of $\wp$?
- [x] Without it the series diverges :: The difference decays as $\frac1{|\omega|^3}$, and this is enough for convergence over the points of the plane.
- [ ] To make the function even :: It would be even anyway, the lattice is symmetric.
- [ ] To remove the residue :: $\frac1{(z-\omega)^2}$ has no residue.
:::

::: quiz Two elliptic functions with the same periods have the same poles with the same principal parts. What can be said about their difference?
- [ ] It is zero :: A constant might remain.
- [x] It is constant :: The difference has no poles, and such an elliptic function is constant.
- [ ] Its poles are half as strong :: The principal parts have cancelled completely.
:::

::: do Catch the symmetry
$E$ is the value at the center of the parallelogram. Move $T$ so that it becomes zero. The two zeros of the function will merge at the center.
:::
