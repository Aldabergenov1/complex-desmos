title: The maximum principle and the Schwarz lemma
stage: Analyticity
short: Why the image does not spill over the boundary
book: 7.5.3, 7.6, 7.7
terms: minimum principle

The maximum principle from lesson {{winding}} sounds modest: $|f|$ is largest only on the boundary. But it gives the fundamental theorem of algebra, Liouville's theorem and even a lemma about distances in hyperbolic geometry.

## A relief without peaks

Recall where it comes from. The number of solutions of $f(z)=p$ inside a contour equals the number of turns of $f(\gamma)$ around $p$. The line $f(\gamma)$ does not go around a point outside it, so there are no solutions inside. The image of the interior does not go beyond the image of the boundary.

For the relief $|f|$ this gives a complete list of what can occur on it:

- there are no peaks;
- the bottom of a pit occurs only at a zero of the function (apply the principle to $\frac1f$);
- everything else that is horizontal is a pass from lesson {{critical-points}}.

The same holds for the real part: $\operatorname{Re}f$ has neither maxima nor minima inside. To see it, take $e^f$, since $|e^f|=e^{\operatorname{Re}f}$. So in a plate where the heat has settled the temperature is always highest at the edge.

::: guess The product of distances
A point walks over a square including its boundary. Where is the product of the distances to the four vertices largest? One wants to say "at the center".
---
On the boundary, at the midpoints of the sides. The product of the distances is $|P(z)|$, where $P$ is the polynomial with roots at the vertices, and it cannot have a maximum inside.
:::

::: try A square on the relief
Four pits stand at the vertices of the square. The height is $1$ at the center and $\frac54$ at the midpoint of a side. The center is a pass: four slopes lead to it from the pits and four more lead up and away.
:::

## The fundamental theorem of algebra once more

Suppose a polynomial $P$ is never zero. Far from zero $|P|$ is huge, so somewhere in the middle $|P|$ has a smallest value. But the bottom of a pit occurs only at a zero of the function. A contradiction: there is a root.

## The Schwarz lemma

Let $f$ map the unit disk into itself and keep the center in place. Consider the ratio $F(z)=\dfrac{f(z)}z$. It has no singularity at zero, there $F(0)=f'(0)$. On the circle of radius $r$ we have $|F|\le\frac1r$, and by the maximum principle the same is true inside. Let $r$ tend to $1$.

::: def The Schwarz lemma
If $f$ is analytic in the disk $|z|<1$, $|f|<1$ and $f(0)=0$, then
$$|f(z)|\le|z|,\qquad|f'(0)|\le1.$$
If equality holds at least at one point $z\ne0$, or $|f'(0)|=1$, then $f(z)=e^{i\varphi}z$.
:::

Either it is a rotation, or every point gets closer to the center.

::: try Everyone moves toward the center
$f$ maps the unit disk into itself. The image of the circle of radius $r$ lies inside the disk of the same radius. Bring $r$ to $1$: the boundary lands on the boundary and wraps around it twice. Drag $p$ inside the disk: the last row is always positive.
:::

This gives what lesson {{mobius-types}} promised: the only one-to-one maps of the disk onto itself are the Möbius transformations $e^{i\varphi}\frac{z-a}{1-\bar az}$. Put the center back with such a transformation and apply the lemma to the function and to its inverse. Neither moves points away from the center, so distances are preserved, and it is a rotation.

## Liouville's theorem

Stretch the disk. If $|f|\le M$ in a disk of radius $N$, then $|f(z)-f(0)|\le\dfrac{2M}N|z|$. For a function bounded on the whole plane $N$ can be arbitrary.

::: def Liouville's theorem
A bounded function analytic on the whole plane is constant.
:::

The continuous map $\frac z{1+|z|}$ easily packs the whole plane into a disk. An analytic map is not allowed to: it either crushes the plane to a point or goes beyond every bound.

## A geometry that a function cannot stretch

The center of the disk is special in the Schwarz lemma. Pick noticed that this can be avoided. Measure the distance between points of the disk by

$$\delta(a,b)=\left|\frac{a-b}{1-\bar ab}\right|.$$

All motions of the disk preserve it. This is the distance of hyperbolic geometry (more precisely, an increasing function of it).

::: def The Schwarz–Pick lemma
For every analytic $f$ from the disk into itself
$$\delta\bigl(f(a),f(b)\bigr)\le\delta(a,b).$$
Equality holds only for motions.
:::

::: example Example: the usual distance grows while $\delta$ decreases
**Given.** $f(z)=z^2$, $a=\frac34$, $b=\frac12$.

**Step 1.** The usual distances: it was $\frac14$ and became $\frac9{16}-\frac14=\frac5{16}$. Larger.

**Step 2.** $\delta(a,b)=\dfrac{1/4}{1-3/8}=\dfrac25$.

**Step 3.** $\delta(a^2,b^2)=\dfrac{5/16}{1-9/64}=\dfrac4{11}\approx0.364$.

**Answer:** $\frac4{11}<\frac25$, as promised.
:::

## The fixed point

Stir the coffee in a cup in any way you like, only without tearing. At least one particle will end up where it was. This is Brouwer's theorem. For an analytic map that sends the disk strictly inside itself it follows from Rouché's theorem: on the boundary $|f(z)|<1=|{-z}|$, so $f(z)-z$ has as many zeros as $-z$, exactly one.

Pick's lemma adds that such a function brings all points closer together. Apply it many times, and the whole disk contracts to this single fixed point.

::: try Wherever you start
Put $p$ anywhere in the disk. After a few steps the broken line arrives at the same point $w$.
:::

## Problems

::: input Find the largest value of $|e^z|$ in the disk $|z|\le2$.
wrong: That is the value at the center.
hint: $|e^z|=e^{\operatorname{Re}z}$.

The rightmost point of the disk is $z=2$, it is on the boundary. $e^2\approx7.39$.
:::

::: input Find the smallest value of $|z^2+4|$ in the disk $|z|\le1$.
wrong: That is the value at the center. There are no zeros inside, so the minimum is on the boundary.
wrong: That is the maximum.
wrong: The zeros $\pm2i$ lie outside the disk.
hint: When do $z^2$ and $4$ point in opposite directions?

At $z=\pm i$ we get $|{-1}+4|=3$.
:::

::: input The vertices of a square are $\pm1$, $\pm i$. What is the largest product of the distances from a point of the square to its vertices?
wrong: That is the value at the center.
hint: The maximum is at the midpoint of a side, $z=\frac{1+i}2$. Compute $z^4$.

$\left(\frac{1+i}2\right)^4=\frac{(2i)^2}{16}=-\frac14$, so $|z^4-1|=\frac54$.
:::

::: input $f$ is analytic in the unit disk, $|f|<1$ and $f(0)=f'(0)=0$. How large can $\left|f\!\left(\frac12\right)\right|$ be?
wrong: That is the bound when only $f(0)=0$ is known. Use $f'(0)=0$ as well.
wrong: The Schwarz lemma gives much less.
hint: Apply the same argument to $\dfrac{f(z)}{z^2}$.

$|f(z)|\le|z|^2$, with equality for $f(z)=z^2$.
:::

::: input $f$ maps the unit disk into itself, $f(0)=\dfrac12$. How large can $|f'(0)|$ be?
wrong: That would be the case for $f(0)=0$.
wrong: Pick's bound is $1-|f(0)|^2$.
hint: Equality holds for the motion $f(z)=\dfrac{z+\frac12}{1+\frac z2}$. Find its derivative at zero.

$|f'(0)|\le1-|f(0)|^2=\dfrac34$.
:::

::: quiz $f$ is analytic on the whole plane and $\operatorname{Re}f<5$ everywhere. What function is it?
- [x] A constant :: $|e^f|=e^{\operatorname{Re}f}<e^5$, by Liouville's theorem $e^f$ is constant, and so is $f$.
- [ ] An exponential :: Its real part takes all values.
- [ ] Any polynomial :: A non-constant polynomial takes all values.
:::

::: quiz On the unit circle $|f|=1$, and inside $f$ is analytic and has no zeros. What can be said?
- [ ] $f(z)=z$ :: It has a zero inside.
- [x] $f$ is constant :: The maximum and the minimum of $|f|$ on the boundary are both $1$, so $|f|=1$ everywhere.
- [ ] Nothing :: The maximum principle for $f$ and for $\frac1f$ squeezes $|f|$ from both sides.
:::

::: do Climb as high as you can
Find the point of the disk $|z|\le1$ where $|f|$ is largest. First think where to look for it.
:::
