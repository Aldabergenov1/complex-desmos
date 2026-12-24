title: Geometry with complex numbers
stage: The plane and functions
short: Rotations, areas and a theorem about squares
book: 1.3.3, 1.3.6, 1.4

Build squares on the sides of any quadrilateral and join the centers of the opposite ones. The two segments turn out equal and perpendicular. Ordinary geometry takes a while to prove it, while complex numbers need four lines: addition shifts the plane, multiplication rotates and stretches it, and the rest is algebra.

## Every similarity is $mz+b$

A shift by $b$ is $z\to z+b$. A rotation about zero with stretching is $z\to mz$. How do you rotate about another point $c$? Shift $c$ to zero, rotate, shift back:

$$z\to m(z-c)+c=mz+c(1-m).$$

It has the form $mz+b$ again. The converse is true as well.

::: def Fixed point of a rotation with stretching
If $m\ne1$, then $f(z)=mz+b$ is a rotation by $\arg m$ with stretching by $|m|$ about the fixed point
$$c=\frac{b}{1-m}.$$
If $m=1$, it is a shift.
:::

Proof: $c$ comes from $c=mc+b$, and $f(z)-c=m(z-c)$.

This is not obvious from the picture: you rotated about zero, then shifted, and the result is a single rotation about a third point. This happens for every $m\ne1$.

::: try Find the center
The point $p$ is sent to $mz+b$ again and again. The steps wind around $c$. Move $p$: the center does not move. Put $m$ at $1$, and the center flies off to infinity, leaving a pure shift.
:::

## Two rotations in a row

::: guess Rotations about different points
Rotate the plane by $90^\circ$ about the point $0$, then by $90^\circ$ about the point $1$. What is the net result?
---
The first rotation is $z\to iz$. The second is $w\to i(w-1)+1$. Together: $i(iz-1)+1=-z+1-i$. This is a rotation by $180^\circ$ about the point $\frac{1-i}2$. The angles added up, and a new center appeared.
:::

In a composition the factors multiply, so the angles always add. If the total is a multiple of $360^\circ$, the factor is $1$ and only a shift remains.

A rotation can also be built from reflections. The reflection in the line through zero at angle $\alpha$ is $z\to e^{2i\alpha}\bar z$. Two reflections in a row give $z\to e^{2i(\beta-\alpha)}z$: a rotation by **twice** the angle between the lines.

::: try Two mirrors
$q$ is the reflection of $p$ in the first line, $w$ is the reflection of $q$ in the second. Move both lines keeping the angle between them: $q$ runs around, while $w$ stays put.
:::

## The dot product and area

Compare the arrows $a$ and $b$. The number $\bar ab$ has length $|a||b|$ and an angle equal to the angle $\theta$ from $a$ to $b$:

$$\bar ab=|a||b|\cos\theta+i\,|a||b|\sin\theta.$$

::: def Two products in one
$\operatorname{Re}(\bar ab)$ is the dot product. $\operatorname{Im}(\bar ab)$ is the area of the parallelogram on the arrows $a$ and $b$, with a plus sign if the turn from $a$ to $b$ is counterclockwise.
:::

So arrows are perpendicular when $\bar ab$ is purely imaginary, and parallel when it is real.

The area of a polygon with vertices $a_1,\dots,a_n$ taken counterclockwise is

$$S=\frac12\operatorname{Im}\left(\bar a_1a_2+\bar a_2a_3+\dots+\bar a_na_1\right).$$

Each term is a triangle with a vertex at zero. If zero is outside the polygon, the extra triangles enter with a minus sign and subtract themselves.

::: try Signed area
The last line is the area of the triangle. Drag $c$ to the other side of the segment $ab$: the area passes through zero and becomes negative, because the direction of the trip changed.
:::

## Squares on the sides of a quadrilateral

On the sides of any quadrilateral build squares outward and join the centers of opposite ones. The two segments are always equal and perpendicular.

::: example Proof in four lines
**Given.** The sides of the quadrilateral are $2a,2b,2c,2d$. It is closed, so $a+b+c+d=0$.

**Step 1.** To reach the center of a square, go half a side forward and then the same distance sideways, which is multiplication by $1\mp i$ (take the sign $k=\pm i$). The centers are $p=(1+k)a$, $q=2a+(1+k)b$, $r=2a+2b+(1+k)c$, $s=2a+2b+2c+(1+k)d$.

**Step 2.** $A=s-q=(b+2c+d)+k(d-b)$, $\ B=r-p=(a+2b+c)+k(c-a)$.

**Step 3.** Compute $A+kB$, remembering that $k^2=-1$: $\ (b+2c+d)-(c-a)+k\,(d-b+a+2b+c)=(a+b+c+d)(1+k)=0$.

**Answer:** $A=-kB$. One segment is the other turned by $90^\circ$. $\blacksquare$
:::

::: try Squares on the sides
$P,Q,R,S$ are the centers of the squares. Drag the vertices any way you like, even make the quadrilateral cross itself. The last line, the ratio of the segments, always equals $i$.
:::

## Lines and circles as conditions

- $|z-a|=|z-b|$: points equidistant from $a$ and $b$, the perpendicular bisector.
- $|z-a|=k|z-b|$ with $k\ne1$: a circle (a circle of Apollonius), it will be useful in lesson {{mobius-types}}.
- $\arg\dfrac{z-a}{z-b}=\text{const}$: points from which the segment $ab$ is seen at a constant angle. This is an arc of a circle through $a$ and $b$.

::: try Arcs of one color
The color shows $\arg\frac{z-a}{z-b}$, the angle at which the segment is seen. Lines of one color are arcs through $a$ and $b$: the inscribed angle theorem. On the segment itself the angle is $180^\circ$, light blue. Turn on the modulus bands: their edges are circles of Apollonius.
:::

## Problems

::: input Find the fixed point of the transformation $z\to2iz+5$.
wrong: Check the division: $\frac5{1-2i}=\frac{5(1+2i)}5$.
wrong: You need to solve $c=2ic+5$, not $2ic=5$.
hint: $c=\dfrac{b}{1-m}$.

$c=\dfrac5{1-2i}=1+2i$. Check: $2i(1+2i)+5=2i-4+5=1+2i$.
:::

::: input Write down the rotation by $90^\circ$ counterclockwise about the point $1+i$.
wrong: That is the rotation about zero.
wrong: Subtract the center first: $i(z-1-i)+1+i$.
hint: $m(z-c)+c$ with $m=i$, $c=1+i$.

$iz-i+1+1+i=iz+2$.
:::

::: input Find the area of the triangle with vertices $0$, $3+i$, $1+2i$.
wrong: That is the area of the parallelogram.
hint: $\dfrac12\operatorname{Im}(\bar ab)$.

$(3-i)(1+2i)=5+5i$, half of the imaginary part is $\frac52$.
:::

::: input First reflect the plane in the real axis, then in the line at $45^\circ$. Which function of $z$ gives the result?
wrong: The rotation goes from the first mirror to the second, counterclockwise.
wrong: The angle of rotation is twice the angle between the lines.
hint: The first reflection is $\bar z$, the second is $e^{2i\alpha}\bar w$ with $\alpha=45^\circ$.

$e^{i\pi/2}\,\overline{\bar z}=iz$.
:::

::: quiz The arrows $a$ and $b$ are nonzero and $\bar ab=-7i$. What does it mean?
- [ ] The arrows are opposite :: Then $\bar ab$ would be real and negative.
- [x] They are perpendicular, and $b$ is turned clockwise from $a$ :: The real part is zero and the imaginary part is negative: the angle is $-90^\circ$.
- [ ] They are perpendicular, and $b$ is turned counterclockwise :: Then the imaginary part would be positive.
:::

::: quiz The plane was rotated by $120^\circ$ about $a$, then by $120^\circ$ about $b$, then by $120^\circ$ about $c$. What is the result?
- [ ] A rotation about the center of the triangle $abc$ :: The angles add to $360^\circ$, the factor is $1$, no rotation is left.
- [x] A shift, and in a special case every point returns to its place :: $m=e^{2\pi i}=1$. If $a,b,c$ form a suitable equilateral triangle, the shift is zero.
- [ ] A reflection :: Rotations preserve orientation, so their composition is never a reflection.
:::

::: do Build an equilateral triangle
Leave the points $a$ and $b$ alone. Place $c$ above the segment so that the triangle becomes equilateral. It is hard to hit the exact spot with the mouse, so type a formula: the arrow $ac$ is the arrow $ab$ turned by $60^\circ$.
:::
