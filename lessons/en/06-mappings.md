title: Mappings
stage: The plane and functions
short: Where a function sends lines and regions
book: 1.4.4, 2.2, 2.4, 3.2, 7.3

A portrait shows the value of a function at every point, but not what happens to a whole line. For that we use two planes. On the first one, the $z$ plane, draw a line $\gamma$. On the second one, the plane $w=f(z)$, see where it went. The new line $f(\gamma)$ is called the image.

## Linear functions

Start with $f(z)=az+b$. Multiplying by $a$ rotates by $\arg a$ and stretches by $|a|$, adding $b$ shifts. Every figure goes to a similar one: a circle to a circle, a square to a square.

If $a\ne1$, such a function has a center about which it rotates and stretches the plane, see lesson {{geometry}}.

Two points are enough to recover such a function. If you know $f(0)$ and $f(1)$, then $b=f(0)$ and $a=f(1)-f(0)$.

::: example Example: find the linear map
**Given.** $f(0)=i$, $f(1)=2+i$. Where does the unit circle go?

**Step 1.** $b=i$, $a=(2+i)-i=2$. So $f(z)=2z+i$.

**Step 2.** There is no rotation, the stretch factor is two, the shift is $i$.

**Answer:** $\boxed{|w-i|=2}$, the circle with center $i$ and radius $2$.
:::

## Squaring doubles angles

If $z=re^{i\varphi}$, then $z^2=r^2e^{2i\varphi}$. A ray at angle $\varphi$ goes to the ray at angle $2\varphi$, so the first quadrant opens into the upper half-plane, and the upper half-plane with its boundary covers the whole plane. The points $z$ and $-z$ are glued together because they have the same square.

::: try The image of a circle under $z^2$
The $w$ plane with $f(\gamma)$ is at the bottom right. Press Trace: the orange point moves along the contour and along the image at the same time. The color of the line on the right matches the color of the portrait at the same point on the left.

Drag the circle by its center until zero is outside. The image stops winding around zero.
:::

::: try A whole region
Now the whole rectangle is covered with squares. Press Deform and watch the mesh bend smoothly. White and black lines cross at right angles everywhere except zero: the angle there has become straight. Drag the vertex from zero to the left across the imaginary axis, and the image starts to cover itself. The mesh can be turned on for any function in the list under the picture, and without a closed contour it covers the whole visible plane.
:::

## Turns count zeros and poles

::: def The argument principle
Let $\gamma$ be traversed once counterclockwise, with no zeros or poles of $f$ on it, and let $f$ be analytic inside except for poles. Then $f(\gamma)$ goes around zero $N-P$ times, where $N$ and $P$ are the numbers of zeros and poles inside, counted with order.
:::

This is the color arithmetic from the previous lesson. One turn of $f(\gamma)$ around zero is one full color cycle along $\gamma$.

This way you can learn how many roots of $f(z)=0$ lie in a region without finding any of them. Walking along the boundary is enough.

::: try Count the turns
Stretch the circle by the point on it and watch the number of turns. Nothing inside: 0. Only the pole $0.6i$ inside: $-1$. All three points inside: $2-1=1$.
:::

## The exponential rolls up a strip

$$e^{x+iy}=e^x(\cos y+i\sin y).$$

The modulus depends only on $x$, the angle only on $y$. Everything follows from that:

- a vertical line $x=a$ winds onto the circle of radius $e^a$;
- a horizontal line $y=b$ becomes the ray at angle $b$;
- a shift by $2\pi i$ changes nothing: $e^{z+2\pi i}=e^z$;
- zero is never reached: $|e^z|=e^x>0$.

Slanted lines and the cosine are discussed in lesson {{exp-cos}}.

::: try A vertical line becomes a circle
Move $a$: the radius of the circle $f(\gamma)$ is $e^a$. The horizontal segment $\sigma$ became part of the ray at angle 1 radian.
:::

## The reciprocal

For $f(z)=\frac1z$ the modulus is inverted and the angle changes sign. The inside of the unit disk swaps with the outside, and zero goes to infinity.

::: def Circles under $1/z$
The map $\frac1z$ sends lines and circles to lines and circles. The image is a line exactly when the original passes through zero.
:::

::: more Proof
Any line or circle can be written as $A(x^2+y^2)+Bx+Cy+D=0$ with real coefficients. Let $w=\frac1z=u+iv$. Then $x=\frac{u}{u^2+v^2}$, $y=-\frac{v}{u^2+v^2}$, $x^2+y^2=\frac1{u^2+v^2}$. Substitute and multiply by $u^2+v^2$:

$$A+Bu-Cv+D(u^2+v^2)=0.$$

The equation has the same form. The coefficient of the squares is now $D$, and $D=0$ means that the original line passed through zero.
:::

::: example Example: the image of a line
**Given.** Where does $\frac1z$ send the line $\operatorname{Re}z=1$?

**Step 1.** The line does not pass through zero, so the image is a circle.

**Step 2.** The point $1$ goes to $1$. Far away points of the line go almost to $0$. The line is symmetric about the real axis, and so is the image.

**Step 3.** So the segment from $0$ to $1$ is a diameter.

**Answer:** $\boxed{\left|w-\tfrac12\right|=\tfrac12}$
:::

::: try A line becomes a circle
Move $a$ toward zero: the circle grows. At $a=0$ the line passes through the pole, and the image itself becomes a line.
:::

## A wing from a circle

::: try The Joukowsky function
The circle passes through the point $1$, and there the image gets a sharp trailing edge. Move $c$ to change the thickness and the camber of the airfoil. In the early 20th century lift was computed this way: the flow around a disk is known exactly, and $f$ carries it over to the airfoil.
:::

## Problems

::: input Find the linear function with $f(0)=1$ and $f(1)=1+2i$.
wrong: The factor is the difference $f(1)-f(0)$.
hint: $b=f(0)$, $a=f(1)-f(0)$.

$b=1$, $a=(1+2i)-1=2i$. It rotates by $90^\circ$, doubles the size and shifts by $1$.
:::

::: input Where does $e^z$ send the point $\ln 3+\dfrac{\pi i}{2}$?
wrong: $e^{a+ib}$ is the product $e^a\cdot e^{ib}$, so the factors must not be added.
hint: The modulus is $e^{\ln3}$, the angle is $\frac\pi2$.

$e^{\ln3}\left(\cos\frac\pi2+i\sin\frac\pi2\right)=3i$.
:::

::: input Under $\dfrac1z$ the line $\operatorname{Re}z=2$ becomes a circle. What is its radius?
wrong: That is the diameter: the point $2$ goes to $\frac12$ and infinity goes to $0$.
hint: Find the images of the point $2$ and of the point at infinity. They are the ends of a diameter.

The diameter runs from $0$ to $\frac12$, so the radius is $\frac14$.
:::

::: quiz Where does $e^z$ send the line $\operatorname{Im}z=\pi/2$?
- [ ] To the unit circle :: That is the image of the vertical line $\operatorname{Re}z=0$.
- [x] To the ray going up the imaginary axis :: The angle is fixed at $\pi/2$ and the modulus $e^x$ runs through all positive numbers.
- [ ] To the whole imaginary axis :: The modulus $e^x$ is positive, so the lower half and zero itself are missing.
:::

::: input Inside $\gamma$ a function has three simple zeros and one pole of order 2. How many times does $f(\gamma)$ go around zero?
wrong: A pole of order 2 counts twice.
wrong: Poles are subtracted.
hint: $N-P$ with orders.

$N-P=3-2=1$.
:::

::: do Make the image go around zero backwards
The line $N$ counts the turns of the image. Move the circle and change its radius until you get $-1$. Find the zeros and the pole of $f$ first.
:::
