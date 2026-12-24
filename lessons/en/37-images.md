title: The method of images and the wing
stage: Applications
short: Remove the wall and put up a mirror
book: 12.5.2–12.5.4
terms: lift

A source stands near a wall. The water reaches the wall and spreads along it. How can such a flow be computed exactly? Remove the wall, and behind it, at the mirror image, put a second source just like the first. On our side the flow does not change.

## A straight wall

Halfway between two equal sources no water flows across: the push is the same from both sides. So the middle line is a streamline, and it can be treated as a wall.

One formula works for any set of sources, vortices and dipoles. Let $\Phi(z)$ be the potential without the wall, and let the wall run along the real axis.

::: def Reflection in a line
The flow with a wall along the real axis:
$$\Omega(z)=\Phi(z)+\overline{\Phi(\bar z)}.$$
:::

On the real axis $\bar z=z$, the second term is the conjugate of the first, and the sum is real. The imaginary part $\psi$ is zero, and the lines $\psi=\text{const}$ are streamlines (lesson {{flows}}).

::: example Example: where the water runs fastest along the wall
**Given.** A source at $ih$, $\Phi=\ln(z-ih)$, with a wall along the real axis.

**Step 1.** $\Omega=\ln(z-ih)+\ln(z+ih)=\ln(z^2+h^2)$.

**Step 2.** The velocity on the wall is $\Omega'(x)=\dfrac{2x}{x^2+h^2}$. Right below the source it is zero: the water stops there.

**Step 3.** The derivative vanishes at $x=\pm h$.

**Answer:** the water is fastest at the distance $\boxed{h}$ from the source along the wall, and the speed there is $\dfrac1h$.
:::

::: try A source near a wall
Drag $p$: the image follows, and the arrows on the real axis keep pointing along it. To replace the sources by vortices, type $P$ as `-i ln(z-p) + i ln(z-conj(p))`.
:::

::: guess The sign of the image
Why does a reflected source remain a source, while a reflected vortex reverses its rotation?
---
In a mirror water still flows out of the point, but the hand of a clock runs backward. The formula says the same: $\overline{-i\ln(\bar z-p)}=i\ln(z-\bar p)$.
:::

The pair of a vortex and its image has an unexpected consequence. The vortex carries itself along the wall: it is moved by the field of its image. That is why the vortices left by the wings of an airplane spread apart near the ground.

## A round wall

For a circle the mirror is inversion (lesson {{inversion}}).

::: def The circle theorem
Let all singularities of $\Phi$ lie outside the disk $|z|\le R$. The flow around the cylinder is
$$\Omega(z)=\Phi(z)+\overline{\Phi\!\left(\frac{R^2}{\bar z}\right)}.$$
:::

On the circle $\frac{R^2}{\bar z}=z$, and the sum is real again. For the uniform stream $\Phi=z$ we get $z+\frac{R^2}z$, the flow past a cylinder from lesson {{flows}}. The dipole at zero is the image of the infinitely distant origin of the stream.

::: try A source next to a cylinder
The image of the source $p$ is a source at the point $q$ inside the disk. Move $p$ toward the circle and away from it. There is also a sink at zero.
:::

Where did the sink come from? No water crosses the circle, so the sources and sinks inside must balance. The source at $q$ needs a partner. By the formula it is the image of infinity, where all the water from $p$ goes.

## The wing

The Joukowsky function $w=\zeta+\frac1\zeta$ (lesson {{mappings}}) sends a circle through the point $1$ to a profile with a sharp trailing edge $w=2$. We know the flow around a disk, so carry it over to the wing.

But there are many solutions: a vortex of any strength can be added to the flow around the disk, and the circle remains a streamline. Which one is real? Near the sharp edge almost all of them give infinite speed. Because of viscosity a real fluid chooses the only one with a finite speed at the edge.

::: def The Kutta–Joukowsky condition
The circulation around a wing is such that the stream leaves the sharp edge smoothly. On the disk this means that the velocity is zero at the preimage of the edge.
:::

::: example Example: the lift of a plate
**Given.** A stream of speed $U$ at the angle $\alpha$ to the plate $[-2,2]$. The preimage of the plate is the unit circle.

**Step 1.** The flow around the disk with a clockwise vortex:
$$\Omega=U\left(e^{-i\alpha}\zeta+\frac{e^{i\alpha}}\zeta\right)+ik\ln\zeta.$$

**Step 2.** The condition at $\zeta=1$: $\ U\left(e^{-i\alpha}-e^{i\alpha}\right)+ik=0$, hence $k=2U\sin\alpha$.

**Step 3.** The circulation is $\Gamma=2\pi k=4\pi U\sin\alpha$. By the Kutta–Joukowsky theorem the lift per unit length of the wing is $\rho U\Gamma$.

**Answer:** $\boxed{4\pi\rho U^2\sin\alpha}$. For small angles the force grows in proportion to the angle of attack.
:::

::: try A wing at an angle
$P$ is the flow around the disk, and $g$ takes the wing back to the disk. Color shows the direction of the stream. For $k=0$ there is a motley dot at the sharp edge on the right: the water turns around the edge, its direction jumps there, and the speed is infinite. Zoom in on it with the wheel. Increase $k$ until the dot disappears: this is $k=2.2\sin a$. The Field button turns the arrows on, inside the wing they mean nothing.
:::

::: more Limits of the model
The fluid here has no viscosity, and the stream never separates from the wing. For a thin wing at a small angle the computation agrees well with experiment. At a large angle the stream breaks away, the lift drops, and the formula stops working. Drag in this model is always zero, which is d'Alembert's paradox.
:::

## Problems

::: input The source $\Phi=\ln(z-2i)$ stands above a wall along the real axis. What is the largest speed of the water on the wall?
wrong: That is the speed right below the source, the smallest one.
wrong: Do not forget the image: it doubles the velocity along the wall.
hint: On the wall the speed is $\dfrac{2x}{x^2+h^2}$, with the maximum at $x=h$.

$\dfrac{2\cdot2}{4+4}=\dfrac12$.
:::

::: input The vortex $-i\ln(z-3i)$ is near the same wall. At what speed does it move along the wall itself?
wrong: The wall is at distance $3$, and the image is twice as far.
wrong: A vortex is not moved by its own field, but the field of its image acts on it.
hint: The image is at $-3i$, and the speed at distance $r$ from a vortex is $\frac1r$.

The distance to the image is $6$.
:::

::: input A source stands at the point $2i$, and the cylinder is the unit disk. Where is the image of the source?
wrong: That is $\frac1p$. You need the inversion $\frac1{\bar p}$, which keeps the point on the same ray.
wrong: That is a reflection in a line.
hint: $\dfrac1{\overline{2i}}$.

$\dfrac1{-2i}=\dfrac i2$.
:::

::: input A stream of unit speed goes past a cylinder of radius $3$. What is the speed at the point $6$?
wrong: That is for the unit cylinder. Here $\Omega=z+\frac9z$.
wrong: That is the speed at the side, at $6i$. In front of the cylinder the water slows down.
hint: $\Omega'=1-\dfrac{R^2}{z^2}$.

$1-\dfrac9{36}=\dfrac34$.
:::

::: input A source stands in the corner between two perpendicular walls. How many images are needed?
wrong: The images are themselves reflected in the extensions of the walls.
wrong: There are four points together with the source itself.
hint: Reflect $p$ in both axes, then reflect the images.

The source is at $p$, the images are at $\bar p$, $-\bar p$ and $-p$.
:::

::: input A plate stands at $30^\circ$ to a stream of unit speed. Find $k$ from the Kutta–Joukowsky condition.
wrong: That is $\sin30^\circ$. You need $2\sin\alpha$.
wrong: The angle is in radians here. Convert $30^\circ$ to $\frac\pi6$.
hint: $k=2U\sin\alpha$.

$2\cdot\frac12=1$.
:::

::: quiz Why does the real flow around a wing have non-zero circulation?
- [ ] The wing rotates the air like a cylinder :: The wing does not spin.
- [x] Otherwise the speed at the sharp edge would be infinite :: Of all the solutions nature chooses the one where the stream leaves the edge smoothly.
- [ ] The circle theorem requires it :: The theorem allows any circulation.
:::

::: quiz A sink is placed next to a straight wall. What is its image?
- [x] A sink of the same strength :: The pull must be the same from the other side, then nothing flows across the wall.
- [ ] A source of the same strength :: Then water would flow from the source to the sink straight through the wall.
- [ ] A vortex :: A vortex comes only from a vortex.
:::

::: do Let the stream leave the sharp edge
The wing stands at an angle of $0.3$ radians. Choose the $k$ for which the water leaves the edge smoothly. The velocity on the disk at the preimage of the edge is $v$.
:::
