title: Flows and temperature
stage: Applications
short: Flow past a wing and the Dirichlet problem
book: 11.3, 12.1–12.2, 12.5, 12.7

In lesson {{vector-field}} the Pólya field was a picture of an integral. Turn the idea around: take a real flow or a distribution of heat and describe it by an analytic function. Then a hard region can be replaced by a simple one, and the answer carried over by a conformal map.

## The complex potential

Water is incompressible and flows without rotation. By lesson {{vector-field}} its velocity is $\bar f$ for an analytic $f$. Take the antiderivative, $\Phi'=f$, and write $\Phi=\varphi+i\psi$.

::: def Complex potential
The velocity of the flow at $z$ is $\overline{\Phi'(z)}$. The lines $\psi=\text{const}$ are streamlines, the water moves along them. The lines $\varphi=\text{const}$ cross them at right angles.
:::

Why along $\psi=\text{const}$: on such a line $d\Phi$ is real, that is $\Phi'\,dz$ is real. So $dz$ has the same direction as $\overline{\Phi'}$ (or the opposite one), and that is the velocity.

| Flow | $\Phi(z)$ | Velocity |
|---|---|---|
| Uniform, speed $U$ to the right | $Uz$ | $U$ |
| Source at zero, output $Q$ | $\frac{Q}{2\pi}\ln z$ | away from zero, $\frac{Q}{2\pi r}$ |
| Counterclockwise vortex, circulation $\Gamma$ | $-\frac{i\Gamma}{2\pi}\ln z$ | around, $\frac{\Gamma}{2\pi r}$ |
| Dipole | $\frac1z$ | see lesson {{vector-field}} |

Flows can be added: a sum of potentials is a potential again.

## Flow past a cylinder

Add a uniform flow and a dipole: $\Phi=z+\dfrac1z$. On the unit circle $z=e^{i\theta}$

$$\Phi=e^{i\theta}+e^{-i\theta}=2\cos\theta,$$

a real number, so $\psi=0$. The whole circle is a streamline. No water crosses it, and we can put a solid cylinder inside: the flow outside does not change.

::: guess Where the water stops and where it speeds up
The stream runs from left to right and goes around the disk. At which points of the circle is the speed zero, and at which is it largest?
---
It stops at $\pm1$, in front and behind: $\Phi'=1-\frac1{z^2}=0$. It is fastest at $\pm i$: there $\Phi'=2$, twice the speed of the incoming stream.
:::

::: try A stream around a cylinder
$P$ is the potential, and the field is built from its derivative $f$. The arrows inside the disk mean nothing, the cylinder is there.

Now spin the cylinder: set $k=-1$. The water above it goes faster and below it slower. Where it is faster the pressure is lower (Bernoulli's law), and lift appears. That is how a spinning ball flies.
:::

## Conformal change: from a disk to a wing

::: def Carrying a flow over
Let $w=g(z)$ map the region $D$ conformally onto a region $D'$ where the flow $\Phi(w)$ is known. Then $\Phi(g(z))$ is the potential of a flow in $D$, and boundaries go to boundaries.
:::

A composition of analytic functions is analytic, and the streamline $\psi=0$ stays a streamline. So it is enough to solve the problem once, for a disk. The Joukowsky function from lesson {{mappings}} turns a disk into an ellipse or an airfoil and carries the ready answer over.

::: try Flow past an ellipse
$g$ is the inverse of the Joukowsky function: it sends the outside of the ellipse to the outside of the disk of radius $r$. Decrease $r$ to one: the ellipse flattens into a plate along the stream, and the stream stops noticing it.
:::

## Temperature

A plate has reached a steady temperature $T$. Heat accumulates nowhere, so $T$ satisfies Laplace's equation, that is, it is harmonic. By lesson {{derivative}} it is the real (or imaginary) part of an analytic function.

::: def The Dirichlet problem
The temperature on the boundary of a region is known. Find the harmonic function inside that takes these values.
:::

The mean value property gives two conclusions at once. The temperature at the center of a disk is the average over the circle. And no point inside is hotter than the whole boundary.

::: example Example: a half-plane with two temperatures
**Given.** The upper half-plane. On the negative half-axis $T=1$, on the positive one $T=0$.

**Step 1.** Look for a harmonic function that depends only on the angle: $\arg z=\operatorname{Im}\ln z$ is harmonic.

**Step 2.** On the positive half-axis $\arg z=0$, on the negative one $\pi$. Divide by $\pi$.

**Answer:** $\boxed{T=\dfrac{\arg z}{\pi}}$. The lines of equal temperature are rays from zero.
:::

::: example Example: a disk with a hot top
**Given.** The unit disk, with $T=1$ on the upper semicircle and $T=0$ on the lower one.

**Step 1.** Map the disk to a half-plane: $w=i\,\dfrac{1+z}{1-z}$. The point $0$ goes to $i$, the upper semicircle to the negative half-axis, the lower one to the positive half-axis.

**Step 2.** In the half-plane the answer is known. Substitute.

**Answer:** $\boxed{T(z)=\dfrac1\pi\arg\left(i\,\dfrac{1+z}{1-z}\right)}$. At the center it is $\frac1\pi\cdot\frac\pi2=\frac12$, the average over the circle, as it should be.
:::

::: more Finding a temperature with a ruler: Schwarz's observation
Suppose you need the temperature at a point $a$ of the disk. Take every point of the circle, draw the chord through $a$ and move the temperature to its other end. The average of the new temperatures over the circle is $T(a)$.

If $a$ is close to the cold edge, the distant hot half is focused through $a$ onto a short arc, and the average comes out low. The proof is in Needham's book, §12.7.2: it uses a map of the disk onto itself that swaps $0$ and $a$.
:::

## Problems

::: input A stream goes around a cylinder, $\Phi=z+\frac1z$. What is the speed at the point $2i$?
wrong: $(2i)^2=-4$, so the terms add up.
wrong: That is the speed on the cylinder itself, at $i$.
hint: $|\Phi'(2i)|$, $\Phi'=1-\dfrac1{z^2}$.

$1-\dfrac1{-4}=\dfrac54$. Far from the cylinder the speed tends to $1$.
:::

::: input The potential is $\Phi=z^2$. Find the velocity at $1+i$ as a complex number.
wrong: That is $\Phi'$. The velocity is its conjugate.
hint: $\overline{\Phi'(z)}$.

$\Phi'=2z=2+2i$, the velocity is $2-2i$. This is how water flows in a corner between two walls.
:::

::: input Find the point of the upper half-plane where the flow $\Phi=z-\dfrac1z$ stops.
wrong: $\Phi'=1+\frac1{z^2}$, which is $2$ at one.
hint: $\Phi'(z)=0$.

$1+\dfrac1{z^2}=0$, $z^2=-1$.
:::

::: input In the half-plane from the example find the temperature at $1+i$.
wrong: Do not forget to divide the angle by $\pi$.
wrong: The angle must be in radians, and then divided by $\pi$.
hint: $T=\dfrac{\arg z}\pi$.

$\dfrac{\pi/4}{\pi}=\dfrac14$. It is closer to the cold half.
:::

::: input In the disk with a hot top find the temperature at $\dfrac i2$. You may enter an expression with `atan` or a number with three digits.
wrong: The temperature does not change linearly. Compute $w$ and its angle.
wrong: That is the temperature at the center.
hint: $w=i\cdot\dfrac{1+i/2}{1-i/2}=\dfrac{-4+3i}5$.

$\arg(-4+3i)=\pi-\arctan\frac34$, divide by $\pi$: $T\approx0.795$.
:::

::: quiz Can a point inside a plate without heaters settle at a temperature higher than the whole boundary?
- [ ] Yes, if the boundary is uneven :: The shape of the boundary does not matter.
- [x] No :: The temperature at a point is the average over a small circle around it, so there is no strict maximum inside.
- [ ] Yes, at a center of symmetry :: At the center of a disk you get the average over the boundary, which does not exceed the maximum.
:::

::: do Merge the stagnation points
While the cylinder does not rotate, the water stops at $1$ and $-1$. Change $k$: these points travel along the circle toward each other. Find the $k$ at which they meet. Hint: $f(z)=0$ is a quadratic equation.
:::

## What next

This is the end of the basics. If you want to go deeper, Needham's book has what this course does not: hyperbolic geometry inside the disk (chapter 6), fields on the sphere and the Poincaré–Hopf theorem (chapter 10), analytic continuation by reflections (§5.11).
