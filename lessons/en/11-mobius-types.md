title: Four types of Möbius transformations
stage: The plane and functions
short: Rotation, stretching, spiral, shift
book: 3.5–3.9
terms: fixed point; parabolic transformation

You cannot tell from the formula $\frac{az+b}{cz+d}$ whether it rotates the plane, stretches it or twists it into a spiral. But one number is enough to find out, and there are only four types of motion.

## Fixed points

The equation $M(z)=z$ is $cz^2+(d-a)z-b=0$. So every Möbius transformation except the identity has one or two fixed points on the sphere.

::: def Three points determine a transformation
If a Möbius transformation leaves three points in place, it is the identity. So the images of three points determine it completely.
:::

## Move the fixed points to the poles

Suppose there are two fixed points, $p$ and $q$. Take the map

$$F(z)=\frac{z-p}{z-q},$$

which sends $p$ to $0$ and $q$ to $\infty$. Look at $M$ "through the eyes of $F$": $\ N=F\circ M\circ F^{-1}$. It is a Möbius transformation too, and its fixed points are $0$ and $\infty$. But such a transformation can only be a multiplication: $N(w)=mw$.

::: def The multiplier of a Möbius transformation
$$\frac{M(z)-p}{M(z)-q}=m\,\frac{z-p}{z-q}.$$
The number $m$ is called the multiplier at $p$. Near $p$ the transformation $M$ acts as multiplication by $m$, that is $m=M'(p)$. At $q$ the multiplier is $\frac1m$.
:::

So any $M$ with two fixed points is multiplication by $m$ seen through the curved glass $F$. Everything is decided by the number $m$.

| Type | Multiplier | What it does on the sphere |
|---|---|---|
| Elliptic | $\lvert m\rvert=1$ | a rotation about two points |
| Hyperbolic | $m>0$, $m\ne1$ | a stream from one point to the other |
| Loxodromic | all other $m$ | a spiral from one point to the other |
| Parabolic | only one fixed point | a shift with both ends at one point |

::: try All types with one handle
The fixed points here are $\pm1$. The points $a,b,c,d$ are the successive images of $p$, and the curve $\gamma$ shows the path.

- Put $m$ on the unit circle, for example `m = 0.8+0.6i`: the point goes around a circle.
- Set `m = 0.6+0i`: it travels along an arc toward $1$.
- Return to a general $m$: a spiral. Look at it on the sphere and rotate the sphere.
:::

## Reading the type from the coefficients

Multiply $a,b,c,d$ by one number so that $ad-bc=1$. This does not change the transformation.

::: def The trace criterion
When $ad-bc=1$, we have $\sqrt m+\dfrac1{\sqrt m}=a+d$. Therefore:

- $a+d$ is real and $|a+d|<2$: elliptic;
- $a+d=\pm2$: parabolic;
- $a+d$ is real and $|a+d|>2$: hyperbolic;
- $a+d$ is not real: loxodromic.
:::

::: more Where the trace comes from
The matrix of $N$ with determinant $1$ is $\begin{pmatrix}\sqrt m&0\\0&1/\sqrt m\end{pmatrix}$, and its trace is $\sqrt m+\frac1{\sqrt m}$. The matrices $M$ and $N=FMF^{-1}$ are similar, and similar matrices have equal traces.
:::

::: example Example: determine the type
**Given.** $M(z)=\dfrac{2z+1}{z+2}$.

**Step 1.** Fixed points: $z(z+2)=2z+1$, that is $z^2=1$, $z=\pm1$.

**Step 2.** $M'(z)=\dfrac{ad-bc}{(cz+d)^2}=\dfrac3{(z+2)^2}$. At $1$ it is $\frac13$, at $-1$ it is $3$.

**Step 3.** The multiplier is real and positive, so the type is hyperbolic. Check with the trace: $\frac{2+2}{\sqrt3}\approx2.31>2$.

**Answer:** $\boxed{\text{hyperbolic}}$. The point $1$ attracts and the point $-1$ repels: apply $M$ many times, and almost everything gathers at $1$.
:::

## One fixed point

If $p$ is the only one, send it to infinity: $w=\frac1{z-p}$. A transformation that fixes only $\infty$ is a shift $w\to w+T$.

::: example Example: a parabolic transformation
**Given.** $M(z)=\dfrac z{z+1}$. Find the result of $n$ applications.

**Step 1.** There is one fixed point, $0$.

**Step 2.** $\dfrac1{M(z)}=\dfrac{z+1}z=\dfrac1z+1$. In the language of $\frac1z$ it is a shift by one.

**Step 3.** After $n$ steps it is $\dfrac1z+n$.

**Answer:** $\boxed{M^n(z)=\dfrac z{nz+1}}$. All points approach zero, but slowly, like $\frac1n$.
:::

::: try A shift rolled into a point
The point travels along a circle that touches the real axis at zero. On the sphere you can see that it is a shift, only infinity has been moved to zero. Put $p$ on the real axis.
:::

## Motions of the disk

Which Möbius transformations send the unit disk to itself? A point $a$ inside the disk must go to $0$. Then the point symmetric to it, $\frac1{\bar a}$, goes to the point symmetric to zero, that is to $\infty$. The zero and the pole are known, and only a rotation is left.

::: def Automorphisms of the disk
$$M(z)=e^{i\varphi}\,\frac{z-a}{1-\bar az},\qquad|a|<1.$$
:::

There are three parameters: two coordinates of $a$ and an angle. Motions of the ordinary plane have as many: a shift takes two numbers, a rotation one. The reason is that the disk is a model of the hyperbolic plane, and these are its motions. Its "lines" are arcs perpendicular to the boundary.

::: try Move the disk inside itself
The boundary stays in place, the point $a$ goes to the center. Circles remain circles, and diameters turn into arcs perpendicular to the boundary. Bring $a$ to the very edge: almost the whole disk shrinks toward the opposite point.
:::

## Problems

::: input To which point do the iterates of $M(z)=\dfrac{2z+1}{z+2}$ converge if you start at $z=0$?
wrong: That point is fixed, but it repels: its multiplier is $3$.
hint: Compute a few steps: $0,\ \frac12,\ \frac45,\dots$

$0\to\frac12\to\frac45\to\frac{13}{14}\to\dots\to1$.
:::

::: input What is the multiplier of $M(z)=\dfrac{z-1}{z+1}$ at the fixed point $i$?
wrong: That is the multiplier at the other fixed point, $-i$.
wrong: That is the determinant. You need the derivative $\frac2{(z+1)^2}$.
hint: $m=M'(i)$, $\ M'(z)=\dfrac{2}{(z+1)^2}$.

$(1+i)^2=2i$, $\dfrac2{2i}=-i$. The modulus is $1$: the transformation is elliptic, a rotation by $-90^\circ$. So after four applications everything returns to its place.
:::

::: input The transformation $M(z)=\dfrac z{z+1}$ was applied $10$ times to the number $1$. What is the result?
wrong: After $n$ steps it is $\frac1z+n$, and for $z=1$ you start from one.
wrong: The points only tend to zero.
hint: At every step $\dfrac1z$ grows by $1$.

$\dfrac1{1+10}=\dfrac1{11}$.
:::

::: input Write a transformation of the unit disk onto itself that sends $\dfrac12$ to $0$ and preserves the real axis together with its direction.
wrong: A shift does not send the disk to itself.
wrong: This reverses the axis: $1$ goes to $-1$.
hint: $\dfrac{z-a}{1-\bar az}$ with $a=\dfrac12$.

$\dfrac{z-\frac12}{1-\frac z2}=\dfrac{2z-1}{2-z}$. Check: $1\to1$, $-1\to-1$.
:::

::: quiz The determinant of $M(z)=\dfrac{3z+1}{2z+1}$ is $1$. What is its type?
- [ ] Elliptic :: The trace $4$ is greater than two.
- [x] Hyperbolic :: $a+d=4$, real and greater than $2$.
- [ ] Parabolic :: For that the trace must equal $\pm2$.
:::

::: quiz Why are transformations of the disk onto itself never loxodromic?
- [x] The boundary of the disk goes to itself, while a spiral motion has no invariant circle at all :: Seen "through the eyes of $F$", a circle is stretched and turned at the same time and cannot land on itself.
- [ ] They always have one fixed point :: A rotation about the center has two: $0$ and $\infty$.
- [ ] Their multiplier is always $1$ :: For example, for a rotation by $90^\circ$ it is $i$.
:::

::: do Make the period equal to six
Choose $m$ so that every point first returns to its place after six applications. Type $m$ as a formula, you do not need the mouse here.
:::
