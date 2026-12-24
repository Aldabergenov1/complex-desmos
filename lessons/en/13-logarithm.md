title: Logarithm, root and branch cuts
stage: Analyticity
short: Where branches come from and why we need cuts
book: 2.6–2.7
terms: branch point

The angle of the point $1$ is $0$. It is also $2\pi$, $-2\pi$, $4\pi$: the point is the same. While you compute moduli, this does no harm. But if a formula contains $\arg z$, you have to decide which angle to take, and the logarithm and the root are the first to run into this.

## The logarithm

Solve $e^w=z$ for $z\ne0$. Let $w=a+ib$. Then $e^a=|z|$, so $a=\ln|z|$, and $b$ is one of the angles of $z$:

$$\ln z=\ln|z|+i(\arg z+2\pi k),\qquad k\in\mathbb Z.$$

There are infinitely many values, and neighbors differ by $2\pi i$. It has to be so: the exponential does not notice a shift by $2\pi i$, so its inverse cannot tell what the shift was.

::: example Example: all logarithms of a number
**Given.** Find all values of $\ln(1+i)$.

**Step 1.** $|1+i|=\sqrt2$, so the real part is $\ln\sqrt2=\frac12\ln2$.

**Step 2.** The angle is $\frac\pi4$ plus any number of turns.

**Answer:** $\boxed{\tfrac12\ln2+i\left(\tfrac\pi4+2\pi k\right),\ k\in\mathbb Z}$. These points lie on one vertical line with step $2\pi$.
:::

## Why one value cannot be chosen forever

Try to pick one angle at every point so that it changes continuously. Stand at $z=1$ with angle $0$ and walk around zero counterclockwise. The angle grows, and when you return to $1$ it equals $2\pi$. Same point, different angle. So on a ring around zero there is no continuous logarithm.

Zero itself is to blame: if the contour does not go around it, the angle returns to its initial value. A point whose encircling changes the value is called a **branch point**.

::: def Principal branch and cut
By convention $\arg z\in(-\pi,\pi]$. The logarithm is then single-valued, but it jumps on the negative half-axis: the angle is $\pi$ above and $-\pi$ below. The line of the jump is called a **branch cut**. Off the cut $\ln z$ is analytic and $(\ln z)'=\frac1z$.
:::

::: try The image of a circle under the logarithm
Press Trace. On the circle $\ln z=i\varphi$, so the image creeps up to $\pi i$, jumps to $-\pi i$ and returns to zero. The jump happens when you cross the negative half-axis.

Move the circle to the right so that zero is outside: the image becomes a closed loop with no jumps.
:::

## The root

$\sqrt z=\sqrt r\,e^{i\varphi/2}$. After a full turn $\varphi$ grows by $2\pi$ and $\frac\varphi2$ by $\pi$, so the root changes sign. A second turn restores everything, so there are exactly two branches. For $\sqrt[n]z$ there are $n$.

Picture two sheets of the plane, both cut along the negative half-axis. The upper edge of the cut on the first sheet is glued to the lower edge on the second, and vice versa. On this two-storey surface the root is single-valued and continuous. It is the Riemann surface of the root. The logarithm has infinitely many storeys, like a spiral staircase.

## We choose the cut

Branch points cannot be moved, they belong to the function. The line between them can be drawn in different ways. So two ways of writing "the same" function may have different cuts.

::: try One formula, two cuts
Click the colored circles to the left of the lines to switch the portrait. For $f$ the cut runs along the imaginary axis and the segment $[-1,1]$. For $g$ only the segment $[-1,1]$ is left. To the left of the imaginary axis $g=-f$, to the right they agree.
:::

::: more Why the cut of $\sqrt{z^2-1}$ is there
The principal root jumps when the number under it is real and negative: $z^2-1<0$. So $z^2$ is real and less than $1$. That means either $z\in(-1,1)$ or $z=iy$, where $z^2=-y^2<1$ always.

In the product $\sqrt{z-1}\sqrt{z+1}$ both factors change sign to the left of $-1$, and the jumps cancel. Only the segment remains.
:::

If a contour crosses the cut of the chosen branch, the theorems of the next lessons do not apply. The calculator marks such a place with a red cross.

## Arbitrary powers

$$z^w=e^{w\ln z}.$$

For an integer $w$ the factor $e^{2\pi i kw}$ is $1$ and the power is single-valued. For a rational $w=\frac mn$ in lowest terms there are $n$ values, otherwise infinitely many.

::: example Example: the cube root of $-8$
**Given.** The principal value of $(-8)^{1/3}$.

**Step 1.** $\ln(-8)=\ln8+i\pi$.

**Step 2.** $e^{\frac13(\ln8+i\pi)}=2e^{i\pi/3}=2\left(\frac12+\frac{\sqrt3}{2}i\right)$.

**Answer:** $\boxed{1+\sqrt3\,i}$. The familiar $-2$ is also a cube root, but of another branch.
:::

## The series of the logarithm

The logarithm has no series at zero: there is a branch point there. Let us expand near one. The derivative of $\ln(1+z)$ is $\frac1{1+z}=1-z+z^2-\dots$, and we integrate term by term:

$$\ln(1+z)=z-\frac{z^2}2+\frac{z^3}3-\frac{z^4}4+\dots,\qquad|z|<1.$$

The radius is $1$, the distance to the branch point $-1$. Why is it an obstacle, although $\sqrt{1+z}$, for example, has no infinity there? The sum of a series is single-valued. If the disk of convergence covered the branch point, one could go around it inside the disk and return with another value. The series has no choice but to diverge.

::: try A series cannot go around a branch point
The cut of $f$ starts at $-1$ and goes to the left. Switch to $S$: inside the disk the portraits agree, outside the polynomial has no cut, and the resemblance ends.
:::

::: example Example: the Leibniz series
**Given.** Substitute $z=i$ into the series of the logarithm. On the boundary of the disk it converges everywhere except at $z=-1$.

**Step 1.** On the left $\ln(1+i)=\frac12\ln2+\frac{\pi i}4$.

**Step 2.** On the right $i+\frac12-\frac i3-\frac14+\frac i5+\dots$

**Answer:** the imaginary parts give $\boxed{\frac\pi4=1-\frac13+\frac15-\frac17+\dots}$, the real parts $\frac12\ln2=\frac12-\frac14+\frac16-\dots$
:::

## A trap

School formulas break for principal branches. Take $z_1=z_2=-1$: $\ln(z_1z_2)=\ln1=0$, while $\ln z_1+\ln z_2=2\pi i$. For the same reason $\sqrt{z_1}\sqrt{z_2}=i\cdot i=-1$, although $\sqrt{z_1z_2}=1$. The equalities hold up to a change of branch.

## Problems

::: input Find the principal value of $\ln(-2i)$.
wrong: That is a logarithm of another branch: the principal angle lies in $(-\pi,\pi]$.
wrong: The point $-2i$ is below the axis, so its angle is negative.
hint: The modulus is $2$, the angle is $-\frac\pi2$.

$\ln|-2i|+i\arg(-2i)=\ln2-\dfrac{\pi i}{2}$.
:::

::: input Solve $e^z=-e$. Enter the root with $0\le\operatorname{Im}z<2\pi$.
wrong: $e^{-1}$ is $\frac1e$, a positive number.
hint: $-e=e\cdot e^{i\pi}$.

$z=\ln|-e|+i(\pi+2\pi k)=1+i(\pi+2\pi k)$, and $k=0$ falls into the strip.
:::

::: input What is the principal value of $i^i$?
wrong: $i\cdot\frac{\pi i}{2}=-\frac\pi2$.
hint: $i^i=e^{i\ln i}$ and $\ln i=\frac{\pi i}{2}$.

$e^{i\cdot\pi i/2}=e^{-\pi/2}\approx0.2079$. A real number.
:::

::: input The principal root $\sqrt{-3-4i}$ equals…
wrong: The square is right, but the principal root has nonnegative real part.
wrong: $(1+2i)^2=-3+4i$.
hint: Look for $a+ib$ with $a^2-b^2=-3$, $2ab=-4$, $a>0$.

$a^2+b^2=|{-3}-4i|=5$ and $a^2-b^2=-3$, so $a^2=1$, $b^2=4$. The signs differ because $ab<0$.
:::

::: input Find the jump of $\sqrt z$ across the cut at $-4$: the value on the upper edge minus the value on the lower edge.
wrong: That is the value on the upper edge. On the lower edge it is $-2i$.
hint: The angle is $\pi$ above and $-\pi$ below, and the root halves it.

Above: $2e^{i\pi/2}=2i$. Below: $2e^{-i\pi/2}=-2i$. The difference is $4i$.
:::

::: quiz How many times must you go around zero for the continuously followed $\sqrt[3]{z}$ to return to its initial value?
- [ ] 1 :: In one turn the angle of the root changes by $2\pi/3$.
- [ ] 2 :: That gives $4\pi/3$, still not a full circle.
- [x] 3 :: $3\cdot2\pi/3=2\pi$.
:::

::: quiz A large circle goes around both $1$ and $-1$. What happens to $\sqrt{z^2-1}$ if you follow it continuously?
- [ ] It changes sign :: That would happen if you went around only one of the points.
- [x] It returns to its initial value :: Each factor $\sqrt{z\mp1}$ changes sign, but the product does not. That is why the cut can be hidden on the segment $[-1,1]$.
- [ ] It is multiplied by $i$ :: Each branch point multiplies by $-1$.
:::

::: do Take the contour off the cut
Right now the contour crosses the cut and the integral is not zero. Move or shrink the circle so that $I$ becomes zero and the red cross disappears.
:::

::: input Find the sum $\displaystyle\sum_{n=1}^\infty\frac1{n\,2^n}$.
wrong: That is $\ln(1+\frac12)$, its signs alternate.
wrong: All the terms are positive.
hint: Substitute $z=-\frac12$ into the series of $\ln(1+z)$.

$\ln\frac12=-\frac12-\frac1{2\cdot4}-\frac1{3\cdot8}-\dots$, so the sum equals $\ln2$.
:::

::: input What is the radius of convergence of the series of $\sqrt{1+z^2}$ centered at $1$?
wrong: That is the radius for the center at zero.
hint: The branch points are $\pm i$. Find the distance from $1$.

$|1-i|=\sqrt2$. The function has no poles, the series is stopped by the branch points.
:::
