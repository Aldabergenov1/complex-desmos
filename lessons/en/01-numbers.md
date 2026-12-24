title: Complex numbers
stage: The plane and functions
short: Multiplication rotates and stretches
book: 1.1–1.3
terms: modulus; conjugate

Complex numbers are usually introduced as "the square root of minus one", and it stays unclear what that is. On the plane you can see it: a number is a point, addition shifts it like a vector, and multiplication rotates and stretches the whole plane.

## Why we need i

The equation $x^2=-1$ has no real solutions, because the square of a real number is never negative. Historically, numbers with $i$ were needed for something else: for cubic equations with ordinary real roots (lesson {{roots}}). Add a new number $i$ with the rule $i^2=-1$ and ask that brackets expand as usual. Everything you can build from real numbers and $i$ then has the form

$$z=x+iy,\qquad x,y\in\mathbb R.$$

Higher powers of $i$ bring nothing new: $i^3=-i$, $i^4=1$, and then they repeat. The number $x$ is called the real part, $x=\operatorname{Re}z$, and $y$ the imaginary part, $y=\operatorname{Im}z$. Note that $\operatorname{Im}z$ itself is real, with no $i$ in it.

The pair $(x,y)$ is a point of the plane, so we draw $z$ as a point or as an arrow from zero to that point.

## Addition and distance

Add coordinate by coordinate; the arrows follow the parallelogram rule. The length of the arrow is called the modulus:

$$|z|=\sqrt{x^2+y^2}.$$

The difference $z-a$ is the arrow from $a$ to $z$, so $|z-a|$ is the distance between the points. The equation $|z-a|=r$ describes the circle with center $a$ and radius $r$.

## Angle and exponential form

The same point can be given by its distance to zero $r=|z|$ and its angle $\varphi$ from the positive half-axis:

$$z=r(\cos\varphi+i\sin\varphi).$$

The angle is written $\varphi=\arg z$. It is defined up to $2\pi$, since a full turn returns to the same point. In lesson {{logarithm}} this ambiguity produces logarithms and branch cuts.

::: def Euler's formula
$$e^{i\varphi}=\cos\varphi+i\sin\varphi,\qquad\text{hence}\qquad z=re^{i\varphi}.$$
:::

Lesson {{euler}} deals with this formula in detail, here is the short version. Why does an exponential suddenly run around a circle? Let $t$ be time and let a point be at $z(t)=e^{it}$. Its velocity is $z'=ie^{it}=iz$, which is the position turned by $90^\circ$. The point always moves at right angles to its own arrow, so its distance to zero does not change. It starts at $1$ and its speed is $1$. So in time $\varphi$ it travels an arc of length $\varphi$ along the unit circle and ends up at angle $\varphi$.

::: more The same with a power series
Put $i\varphi$ into the exponential series and group the powers:

$$e^{i\varphi}=1+i\varphi-\frac{\varphi^2}{2!}-\frac{i\varphi^3}{3!}+\frac{\varphi^4}{4!}+\dots$$

The terms without $i$ add up to $1-\frac{\varphi^2}{2!}+\frac{\varphi^4}{4!}-\dots=\cos\varphi$. The terms with $i$ give $i\left(\varphi-\frac{\varphi^3}{3!}+\dots\right)=i\sin\varphi$. The series converges absolutely, so rearranging is allowed.
:::

To find the angle, draw the point, look at the quadrant, and only then compute an arctangent. The formula $\varphi=\arctan\frac yx$ holds only to the right of the imaginary axis. For $z=-1-i$ it gives $45^\circ$, while the correct angle is $-135^\circ$.

## What multiplication does

::: def Multiplication in exponential form
When you multiply, moduli multiply and angles add: $r_1e^{i\varphi_1}\cdot r_2e^{i\varphi_2}=r_1r_2\,e^{i(\varphi_1+\varphi_2)}$.
:::

To check it, expand $(\cos\varphi_1+i\sin\varphi_1)(\cos\varphi_2+i\sin\varphi_2)$. The real part is $\cos\varphi_1\cos\varphi_2-\sin\varphi_1\sin\varphi_2=\cos(\varphi_1+\varphi_2)$, and the imaginary part is $\sin(\varphi_1+\varphi_2)$.

So multiplying the whole plane by $a$ rotates it by $\arg a$ and stretches it by $|a|$. Multiplying by $i$ is a rotation by $90^\circ$. Two of them make $180^\circ$, which is multiplication by $-1$. The equation $i^2=-1$ turns out to be a statement about two rotations.

::: try Multiply two points
Drag the white points $p$ and $q$. The black point $w$ is their product.

- Put $q$ at $i$: the arrow $w$ turns exactly $90^\circ$ away from $p$.
- Put $q$ at $2$: same angle, twice the length.
- Put $q$ at $-1$: $w$ lands opposite $p$.
:::

The same conclusion without trigonometry. Take $a=4+3i$ and expand: $az=4z+3\,(iz)$. In words: go four lengths of the arrow $z$ forward and three such lengths sideways, at a right angle. This is a right triangle $3$, $4$, $5$ built with $z$ as the ruler. Its hypotenuse is five times longer than $z$ and is turned by the same angle, whatever $z$ is.

## Conjugation and division

The conjugate $\bar z=x-iy$ is the reflection in the horizontal axis. The angles of $z$ and $\bar z$ are opposite, so they cancel in the product:

$$z\bar z=x^2+y^2=|z|^2.$$

That gives a recipe for division: multiply the top and the bottom by the conjugate of the denominator.

::: example Example: division
**Given.** Compute $\dfrac{3+i}{1-2i}$.

**Step 1.** The conjugate of the denominator is $1+2i$. Multiply the top and the bottom by it.

**Step 2.** The bottom is $|1-2i|^2=1+4=5$. The top is $(3+i)(1+2i)=3+6i+i+2i^2=1+7i$.

**Answer:** $\boxed{\dfrac{1+7i}{5}}$
:::

In exponential form division is even simpler: divide the moduli, subtract the angles. In particular $1/z$ has the reciprocal modulus and the opposite angle.

## Powers and roots

Raising to the power $n$ means multiplying $n$ times, so

$$\left(re^{i\varphi}\right)^n=r^ne^{in\varphi}.$$

::: example Example: a high power
**Given.** Compute $(1+i\sqrt3)^6$.

**Step 1.** The modulus is $\sqrt{1+3}=2$, the angle is $60^\circ$.

**Step 2.** The sixth power has modulus $2^6=64$ and angle $6\cdot60^\circ=360^\circ$, which is $0$ again.

**Answer:** $\boxed{64}$
:::

::: try Powers of one point
While $|p|=1$, the powers walk around the circle in equal steps. Move $p$ inside the circle and the powers spiral into zero. Outside they run away.
:::

A root goes the other way: we look for $z$ with $z^n=c$. The modulus is $\sqrt[n]{|c|}$. The angle is more interesting: $n\varphi$ must agree with $\arg c$ up to full turns, so

$$\varphi_k=\frac{\arg c+2\pi k}{n},\qquad k=0,1,\dots,n-1.$$

There are exactly $n$ roots, and they sit at the vertices of a regular $n$-gon.

::: example Example: cube roots
**Given.** Solve $z^3=8i$.

**Step 1.** $|8i|=8$, so $|z|=2$. The angle is $\arg 8i=90^\circ$.

**Step 2.** The first root has angle $\frac{90^\circ}{3}=30^\circ$. Add $\frac{360^\circ}{3}=120^\circ$ each time: $150^\circ$ and $270^\circ$.

**Answer:** $\boxed{\sqrt3+i,\ \ -\sqrt3+i,\ \ -2i}$
:::

## Common mistakes

- $|z_1+z_2|$ is not $|z_1|+|z_2|$. Only the triangle inequality $|z_1+z_2|\le|z_1|+|z_2|$ holds.
- $|z|^2$ and $z^2$ are different: the first is real, the second usually is not.
- Complex numbers cannot be compared with $<$ and $>$. Compare their moduli.

## Problems

::: input Compute $(2+3i)(1-i)$.
wrong: It looks like you used $i^2=+1$. Note that $3i\cdot(-i)=-3i^2$, which is $+3$.
hint: Expand the brackets as usual and replace $i^2$ by $-1$.

$2-2i+3i-3i^2=2+i+3=5+i$.
:::

::: input Compute $\dfrac{1}{3-4i}$.
wrong: The modulus is right. Check the sign of the angle: it is negative for $3-4i$, so it is positive for the reciprocal.
wrong: You need to divide by $|z|^2$, which is $25$.
hint: Multiply the top and the bottom by $3+4i$.

$\frac{3+4i}{(3-4i)(3+4i)}=\frac{3+4i}{9+16}=\frac{3+4i}{25}=0.12+0.16i$.
:::

::: input Compute $(\sqrt3+i)^3$.
wrong: The modulus is right. The angle is $3\cdot30^\circ=90^\circ$, the direction of $i$.
hint: Find the modulus and the angle of $\sqrt3+i$.

The modulus is $\sqrt{3+1}=2$ and the angle is $30^\circ$. After cubing, the modulus is $8$ and the angle is $90^\circ$.
:::

::: input Solve $z^2=-4i$. Enter the root with positive real part.
wrong: That is the other root. The one on the right is needed.
wrong: Check the modulus: it must be $\sqrt4=2$, while $2-2i$ has modulus $2\sqrt2$.
hint: The modulus of the root is $\sqrt4$, the angle is half of $-90^\circ$.

$|z|=2$, $\varphi=-45^\circ$: $z=2\left(\frac{\sqrt2}2-\frac{\sqrt2}2i\right)=\sqrt2-\sqrt2\,i$.
:::

::: quiz A number was multiplied by $-2i$. What happened to its arrow?
- [ ] It turned $90^\circ$ counterclockwise and doubled :: That is multiplication by $2i$. The angle of $-2i$ is $-90^\circ$.
- [x] It turned $90^\circ$ clockwise and doubled :: The modulus of $-2i$ is $2$ and its angle is $-90^\circ$.
- [ ] It was reflected in the horizontal axis and doubled :: Reflection comes from conjugation. Multiplication always rotates.
:::

::: quiz What does the condition $|z-1|=|z+1|$ describe?
- [ ] A circle centered at zero :: A circle is a constant distance to one point. Here two distances are compared.
- [ ] Two points :: Try $z=0$, $z=i$, $z=5i$: they all work.
- [x] The imaginary axis :: These are the points equidistant from $1$ and $-1$: the perpendicular bisector of the segment.
:::

::: do Place $q$ so that the product $w=pq$ lands at $-2$
You may also type the line for $q$ by hand. Think first: by what angle must $p$ be turned, and by how much stretched?
:::

::: input Check Bombelli's discovery: what is $(2+i)^3$?
wrong: You cannot just add the cubes, there are also the mixed terms $3\cdot4\cdot i$ and $3\cdot2\cdot i^2$.
wrong: Check the signs: $i^2=-1$, $i^3=-i$.
hint: $(a+b)^3=a^3+3a^2b+3ab^2+b^3$.

$8+12i-6-i=2+11i$. So $\sqrt[3]{2+11i}+\sqrt[3]{2-11i}=(2+i)+(2-i)=4$: the sum of two "impossible" numbers turned out to be an ordinary one.
:::

::: input The point $z$ lies on the circle $|z+3-4i|=2$. What is the smallest possible value of $|z|$?
wrong: That is the distance from zero to the center.
wrong: That is the largest value.
hint: The center of the circle is $-3+4i$, the radius is $2$. Draw it.

The distance from zero to the center is $5$, and the nearest point of the circle is $2$ closer.
:::
