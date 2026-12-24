title: Harmonic functions
stage: Applications
short: Half of an analytic function
book: 12.1–12.3
terms: harmonic conjugate; Laplacian

Take $f=u+iv$ and erase $v$. Can the whole function be recovered from $u$ alone? Yes, up to a constant. But not every $u$ will do, only a harmonic one. Such functions describe temperature, electric potential and the shape of a stretched film, so this whole section is about them.

## Which $u$ will do

By the Cauchy–Riemann equations (lesson {{derivative}}) $u_x=v_y$ and $u_y=-v_x$. Differentiate the first with respect to $x$, the second with respect to $y$, and add: everything on the right cancels.

::: def Harmonic function
A function $u(x,y)$ is harmonic if
$$\Delta u=u_{xx}+u_{yy}=0.$$
The real and imaginary parts of an analytic function are harmonic. A function $v$ for which $u+iv$ is analytic is called the harmonic dual (or conjugate) of $u$.
:::

The dual is determined up to a constant. Textbooks usually say "conjugate", but the word has nothing to do with the bar in $\bar z$.

## How to recover the function

The derivative is known at once: $f'=u_x+iv_x=u_x-iu_y$. It remains to write it in terms of $z$. There is a shortcut: compute $u_x-iu_y$ on the real axis, at $y=0$, and replace $x$ by $z$. Two analytic functions that agree on a segment agree everywhere (lesson {{continuation}}), so the shortcut cannot go wrong.

::: example Example: the shortcut at work
**Given.** $u=e^x(x\cos y-y\sin y)$. Find an analytic $f$ with $\operatorname{Re}f=u$ and $f(0)=0$.

**Step 1.** At $y=0$: $\ u_x=(x+1)e^x$.

**Step 2.** Every term of $u_y$ contains $\sin y$ or $y$, so at $y=0$ nothing is left.

**Step 3.** $f'(z)=(z+1)e^z$. Integrate.

**Answer:** $\boxed{f(z)=ze^z}$, and the dual is $v=e^x(x\sin y+y\cos y)$.
:::

::: guess When there is more than one dual
$u=\ln|z|$ is harmonic everywhere except at zero. Which function is its dual, and what is wrong with it?
---
$v=\arg z$. After a trip around zero it has grown by $2\pi$. In a region with a hole the dual function may turn out to be multivalued.
:::

## A test with squares

Draw the lines $u=0,\,k,\,2k,\dots$ and the lines $v=0,\,k,\,2k,\dots$ with the same small step. The map $f$ sends this grid to ordinary squared paper, and it preserves angles and the shape of small figures. So the original grid is made of near-squares too.

The converse is also true. If squares fit between the level lines of $u$, then $u$ is harmonic. This condition is visible in a picture, no derivatives are needed.

::: try Maxwell's squares
The exponential is here only for coloring: the grid on the portrait of $e^P$ consists of the level lines of $\operatorname{Re}P$ and $\operatorname{Im}P$. Replace $P$ by `z + 1/z`, then by `z + conj(z)/2`. In the second case the cells get stretched, because the function is not analytic.
:::

This gives a property that matters in applications. A conformal map sends small squares to small squares, so a harmonic function stays harmonic. Lessons {{flows}} and {{dirichlet}} are built on this.

## The average over a circle

For an analytic function the value at the center of a disk equals the average over the circle (lesson {{cauchy-formula}}). The real part of this equality says the same about $u$. For an arbitrary function the average differs from the center, and the Laplacian measures by how much.

::: def What the Laplacian measures
The average of $u$ over a small circle of radius $r$ around $p$, minus $u(p)$, is approximately $\dfrac{r^2}4\Delta u(p)$. For a harmonic function the difference is zero for a circle of any radius, as long as the whole disk lies in the region.
:::

::: example Example: a function that is not harmonic
**Given.** $u=|z|^2=x^2+y^2$. The average over the circle of radius $r$ around $p$.

**Step 1.** $\Delta u=2+2=4$, so the formula promises an excess of $r^2$.

**Step 2.** Check: $|p+re^{it}|^2=|p|^2+r^2+2r\operatorname{Re}(\bar pe^{it})$, and the last term averages to zero.

**Answer:** $\boxed{|p|^2+r^2}$. Here the formula is exact for every $r$.
:::

::: try The average and the center
$M$ is the average over the circle: $\frac{dz}{2\pi i(z-p)}$ is exactly $\frac{dt}{2\pi}$. Change $r$ and move the center. Then replace $u$ by `|z|^2` and watch the difference grow.
:::

The average shows at once that a harmonic function has neither hills nor pits inside a region: a summit would be higher than the average around it. All critical points are mountain passes.

## The dual flow

Let $\overline{f}$ be a velocity field. Turn every arrow by a right angle. The new field is described by the function $-if$, which is analytic too, so the new flow is also possible. Streamlines and lines of equal potential change places.

::: try A source turns into a vortex
Move $t$. All arrows turn by the same angle, and the source gradually winds up into a vortex. Replace $\frac1z$ by $\frac1{z^2}$: a dipole stays a dipole, only the picture turns.
:::

::: more Soap films
A soap film on a wire frame bends equally in two opposite directions at every point. Such surfaces are called minimal. Every analytic function defines a minimal surface, and the rotation $e^{i\theta}f$ bends it without stretching. This is how a spiral staircase (a helicoid) turns smoothly into a catenoid, the film between two rings.
:::

## Problems

::: input Find the analytic function $f$ with $\operatorname{Re}f=x^2-y^2+2x$ and $f(0)=0$.
wrong: Its real part is $x^2-y^2$, the term $2x$ got lost.
wrong: That is $f'$, it remains to integrate.
hint: At $y=0$: $u_x-iu_y=2x+2$.

$f'(z)=2z+2$, $f=z^2+2z$.
:::

::: input Find the dual $v$ of $u=xy$ with $v(0)=0$. What is $v$ at the point $2+3i$?
wrong: Check the sign: $v_y=u_x=y$.
wrong: Integration produces a factor of $\frac12$.
hint: $f'(z)=-iz$.

$f=-\dfrac{iz^2}2$, $v=\dfrac{y^2-x^2}2=\dfrac{9-4}2$.
:::

::: input What is the average of $e^x\cos y$ over the circle of radius $3$ centered at zero?
wrong: That is the value at the point $3$, the largest on the circle.
wrong: The average equals the value at the center, and $e^0\cos0$ is not zero.
hint: $e^x\cos y=\operatorname{Re}e^z$.

The function is harmonic, so the average equals the value at the center.
:::

::: input Find the average of $|z|^2$ over the circle $|z-3|=2$.
wrong: That is the value at the center. But $|z|^2$ is not harmonic.
wrong: That is the value at the farthest point $5$.
hint: Add $\frac{r^2}4\Delta u$ to the value at the center.

$9+\dfrac44\cdot4=13$.
:::

::: input For which $a$ is the function $x^3+axy^2$ harmonic?
wrong: Then $\Delta u=12x$.
wrong: Then $\Delta u=4x$.
hint: $\Delta u=6x+2ax$.

$6+2a=0$. The result is $\operatorname{Re}z^3$.
:::

::: input Let $f(z)=z^2$. What is $\Delta|f|^2$ at the point $1+i$?
wrong: $|f|^2$ is not the real part of an analytic function, it is the product $f\bar f$.
wrong: That is $|f'|^2$. There is also a factor of $4$.
hint: $\Delta|f|^2=4|f'|^2$.

$|f|^2=r^4$, $\Delta r^4=16r^2=32$ for $r=\sqrt2$.
:::

::: quiz $u$ is harmonic, $v$ is its dual, and neither is constant. Which of these functions must be harmonic?
- [x] $uv$ :: It is half of the imaginary part of $(u+iv)^2$.
- [ ] $u^2$ :: $\Delta u^2=2|\nabla u|^2$, which is not zero.
- [ ] $u^2+v^2$ :: This is $|f|^2$, its Laplacian is $4|f'|^2$.
:::

::: quiz The level lines of a function and the lines perpendicular to them form a grid of rectangles, all stretched $1:2$, however finely it is drawn. Is the function harmonic?
- [ ] No, squares are needed :: We choose the step of the second family ourselves. Change it by a factor of two.
- [x] Yes :: If the ratio of the sides is the same everywhere, the second function can be multiplied by a constant, and the cells become square.
- [ ] It depends on the size of the cells :: The size changes from place to place, which is normal. The shape is what matters.
:::

::: do Make the function harmonic
$M$ is the average over the circle. Choose the $k$ for which it equals the value at the center.
:::
