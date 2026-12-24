title: The Riemann mapping theorem
stage: Applications
short: Any region without holes can be turned into a disk
book: 3.9, 12.6

Draw a blot without holes on a sheet of paper. In 1851 Riemann claimed that it can be mapped onto a disk conformally and one-to-one. He reasoned like a physicist and imagined what flows inside such a region. Later a gap was found in the proof, and it was made rigorous only around 1900. The physical idea itself remained correct, and we will follow it.

## What the theorem says

::: def The Riemann mapping theorem
Let $D$ be a simply connected region that is not the whole plane. Then there is a one-to-one analytic map $f$ of $D$ onto the unit disk. If we choose a point $p$ in $D$ and require $f(p)=0$, $f'(p)>0$, this map is unique.
:::

Why is the whole plane excluded? A function analytic on the whole plane with values in a disk is bounded, and by Liouville's theorem it is constant (lesson {{cauchy-formula}}). A hole is an obstacle too: a loop around it cannot be contracted, and in a disk every loop can.

The freedom of choice is three numbers. Two of them determine the point $p$ that goes to the center, the third one is responsible for a rotation. Maps of the disk onto itself have the same number of parameters (lesson {{maximum}}).

## Regions with a formula

| Region | Map onto the upper half-plane |
|---|---|
| Sector $0<\arg z<\alpha$ | $z^{\pi/\alpha}$ |
| Strip $0<\operatorname{Im}z<h$ | $e^{\pi z/h}$ |
| Plane without the ray $[0,\infty)$ | $\sqrt z$, the branch with angles from $0$ to $\pi$ |
| Upper half of the unit disk | $\left(\dfrac{1+z}{1-z}\right)^2$ |

From the half-plane $\dfrac{w-i}{w+i}$ leads to the disk.

::: example Example: a strip to a disk
**Given.** The strip $0<\operatorname{Im}z<\pi$. Find a map onto the disk that sends the middle of the strip $\frac{\pi i}2$ to the center.

**Step 1.** $w=e^z$ sends the strip to the upper half-plane. The point $\frac{\pi i}2$ goes to $i$.

**Step 2.** $\dfrac{w-i}{w+i}$ sends the half-plane to the disk, and $i$ to zero.

**Answer:** $\boxed{f(z)=\dfrac{e^z-i}{e^z+i}}$
:::

::: try A strip folds into a disk
The second panel shows the image of a rectangle. Increase $L$: the infinite ends of the strip shrink to two points of the circle, $-1$ and $1$, and the image fills the whole disk.
:::

## A map from an experiment with heat

What about a blot that has no formula? Cut it out of metal, surround the edge with ice, $T=0$, and put a point heater at $p$. When everything settles, the temperature $G_p(z)$ is harmonic everywhere except at $p$, where it goes to infinity like $-\ln|z-p|$.

::: def Green's function
$G_p(z)$ is the temperature at $z$ for a unit point source at $p$ and zero temperature on the boundary. Let $H$ be the dual of $G_p$. Then
$$f(z)=e^{-(G_p+iH)}$$
maps the region onto the disk, and $f(p)=0$.
:::

Let us check. On the boundary $G_p=0$, so $|f|=1$. At $p$ the temperature is infinite, so $f=0$. Isotherms go to circles centered at zero, and the paths of heat go to radii. After a trip around $p$ the function $H$ changes by $2\pi$, which does not change $f$.

The other direction is even shorter: if $f$ is known, then $G_p=-\ln|f|$. For the disk

$$G_p(z)=-\ln\left|\frac{z-p}{1-\bar pz}\right|.$$

::: try A heater in a disk
The bands of the modulus are isotherms, and color shows the path along which the heat left. Move the heater $p$ and the thermometer $q$. Then swap them: the reading $G$ stays the same.
:::

::: guess Symmetry
The heater is at $p$, the thermometer at $q$. They were swapped. Why did the reading not change?
---
In the formula for the disk $|z-p|$ and $|1-\bar pz|$ do not change when $z$ and $p$ are swapped. A conformal map carries Green's function from region to region, so the symmetry holds for a blot of any shape.
:::

For Riemann the existence of such a temperature followed from physics: the metal will heat up somehow. This is the step that had to be justified later.

## Polygons

For a polygon the map can be written as an integral. The half-plane goes to the polygon so that the points $x_1,\dots,x_n$ of the real axis become its vertices.

::: def The Schwarz–Christoffel formula
If the interior angles of the polygon are $\alpha_k$, then
$$f'(z)=C\prod_k(z-x_k)^{\alpha_k/\pi-1}.$$
:::

The idea is simple. While $z$ moves along the axis between neighboring $x_k$, the argument of $f'$ is constant, and the image moves along a straight line. When $z$ passes through $x_k$, the argument of the factor jumps by $\pi-\alpha_k$: the image turns by the exterior angle.

::: example Example: the arcsine draws a half-strip
**Given.** Two right angles, $x_{1,2}=\pm1$.

**Step 1.** $\dfrac{\alpha}\pi-1=-\dfrac12$, so $f'=\dfrac C{\sqrt{z-1}\sqrt{z+1}}$. For a suitable $C$ this is $\dfrac1{\sqrt{1-z^2}}$.

**Step 2.** Integrate.

**Answer:** $\boxed{f=\arcsin z}$. The half-plane goes to the half-strip $-\frac\pi2<\operatorname{Re}w<\frac\pi2$, $\operatorname{Im}w>0$.
:::

::: try A line breaks at a right angle
The line runs slightly above the real axis. Its image is almost a half-strip with two right angles. Raise the line: the corners get smoother.
:::

## Problems

::: input Find a map of the sector $0<\arg z<\frac\pi3$ onto the upper half-plane with $f(1)=1$, $f(0)=0$.
wrong: The angle must be opened, and a root compresses it.
wrong: The angle becomes $2\pi$, which is the whole plane with a cut.
hint: The angle is multiplied by the exponent.

$\frac\pi3\cdot3=\pi$.
:::

::: input Find a map of the strip $0<\operatorname{Im}z<1$ onto the upper half-plane with $f(0)=1$ and $f(x)\to0$ as $x\to-\infty$.
wrong: The angle reaches only $1$ radian, and it must reach $\pi$.
wrong: The strip goes to the lower half-plane.
hint: On the upper edge the argument of the image must be $\pi$.

For $z=x+i$ we get $e^{\pi x}e^{\pi i}<0$.
:::

::: input Find a map of the upper half-plane onto the disk with $f(2i)=0$ and $f(z)\to1$ as $z\to\infty$.
wrong: Its zero is at $i$.
wrong: The pole is inside the half-plane.
hint: The point symmetric to $2i$ must go to infinity.

On the real axis the numerator and the denominator are conjugate, so the modulus is $1$.
:::

::: input For the map from the previous problem find $|f'(2i)|$.
wrong: For $f=\frac{z-p}{z-\bar p}$ the value at $p$ is $\frac1{p-\bar p}$, and $p-\bar p=4i$.
wrong: Turn the fraction over.
hint: $f'(p)=\dfrac1{p-\bar p}$.

$\left|\dfrac1{4i}\right|=\dfrac14$. The farther the point is from the edge, the smaller the stretching.
:::

::: input A heater stands at the center of the unit disk, and the edge is in ice. What is $G_0$ at the point $\frac12$?
wrong: The temperature inside is positive: $-\ln\frac12$.
wrong: The temperature changes like the logarithm of the distance.
hint: $G_0=-\ln|z|$.

$-\ln\dfrac12=\ln2\approx0.693$.
:::

::: input The half-plane is mapped onto an equilateral triangle. What is the exponent of the factor $(z-x_k)$ in the Schwarz–Christoffel formula?
wrong: That is $\frac\alpha\pi$. Subtract one.
wrong: Check the sign: at an acute angle $f'$ goes to infinity.
hint: $\dfrac\alpha\pi-1$ with $\alpha=\dfrac\pi3$.

$\dfrac13-1=-\dfrac23$.
:::

::: quiz Which region cannot be mapped onto a disk conformally and one-to-one?
- [ ] The interior of the Koch snowflake :: It is simply connected. A jagged boundary does not bother the theorem.
- [ ] The plane without a ray :: It can: first a root, then the half-plane to the disk.
- [x] The ring $1<|z|<2$ :: It contains a loop that cannot be contracted.
:::

::: quiz Two maps of the same region onto the disk send $p$ to zero. How can they differ?
- [x] Only by a rotation :: The composition of one with the inverse of the other is a map of the disk onto itself that fixes zero. By Schwarz's lemma it is a rotation.
- [ ] By the stretching near $p$ :: The modulus of $f'(p)$ is determined uniquely.
- [ ] In any way :: Two degrees of freedom have already been spent on the choice of $p$.
:::

::: do Heat two points equally
The edge of the disk is in ice. $A$ and $B$ are the temperatures at $0.2$ and $0.8$. Place the heater $p$ between them so that they become equal. The midpoint $0.5$ will not do: the ice is closer to the right point. Lesson {{hyperbolic-motions}} explains what this place is.
:::
