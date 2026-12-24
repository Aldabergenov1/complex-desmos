title: The Dirichlet problem
stage: Applications
short: The temperature inside from the temperature on the edge
book: 12.7

The upper half of the rim of a disk is heated with steam, $T=100$, and the lower half is kept in ice, $T=0$. What is the temperature at the point halfway from the center to the top? In 1890 Hermann Schwarz found a way to answer with a ruler and a protractor: the result is $79.5$. We begin with it.

## The disk and Schwarz's rule

At the center everything is simple: the temperature is harmonic, so it equals the average over the circle (lesson {{harmonic}}). For another point $a$ we would like to do the same, and a map of the disk onto itself that swaps $0$ and $a$ helps (lesson {{maximum}}):

$$M(z)=\frac{a-z}{1-\bar az}.$$

The function $T(M(z))$ is harmonic too, and at zero it equals $T(a)$. So $T(a)$ is the average over the circle of the temperatures rearranged by $M$. It remains to see how $M$ rearranges the points of the circle.

::: def Schwarz's rule
Draw a chord through $a$ and a point $z$ of the circle. Its other end is $M(z)$. To find $T(a)$, move the temperature of every point of the circle to the other end of the chord through $a$ and take the average.
:::

::: example Example: a hot top
**Given.** $T=100$ on the upper semicircle, $T=0$ on the lower one, $a=\frac i2$.

**Step 1.** The hot arc ends at $1$ and $-1$. The chord from $1$ through $\frac i2$ comes out at $M(1)=\dfrac{-3+4i}5$, and the one from $-1$ symmetrically at $\dfrac{3+4i}5$.

**Step 2.** The hot arc goes to the arc between them that passes through the bottom. What is left is the top piece, whose angle is $2\arctan\frac34\approx73.7^\circ$.

**Step 3.** The share of the hot arc is $\dfrac{360-73.7}{360}$.

**Answer:** $\boxed{T\approx79.5}$
:::

::: try Chords through a point
Color shows temperature, and lines of one color are isotherms. Drag $a$ inside the disk. The two chords mark the ends of the transferred hot arc. When $a$ approaches the lower edge, this arc shrinks to a point, and it becomes cold.
:::

## Poisson's formula

The transfer along chords stretches arcs unevenly. If a point $z$ moves by a small angle, its partner moves by an angle that differs by the factor $|M'(z)|$. This gives a formula with weights.

::: def Poisson's formula
$$T(a)=\frac1{2\pi}\int_0^{2\pi}\frac{1-|a|^2}{|e^{it}-a|^2}\,T(e^{it})\,dt.$$
The fraction is called the Poisson kernel. It is the weight with which a point of the circle influences $a$.
:::

For $a=0$ all weights are one, and we get the ordinary average. The influence decays as the square of the distance: a point twice as far has a quarter of the influence.

::: more Why the formula gives a harmonic function
The kernel is the real part of a function analytic in $a$:
$$\frac{1-|a|^2}{|z-a|^2}=\operatorname{Re}\frac{z+a}{z-a},\qquad|z|=1.$$
The integral is a sum of such functions with weights $T$, so it is harmonic. If we drop $\operatorname{Re}$, we get Schwarz's formula, which recovers the whole analytic function from its real part on the boundary.
:::

::: try Check with an integral
On the edge $T=\cos^2t$. Poisson's integral agrees with the last row for every $a$ inside the disk. Where the short formula comes from is explained below.
:::

## Without an integral

If the temperature on the edge is a polynomial in $\cos t$ and $\sin t$, no integral is needed. The function $\cos nt$ continues into the disk as $\operatorname{Re}z^n=r^n\cos nt$, and $\sin nt$ as $\operatorname{Im}z^n$.

::: example Example: the temperature $\cos^2t$
**Given.** On the circle $T=\cos^2t$. Find $T$ inside.

**Step 1.** $\cos^2t=\dfrac{1+\cos2t}2$.

**Step 2.** Replace $\cos2t$ by $\operatorname{Re}z^2$.

**Answer:** $\boxed{T=\dfrac{1+x^2-y^2}2}$. Simply taking $x^2$ is not allowed: the values on the edge are right, but $\Delta x^2=2$.
:::

Any reasonable function on the circle can be expanded in a Fourier series, and every harmonic continues inside with its own $r^n$. Fast oscillations die out right near the edge, so deep in the disk only smooth changes are visible.

## The half-plane

In the upper half-plane the answer is even simpler. Let a segment of the real axis be heated, and the rest of the axis be in ice.

::: def Temperature is an angle
If a segment is kept at $T=1$ and the rest of the axis at $T=0$, then
$$T(a)=\frac\varphi\pi,$$
where $\varphi$ is the angle at which the segment is seen from the point $a$.
:::

The angle is $\arg(z-q)-\arg(z-p)$ for the ends $p<q$, and each argument is harmonic. On the segment itself it is $\pi$, outside it is zero. The isotherms are arcs of circles through $p$ and $q$: inscribed angles are equal.

::: try How big the heater looks
From the point $i$ the segment is seen at a right angle, and the temperature is exactly one half. Move $a$ along a line of one color: the angle does not change.
:::

::: guess Approaching the jump
The point $1$, where the temperature on the edge jumps from $1$ to $0$, can be approached from inside along different lines. What temperature is obtained in the limit?
---
Any between $0$ and $1$, it all depends on the direction. Near the point $1$ the argument of $a+1$ is almost zero, and $T\approx\frac{\arg(a-1)}\pi$ remains. Along the vertical it is $\frac12$.
:::

For an arbitrary simply connected region the recipe is the same. Map it to a disk or a half-plane, carry the boundary values over, solve the problem and return. Whether such a map exists is discussed in lesson {{riemann-map}}.

## Problems

::: input On the unit circle $T=\cos^2t$. Find the temperature at the point $\frac12$.
wrong: That is $x^2$, which is not harmonic.
wrong: That is the temperature at the center.
hint: $T=\dfrac{1+\operatorname{Re}a^2}2$.

$\dfrac{1+1/4}2=\dfrac58$.
:::

::: input In the upper half-plane the segment $[-1,1]$ is kept at $T=1$ and the rest of the axis at $T=0$. What is the temperature at $i\sqrt3$?
wrong: That is the angle. Divide it by $\pi$.
wrong: That is the temperature at $i$. Here we are farther away.
hint: Half of the angle is $\arctan\dfrac1{\sqrt3}$.

The segment is seen at an angle of $60^\circ$.
:::

::: input The point $a=\frac12$ is in the unit disk. How many times stronger is the influence of the point $1$ of the circle on $T(a)$ than that of the point $-1$?
wrong: That is how many times closer it is. The weight depends on the square of the distance.
wrong: The distances are $\frac12$ and $\frac32$.
hint: The weights are in the ratio of $\dfrac1{|1-a|^2}$ to $\dfrac1{|-1-a|^2}$.

$\left(\dfrac{3/2}{1/2}\right)^2=9$.
:::

::: input On the unit circle $T=8\sin3t$. Find the temperature at $\frac i2$.
wrong: $i^3=-i$, hence the minus sign.
wrong: That is the temperature at the point $i$ on the edge. Inside it is multiplied by $r^3$.
hint: $T=8\operatorname{Im}a^3$.

$8\operatorname{Im}\left(-\dfrac i8\right)=-1$.
:::

::: input Consider the ring between the circles $|z|=1$ and $|z|=8$. On the inner one $T=0$, on the outer one $T=1$. What is the temperature on the circle $|z|=2$?
wrong: The temperature does not change linearly, it follows the logarithm of the radius.
wrong: That is the ratio of the radii. You need the ratio of the logarithms.
hint: $T=A\ln|z|+B$.

$\dfrac{\ln2}{\ln8}=\dfrac13$.
:::

::: input A quarter of the circle is heated to $100$, and the rest is kept at $0$. What is the temperature at the center?
wrong: A quarter is heated, not a half.
wrong: That is the highest temperature on the edge.
hint: At the center all weights are the same.

It is the average over the circle.
:::

::: quiz At one interior point of a plate the temperature turned out to equal the highest temperature on the edge. What does it mean?
- [ ] There is a heater hidden inside :: It is possible without one too, but only in one case.
- [x] The whole plate has the same temperature :: The average over a circle around the point equals the maximum, so the whole circle is at the maximum. The plate fills up this way.
- [ ] The point is close to the hot edge :: Close to the edge the temperature is close to the maximum but strictly less.
:::

::: quiz On the edge of the disk the temperature varies as $\cos50t$. What will a thermometer show at distance $0.9$ from the center?
- [ ] Oscillations of almost the same strength :: $0.9^{50}\approx0.005$.
- [x] Almost zero :: The harmonic number $50$ is multiplied by $r^{50}$.
- [ ] A high temperature :: Inside it is never higher than on the edge.
:::

::: do Find a point where $T=\frac14$
The segment $[-1,1]$ is hot, the rest of the axis is cold. Move $a$ to where the segment is seen at an angle of $45^\circ$. Any point of the isotherm will do.
:::
