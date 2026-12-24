title: Curvature and the orbits of planets
stage: Analyticity
short: How squaring turns a spring into gravity
book: 5.9, 5.10

Planets move along ellipses, and so does a weight on a spring. Yet the forces are quite different: gravity weakens with distance, a spring pulls harder and harder. Why are the orbits alike? Squaring connects them. To see it, we first find out how a function bends lines. You may skip this lesson: nothing later depends on it.

## How a function bends lines

::: def Curvature
The curvature $\kappa$ of a line is the rate at which the tangent turns per unit of length travelled. For a circle of radius $\rho$ it is $\frac1\rho$, for a straight line $0$. A turn to the left counts as positive.
:::

A point moves along a line through $p$ in the direction of a unit number $\xi$. The tangent to the image is turned relative to the original one by the angle $\arg f'$. So it turns for two reasons: the line itself bends, and $\arg f'$ changes. The rate of change of the latter along $\xi$ is the imaginary part of the derivative of $\ln f'$, that is $\operatorname{Im}\dfrac{f''\xi}{f'}$. It remains to note that length on the image is $|f'|$ times greater.

::: def The curvature of the image
$$\tilde\kappa=\frac1{|f'|}\left(\operatorname{Im}\frac{f''\,\xi}{f'}+\kappa\right).$$
:::

::: example Example: the exponential bends lines
**Given.** $f=e^z$ and a line at angle $u$ to the horizontal.

**Step 1.** $f''=f'$, so we get $\operatorname{Im}\xi=\sin u$. For a line $\kappa=0$.

**Step 2.** $|f'|=e^x$.

**Answer:** $\boxed{\tilde\kappa=e^{-x}\sin u}$. For $u=0$ the image does not bend: it is a ray. For $u=90^\circ$ the curvature $e^{-x}$ is constant: a circle of radius $e^x$. Between them is a spiral that straightens as it moves away from zero.
:::

::: try The osculating circle
The spiral is the image of the line through $p$ at angle $u$. The circle is built from our formula, its radius is $\frac1k$. It hugs the spiral at the point $w$ for every position of $p$ and every $u$.
:::

## The ellipse of a spring

Hang a small weight on a long thread above a table and push it sideways. The force pulls it back to the center and is proportional to the distance, as for a spring. With time measured in suitable units the motion obeys the equation

$$z''=-z.$$

The solutions are $e^{it}$ and $e^{-it}$, and the general solution (up to a rotation and the choice of the starting moment) is

$$z=p\,e^{it}+q\,e^{-it},\qquad p\ge q\ge0.$$

It is a sum of two opposite rotations, that is, an ellipse with semi-axes $p+q$ and $p-q$. The force points to its **center**.

## Square the orbit

$$z^2=p^2e^{2it}+q^2e^{-2it}+2pq.$$

Again two opposite rotations, but shifted by $2pq$. The semi-axes of this ellipse are $p^2+q^2$ and $p^2-q^2$, and the distance from the center to a focus is $\sqrt{(p^2+q^2)^2-(p^2-q^2)^2}=2pq$. That is exactly how far the center is shifted.

::: def The square of an ellipse
Squaring sends an ellipse centered at zero to an ellipse with a **focus** at zero.
:::

::: try From a spring to a planet
On the left is the orbit of the spring, on the right the orbit of a planet, with the Sun at zero. Press "Trace": while the weight makes one turn, the planet makes two. The number $k$ is the eccentricity of the right ellipse.

Make $q$ equal to $p$: the weight swings along a segment, and the planet falls straight into the Sun.
:::

Is it a coincidence or a law? Let us check that the image really moves under gravity.

::: more Derivation: where the inverse square comes from
Let $w=z^2$ and $z''=-z$. The planet travels its path at a different pace, so introduce a new time $\tau$ with $d\tau=|z|^2dt$. Then

$$\frac{dw}{d\tau}=\frac{2zz'}{|z|^2}=\frac{2z'}{\bar z}.$$

Differentiate once more:

$$\frac{d^2w}{d\tau^2}=\frac1{|z|^2}\cdot2\left(\frac{z''}{\bar z}-\frac{z'\,\overline{z'}}{\bar z^2}\right)=-\frac{2}{|z|^2}\cdot\frac{|z|^2+|z'|^2}{\bar z^2}.$$

The numerator $|z|^2+|z'|^2=2E$ is twice the energy of the spring, and it is constant. It remains to notice that $|z|^2=|w|$ and $\dfrac1{\bar z^2}=\dfrac{w}{|w|^2}$:

$$\frac{d^2w}{d\tau^2}=-4E\,\frac{w}{|w|^3}.$$

The acceleration points to zero and equals $\dfrac{4E}{|w|^2}$. This is the law of universal gravitation.
:::

The orbits of a spring are easy, so we have obtained the orbits of planets as well: ellipses with the Sun at a focus. If you take a repelling spring $z''=z$, its orbits are hyperbolas, and squaring gives the hyperbolic paths of comets.

## Dual forces

The pair "spring and gravity" is not the only one.

::: def The Kasner–Arnold theorem
The map $z^m$ sends orbits in the field of a force $\sim r^A$ to orbits in the field of a force $\sim r^B$ if
$$(A+3)(B+3)=4,\qquad m=\frac{A+3}2.$$
:::

Check: $A=1$ gives $m=2$ and $B+3=1$, that is $B=-2$.

## Problems

::: input The exponential mapped the line $\operatorname{Re}z=\ln3$. What is the curvature of the image?
wrong: That is the radius of the circle.
wrong: Only horizontal lines do not bend.
hint: $\tilde\kappa=e^{-x}\sin u$ with $u=90^\circ$.

The image is a circle of radius $3$, the curvature is $\dfrac13$.
:::

::: input The line $\operatorname{Re}z=1$ was squared. What is the curvature of the resulting parabola at its vertex $w=1$?
wrong: The line did bend: $(1+it)^2=1-t^2+2it$.
wrong: Do not forget to divide by $|f'|=2$.
hint: $\xi=i$, $f'=2$, $f''=2$.

$\operatorname{Im}\dfrac{2i}2=1$, divided by $|f'|=2$.
:::

::: input A weight on a spring moves along an ellipse with semi-axes $3$ and $1$ centered at zero. The orbit was squared. One focus of the new ellipse is at zero, where is the other?
wrong: That is the center of the new ellipse.
wrong: That is a focus of the original ellipse.
hint: $p+q=3$, $p-q=1$. The second focus is at $4pq$.

$p=2$, $q=1$, $4pq=8$. In general it is $a^2-b^2$.
:::

::: input What is the semi-major axis of this new ellipse?
wrong: That is the largest distance from zero: $3^2$.
wrong: That is the semi-minor axis, $p^2-q^2$.
hint: $p^2+q^2$.

$2^2+1^2=5$. The farthest point is $4+5=9$, the nearest is $5-4=1$ on the other side of zero.
:::

::: input A force grows as the cube of the distance, $A=3$. What is the exponent $B$ of the dual force?
wrong: That is $B+3$.
wrong: Check: $(3+3)(B+3)=4$.
hint: $B=\dfrac4{A+3}-3$.

$B+3=\dfrac46=\dfrac23$, $B=-\dfrac73$. The map is $z^3$.
:::

::: quiz Where is the center of attraction for the ellipse of a spring and for the ellipse of a planet?
- [ ] At a focus for both :: The force of a spring pulls to the center of the ellipse.
- [x] At the center for the spring, at a focus for the planet :: Squaring shifts the center by $2pq$, and a focus lands at zero.
- [ ] At the center for both :: The Sun stands at a focus, this is Kepler's first law.
:::

::: quiz Which lines does the exponential leave straight?
- [x] Horizontal ones :: $\sin u=0$, the curvature of the image is zero.
- [ ] Vertical ones :: They become circles.
- [ ] Those through zero :: The slope matters, while the position only affects the factor $e^{-x}$.
:::

::: do Tune the orbit
Choose $q$ so that the planet moves along an ellipse with eccentricity $0.8$.
:::
