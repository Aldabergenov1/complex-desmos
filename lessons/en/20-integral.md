title: The contour integral
stage: The integral
short: A sum of small steps f(z)·dz
book: 8.2–8.6, 8.9
terms: contour integral

Walk along a line $\gamma$ in small steps $\Delta z$. Multiply every step by $f$, which rotates and stretches it, and put the resulting arrows one after another. The point where the path ends is the answer.

## Definition

Split $\gamma$ by points $z_0,z_1,\dots,z_n$ and take a point $\zeta_k$ on every piece:

$$\int_\gamma f(z)\,dz=\lim\sum_k f(\zeta_k)\,(z_k-z_{k-1}).$$

The limit is taken as the longest step goes to zero. If the line is given as $z(t)$, $t\in[\alpha,\beta]$, then $dz=z'(t)\,dt$ and everything reduces to an ordinary integral:

$$\int_\gamma f(z)\,dz=\int_\alpha^\beta f(z(t))\,z'(t)\,dt.$$

Useful facts:

- the speed does not matter, only the line and the direction do;
- reversing the direction changes the sign;
- the integral over a composite line is the sum over its parts;
- the sign $\oint$ means a closed contour, counterclockwise by default.

## Computing by hand

Two parametrizations cover most cases.

| Line | $z(t)$ | $dz$ |
|---|---|---|
| Segment from $a$ to $b$ | $a+(b-a)t$, $t\in[0,1]$ | $(b-a)\,dt$ |
| Circle $\lvert z-a\rvert=r$ | $a+re^{it}$, $t\in[0,2\pi]$ | $ire^{it}\,dt$ |

::: example Example: two paths, two answers
**Given.** $\int\bar z\,dz$ from $0$ to $1+i$: straight, and through the point $1$.

**Step 1.** Straight: $z=(1+i)t$, $\bar z=(1-i)t$, $dz=(1+i)dt$. The integral is $\int_0^1(1-i)(1+i)t\,dt=\int_0^12t\,dt=1$.

**Step 2.** From $0$ to $1$: $z=t$, which gives $\int_0^1t\,dt=\frac12$.

**Step 3.** From $1$ to $1+i$: $z=1+it$, $\bar z=1-it$, $dz=i\,dt$. This gives $\int_0^1(1-it)i\,dt=i+\frac12$.

**Answer:** $\boxed{1}$ and $\boxed{1+i}$. For $\bar z$ the path matters.
:::

## Antiderivatives

If $f=F'$ in a region containing $\gamma$, then by the chain rule $f(z(t))z'(t)=\frac{d}{dt}F(z(t))$, and

$$\int_\gamma f(z)\,dz=F(b)-F(a).$$

Only the end points matter. Over a closed contour such an integral is zero. Lesson {{antiderivative}} shows how to see this in a picture without calculation.

## The most important example

Compute $\oint\frac{dz}{z}$ over the unit circle. Take $z=e^{it}$, $dz=ie^{it}dt$:

$$\oint\frac{dz}{z}=\int_0^{2\pi}\frac{ie^{it}}{e^{it}}\,dt=\int_0^{2\pi}i\,dt=2\pi i.$$

Geometrically, a step along the circle has angle $t+90^\circ$, and dividing by $z$ takes away $t$. Exactly $90^\circ$ remains, so all the arrows point up.

But $\frac1z$ seems to have the antiderivative $\ln z$, so should the answer not be zero? That antiderivative exists only on the plane with a cut. Over a full turn the logarithm gains $2\pi i$, which is exactly the answer.

::: guess A circle twice as large
Take the circle of radius $2$ instead of $1$ for $\oint\frac{dz}z$. The path is twice as long. What happens to the integral?
---
Nothing. Every step $dz$ is twice as long, but $\frac1z$ is twice as short. The product is the same, and the angle does not depend on the radius at all.
:::

::: try Build the integral from eight arrows
The sum of 8 steps at the bottom right gives about $6.12i$. Choose 64 steps or $\infty$ to get $2\pi i\approx6.283i$. Press Trace to see the order of assembly.

Then move the circle, keeping zero inside. The path becomes curved but its end stays put.
:::

## How many steps are needed

The calculator takes $\zeta_k$ at the middle of every step. If the points are chosen at random, the error of the sum decays like $\frac1n$. With midpoints it decays like $\frac1{n^2}$.

Let us check it on $\oint\frac{dz}z$. A chord of a circle divided into $n$ parts has length $2\sin\frac\pi n$, and the sum equals $i\cdot2n\sin\frac\pi n$.

| $n$ | Sum | Error |
|---|---|---|
| $8$ | $6.123\,i$ | $0.160$ |
| $16$ | $6.243\,i$ | $0.040$ |
| $32$ | $6.273\,i$ | $0.010$ |

Twice as many steps, and the error is four times smaller. The reason is that for a linear function the midpoint gives the exact answer: what is missing on one half of the step equals the excess on the other. Only the contribution of curvature is left.

## Powers

For an integer $n$ and a circle of radius $r$ around zero the same substitution gives

$$\oint_{|z|=r}z^n\,dz=ir^{n+1}\int_0^{2\pi}e^{i(n+1)t}\,dt=\begin{cases}2\pi i,&n=-1,\\0,&n\ne-1.\end{cases}$$

For $n\ne-1$ there is a genuine single-valued antiderivative $\frac{z^{n+1}}{n+1}$, hence zero. Of all the powers only $z^{-1}$ survives. Residues are built on this, see lesson {{residues}}.

::: try Check the powers
In the line for $n$ type $3$, $-2$, $-3$ and $-1$ in turn. The loop closes every time except the last. For a fractional $n$ a branch cut appears, and the calculator warns you.
:::

## Area and the function $\bar z$

For a closed contour Green's formula gives $\oint\bar z\,dz=2i\cdot S$, where $S$ is the enclosed area.

::: more Derivation
$\bar z\,dz=(x-iy)(dx+i\,dy)=(x\,dx+y\,dy)+i(x\,dy-y\,dx)$. The first bracket is $d\,\frac{x^2+y^2}2$, which gives zero over a closed contour. By Green's formula the second one equals $\iint(1+1)\,dS=2S$.
:::

::: try Measure an area with an integral
$S$ is the area of the disk. Stretch the circle and check $\pi r^2$. Then draw something with the Freehand tool and divide the new integral by $2i$.
:::

If the contour crosses itself, each region is counted as many times as the contour goes around it, and clockwise turns count with a minus: $\oint\bar z\,dz=2i\sum\nu_kS_k$. The numbers $\nu_k$ are the turns from lesson {{winding}}.

::: try A figure eight without area
One loop is traversed counterclockwise, the other clockwise, and the areas cancelled. Change the height $k$: the integral stays zero.
:::

## An estimate

::: def The ML estimate
If $|f|\le M$ on a line of length $L$, then $\left|\displaystyle\int_\gamma f\,dz\right|\le ML$.
:::

The path of arrows cannot go farther than the sum of their lengths, and each length is at most $M|\Delta z|$. In lesson {{real-integrals}} this estimate shows that the extra piece of a contour tends to zero.

## Problems

::: input Compute $\displaystyle\int_0^{1+i}z\,dz$ along any path.
wrong: Do not forget the factor $\frac12$ in the antiderivative.
hint: The antiderivative is $\frac{z^2}2$.

$\frac{(1+i)^2}{2}=\frac{2i}{2}=i$.
:::

::: input What is $\displaystyle\oint_{|z|=1}\left(\frac2z-3z+\frac4{z^3}\right)dz$?
wrong: $\frac4{z^3}$ gives zero: only the power $-1$ survives.
wrong: The coefficient of $\frac1z$ is $2$.
hint: Integrate term by term.

Only $\frac2z$ counts: $2\cdot2\pi i=4\pi i$.
:::

::: input Compute $\displaystyle\oint_{|z|=2}\bar z\,dz$.
wrong: The radius is $2$, the area is $4\pi$, and it must be multiplied by $2i$.
wrong: $\bar z$ has no derivative, so nobody promised zero.
hint: $2i\cdot S$.

$S=\pi\cdot2^2=4\pi$, the answer is $2i\cdot4\pi=8\pi i$. Check by parametrization: $\bar z=2e^{-it}$, $dz=2ie^{it}dt$, and the integrand is $4i$.
:::

::: input Compute $\displaystyle\int|z|\,dz$ along the upper half of the unit circle from $1$ to $-1$.
wrong: That is $\int|z|\,|dz|$, the length of the arc. Here we add the steps $dz$ themselves, and they point in different directions.
wrong: That would be the answer for $\frac{dz}{z}$.
hint: On the circle $|z|=1$, so $\int dz$ remains.

On the arc $|z|=1$, so the integral is $\int dz=(-1)-1=-2$.
:::

::: input Bound $\left|\displaystyle\oint_{|z|=3}\frac{dz}{z^2+1}\right|$ from above with the ML estimate. Use the smallest possible $M$.
wrong: You also need $M$, the largest value of $\frac1{|z^2+1|}$ on the circle.
wrong: The fraction is largest where the denominator is smallest: $|z^2+1|\ge9-1$.
hint: $|z^2+1|\ge|z|^2-1$.

$L=6\pi$, $M=\frac18$, so $ML=\frac{3\pi}4$. The integral itself is zero, the estimate is just rough.
:::

::: quiz The circle $|z|=1$ is traversed clockwise twice. What is $\oint dz/z$?
- [ ] $4\pi i$ :: The clockwise direction changes the sign.
- [ ] $-2\pi i$ :: There are two turns.
- [x] $-4\pi i$ :: Each clockwise turn gives $-2\pi i$. In the calculator it is `circle(0, 1, -2)`.
:::

::: do Get $4\pi i$ from the function $\frac1z$
Change the contour $\gamma$. The third argument of `circle` is the number of turns.
:::

::: input A midpoint sum of $10$ steps gave the error $0.8$. What error should you expect with $40$ steps?
wrong: That would be the case if the error decayed like $\frac1n$.
wrong: There are four times as many steps, not twice.
hint: The error decays like $\dfrac1{n^2}$.

Four times as many steps, the error is $16$ times smaller: $\frac{0.8}{16}=0.05$.
:::

::: input A contour goes around a region of area $5$ once counterclockwise and around a region of area $2$ twice clockwise. What is $\displaystyle\oint\bar z\,dz$?
wrong: The second region is traversed twice.
wrong: A clockwise turn counts with a minus.
hint: $2i\sum\nu_kS_k$.

$2i(1\cdot5-2\cdot2)=2i$.
:::
