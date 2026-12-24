title: Turns and roots
stage: Analyticity
short: Counting roots without solving the equation
book: 7.1–7.5, 7.8

How many roots does $z^5+3z+1$ have in the unit disk? There is no formula for them, but you can count them without finding a single one. In lesson {{mappings}} the turns of the image around zero already counted zeros and poles. Now we will see why it works.

## The winding number

::: def Winding number
$\nu(\gamma,p)$ tells how many full counterclockwise circles are made by the arrow from $p$ to a point running along the closed line $\gamma$. Clockwise turns count with a minus sign.
:::

For a tangled line it is awkward to follow the arrow. There is a quick rule. Walk from the point $p$ to the outside and watch every crossing with $\gamma$. Far outside the winding number is zero, and at every crossing it changes by one.

::: def The crossing rule
You step across the line. If it runs in front of you from left to right, the winding number grows by $1$ after the crossing. If from right to left, it drops by $1$.
:::

Check it on a circle traversed counterclockwise. Enter it from the right, facing west. The line there runs north, that is from left to right. It was $0$, it became $1$.

The winding number can be written as an integral:

$$\nu(\gamma,p)=\frac1{2\pi i}\oint_\gamma\frac{dz}{z-p}.$$

The quantity $\frac{dz}{z-p}$ is the increment of $\ln(z-p)$. Its real part, the increment of $\ln|z-p|$, returns to zero after a full trip. What remains is $i$ times the growth of the angle. (Contour integrals themselves are explained in the next lesson, this notation is enough here.)

::: try A figure eight and its regions
Drag $p$ between the loops of the figure eight and outside. Predict $N$ with the crossing rule, then look at the answer.
:::

## Why turns count zeros

Let $f(z)=(z-a)(z-b)$. The angle of a product is the sum of the angles, so

$$\arg f(z)=\arg(z-a)+\arg(z-b).$$

The point goes around $\gamma$. If $a$ is inside, the angle $\arg(z-a)$ gains a full circle. If it is outside, the angle swings and returns. So the total growth of the angle of $f$ is $2\pi$ times the number of zeros inside. A factor $(z-c)$ in the denominator subtracts one circle.

In general, factor out of $f$ all the zeros and poles inside $\gamma$. What remains is an analytic function without zeros. It has a single-valued logarithm inside, and its angle returns to the initial value.

::: def The argument principle
$$\nu(f(\gamma),0)=\frac1{2\pi i}\oint_\gamma\frac{f'(z)}{f(z)}\,dz=N-P.$$
$N$ and $P$ are the numbers of zeros and poles inside $\gamma$, counted with order.
:::

::: try A zero counter
The calculator finds $f'$ itself. Stretch the circle and move it: $N$ counts zeros minus poles. Compare it with the turns of the image on the right.
:::

## Where a turn disappears at a pole

A contour grows and passes through a pole. The number of turns of the image drops by one, but on the plane you only see the line fly off to infinity and come back. On the Riemann sphere everything is calm: the loop slips over the north pole and unwinds.

::: try The loop slips over the pole
$\gamma$ is the image of the circle of radius $r$. At $r=1$ there are two zeros inside, $N=2$. Slowly move $r$ through $1.3$ and watch the sphere: the loop passes through $\infty$, and $N$ becomes $1$.
:::

This view of turns is topological: what matters is continuity and the fact that the line does not touch the point $p$. You can deform the loop in any way, and the number $\nu$ does not change. The converse is true as well (Hopf's theorem): two loops with the same number of turns around $p$ can always be deformed into one another without touching $p$.

## Not only zero

The roots of $f(z)=p$ are the zeros of $f(z)-p$. So the number of solutions inside $\gamma$ equals $\nu(f(\gamma),p)$ for any point $p$ of the second plane. One picture of $f(\gamma)$ answers all the equations at once: just see how many times the line went around the point you need.

::: guess How many times a point is covered
The image of a circle under some analytic $f$ goes around the point $p$ twice and around the point $q$ not at all. What can you say about the equations $f(z)=p$ and $f(z)=q$ inside the circle?
---
The first has exactly two solutions (counted with multiplicity), the second has none. For an analytic function solutions are never "negative", so they cannot cancel.
:::

## Rouché's theorem: a dog on a leash

You walk around a tree in a park with a dog on a leash. The leash can stretch and shrink, but it is always shorter than your distance to the tree. Then the dog goes around the tree as many times as you do: it cannot reach far enough to pass behind the tree.

The tree is zero, you are $f(z)$, the leash is $g(z)$, and the dog is $f(z)+g(z)$.

::: def Rouché's theorem
If $|g(z)|<|f(z)|$ on the contour $\gamma$ and both functions are analytic on it and inside, then $f$ and $f+g$ have the same number of zeros inside $\gamma$.
:::

The recipe: find the largest term on the contour and take it as $f$. Put the rest into the leash.

::: example Example: roots without a formula
**Given.** How many roots of $z^5+3z+1$ lie in the ring $1<|z|<2$?

**Step 1.** On $|z|=2$ the main term is $z^5$: $|z^5|=32$, while $|3z+1|\le7$. There are as many roots inside as $z^5$ has, that is $5$.

**Step 2.** On $|z|=1$ the main term is $3z$: $|3z|=3$, while $|z^5+1|\le2$. There are as many roots inside as $3z$ has, that is $1$.

**Step 3.** $5-1=4$.

**Answer:** $\boxed{4}$. There is no formula for roots of degree five, but we did not need one.
:::

::: try A walk around the tree
This is the plane of values, and zero at the center is the tree. $\gamma$ is your path, $\sigma$ is the dog's. At $r=2$ both go around zero $5$ times. Decrease $r$ to about $1.2$ and zoom in with the wheel: the leash got too long, and the winding numbers no longer agree.
:::

The fundamental theorem of algebra follows at once. For a polynomial $z^n+\dots$ the leading term exceeds the sum of the others on a large enough circle, so there are $n$ zeros inside, as for $z^n$.

## The maximum principle

The number of solutions of $f(z)=p$ inside $\gamma$ equals the number of turns of $f(\gamma)$ around $p$. If $p$ is outside the line $f(\gamma)$, there are no turns and no solutions. So the image of the inside cannot spill over the image of the boundary.

::: def The maximum principle
For a nonconstant analytic function $|f|$ reaches its maximum only on the boundary of a region.
:::

The point of the image farthest from zero lies on its edge, and only boundary points land on the edge. Lesson {{maximum}} tells what else follows from this.

## Problems

::: input How many roots does $z^4-5z+1$ have in the disk $|z|<1$?
wrong: That is the total number of roots. On $|z|=1$ a different term is the largest.
wrong: Compare $|{-5z}|=5$ with $|z^4+1|\le2$: $-5z$ has one zero inside.
hint: Which term is the largest when $|z|=1$?

$|{-5z}|=5>2\ge|z^4+1|$, so there are as many zeros as $-5z$ has.
:::

::: input And how many roots of the same equation lie in the ring $1<|z|<2$?
wrong: That is the number of roots in the disk $|z|<2$. Subtract those inside $|z|<1$.
hint: On $|z|=2$ compare $16$ and $11$.

On $|z|=2$: $|z^4|=16>11\ge|{-5z}+1|$, so there are four roots inside. $4-1=3$.
:::

::: input Let $f(z)=\dfrac{z^2(z-1)}{(z-2)^4}$. What is $\displaystyle\oint_{|z|=3}\frac{f'(z)}{f(z)}\,dz$?
wrong: That is $N-P$. The integral is $2\pi i$ times larger.
wrong: There are more poles than zeros: $3-4$.
hint: $2\pi i\,(N-P)$.

$N=2+1=3$, $P=4$, so $2\pi i\cdot(-1)$.
:::

::: input Find the largest value of $|z^2+1|$ in the disk $|z|\le1$.
wrong: That is the value at the center. Look for the maximum on the boundary.
hint: On the boundary $|z^2|=1$. When do $z^2$ and $1$ point the same way?

$|z^2+1|\le|z|^2+1\le2$, with equality at $z=\pm1$. These points lie on the boundary, as they should.
:::

::: quiz The line $f(\gamma)$ went around the point $3$ five times counterclockwise, and $f$ is analytic inside $\gamma$. What does it mean?
- [ ] $f$ has five zeros inside :: Zeros are counted by turns around $0$, and here the point is $3$.
- [x] The equation $f(z)=3$ has five solutions inside :: They are the zeros of $f(z)-3$, counted with multiplicity.
- [ ] $f(3)=5$ :: The point $3$ lies in the plane of values, not of arguments.
:::

::: quiz In Rouché's theorem $|g|<|f|$ must be checked…
- [ ] everywhere inside the contour :: Inside, $f$ has zeros, and there the inequality certainly fails.
- [x] only on the contour itself :: The leash matters only along the way, and the way is the image of the contour.
- [ ] only at the zeros of $f$ :: There $|f|=0$, and the inequality is impossible.
:::

::: do Catch exactly two zeros
Change the circle so that the counter shows $2$.
:::

::: input The point $z$ goes once around the unit circle. How many turns around zero does $h(z)=z^5\,\bar z^{\,2}$ make?
wrong: The angle of $\bar z$ decreases.
wrong: The conjugate factors rotate too, in the opposite direction.
hint: Add the angles of the factors.

$5\varphi-2\varphi=3\varphi$. For non-analytic functions zeros can count with a minus sign: every factor $\bar z$ gives $-1$.
:::
