title: Inversion
stage: The plane and functions
short: Reflection in a round mirror
book: 3.2, 3.3
terms: symmetric points

Everyone knows reflection in a line. What if the mirror is round? Almost everything survives: circles stay circles or become lines, and the size of angles does not change. At the end of the lesson inversion solves two old problems of geometry, one about a chain of circles and one about an inscribed quadrilateral.

## Definition

::: def Inversion in a circle
Let the circle $K$ have center $q$ and radius $R$. The point $z$ goes to the point $z^*$ on the same ray from $q$, with
$$|z-q|\cdot|z^*-q|=R^2,\qquad z^*=q+\frac{R^2}{\overline{z-q}}.$$
For the unit circle $z^*=\dfrac1{\bar z}$.
:::

How it resembles a reflection:

- the points of the circle stay put;
- the inside and the outside swap;
- a second inversion brings everything back;
- close to the circle the picture hardly differs from an ordinary mirror.

::: guess A line in a round mirror
A line does not pass through the center of inversion. Its far ends go to infinity, and infinity goes to the center. What figure will the line become?
---
A circle through the center. The far points of the line gather near the center from two sides.
:::

::: try A triangle in the mirror
The sides of the triangle became arcs of circles, and all these circles pass through $q$. Compare the angles of the triangle with the angles of the image. Move a vertex through the mirror $K$.
:::

## Why circles stay circles

Take two points $a$, $b$ and their images. From $|qa||qa^*|=|qb||qb^*|$ we get $\frac{|qa|}{|qb|}=\frac{|qb^*|}{|qa^*|}$, and the angle at $q$ is shared.

::: def Similar triangles under inversion
The triangles $aqb$ and $b^*qa^*$ are similar, so the angle at $a$ equals the angle at $b^*$. Distances change as follows:
$$|a^*b^*|=\frac{R^2}{|qa|\,|qb|}\,|ab|.$$
:::

**A line.** Let $a$ be the point of the line closest to $q$, and $b$ any other point. The angle at $a$ is right. So the angle at $b^*$ is right too, that is, the segment $qa^*$ is seen from $b^*$ at a right angle. Such points form the circle with diameter $qa^*$.

**A circle that misses the center.** Let $ab$ be its diameter on a ray from $q$, and $c$ any point. The angle $acb$ is right, and $\angle acb=\angle qcb-\angle qca$. By the lemma $\angle qcb=\angle qb^*c^*$ and $\angle qca=\angle qa^*c^*$. The angle $qb^*c^*$ is exterior for the triangle $a^*b^*c^*$, so the difference is exactly $\angle b^*c^*a^*$. It is right as well, and we have a circle again.

::: def Properties of inversion
Inversion sends lines and circles to lines and circles. The size of angles is preserved, their direction is reversed. Points symmetric with respect to a circle $C$ go to points symmetric with respect to its image.
:::

## Perpendicular circles

A circle that crosses $K$ at right angles **goes to itself** under inversion. Its intersection points with $K$ stay put, the tangents there pass through $q$ and also go to themselves, and there is only one circle with such data.

This gives a construction with a compass: $z^*$ is the second intersection point of any two circles that pass through $z$ and are perpendicular to $K$. Replace $K$ by a line and you get the school construction of a reflection.

A circle with center $p$ and radius $r$ is perpendicular to the unit circle when the radii at the intersection point form a right angle:

$$|p|^2=1+r^2.$$

::: try A circle that does not notice the mirror
The radius of $\gamma$ is always chosen by the formula, so its image coincides with it. The neighboring $\sigma$ with the same center moves away. Drag $p$, but keep it outside the unit disk.
:::

## What it is for: two problems

The general trick is to invert about the most inconvenient place. Circles through that place straighten out, and the problem becomes simple.

::: example The chain of Pappus
**Given.** Two circles touch at the point $q$. A chain of touching circles $C_0,C_1,C_2,\dots$ is inscribed in the gap between them, and the center of $C_0$ lies on the common line of centers. Prove that the height of the center of $C_n$ above this line is $2n$ times its radius.

**Step 1.** Invert about $q$. The two touching circles become parallel lines.

**Step 2.** A chain between parallel lines is a column of equal circles. The center of the $n$-th one is at the height of $n$ diameters, that is $2n$ radii.

**Step 3.** The radius of inversion can be chosen so that $C_n$ goes to itself (a perpendicular circle). Then in the original picture the ratio of height to radius is the same.

**Answer:** $h_n=2n\,r_n$. $\blacksquare$
:::

::: try The column and the chain
The plane shows a dull column of six circles between two lines. The Image panel shows its inversion: the very chain in the gap. Every circle touches its neighbors and both large ones.
:::

::: example Ptolemy's theorem
**Given.** The quadrilateral $abcd$ is inscribed in a circle. Prove that $|ab||cd|+|ad||bc|=|ac||bd|$.

**Step 1.** Invert about $a$. The circle passes through $a$, so it becomes a line, and the points $b^*,c^*,d^*$ lie on it in order.

**Step 2.** On a line $|b^*c^*|+|c^*d^*|=|b^*d^*|$.

**Step 3.** By the lemma every distance is converted: $\dfrac{|bc|}{|ab||ac|}+\dfrac{|cd|}{|ac||ad|}=\dfrac{|bd|}{|ab||ad|}$. Multiply by $|ab||ac||ad|$.

**Answer:** we got the required equality. $\blacksquare$
:::

## Problems

::: input The circle of inversion has center $1$ and radius $2$. Where does the point $1+i$ go?
wrong: The distance to the center is $1$, so for the image it must be $\frac{R^2}1=4$.
wrong: Inversion keeps the point on the same ray.
hint: $z^*=q+\dfrac{R^2}{\overline{z-q}}$.

$1+\dfrac4{\bar i}=1+\dfrac4{-i}=1+4i$.
:::

::: input Inversion in the unit circle sent the circle $|z-3|=1$ to another circle. What is its radius?
wrong: That is the diameter: from $\frac14$ to $\frac12$.
wrong: The center does not go to the center. Follow the ends of a diameter.
hint: The ends of the diameter on the real axis are $2$ and $4$.

$2\to\frac12$, $4\to\frac14$. The diameter is $\frac14$, the radius is $\frac18$.
:::

::: input Write a formula for inversion in the circle $|z-i|=1$. Conjugation is typed as `conj(z)`.
wrong: Without conjugation the point lands on the reflected ray.
wrong: That is inversion in the circle centered at zero.
hint: $q=i$, $R=1$.

$z^*=i+\dfrac1{\overline{z-i}}$. The same thing is $i+\dfrac{z-i}{|z-i|^2}$.
:::

::: input A circle with center $2i$ is perpendicular to the unit circle. What is its radius?
wrong: Then the circles touch.
wrong: The hypotenuse is the distance between the centers: $4=1+r^2$.
hint: $|p|^2=1+r^2$.

$r^2=4-1=3$.
:::

::: input The side of a regular pentagon is $1$. Find its diagonal with Ptolemy's theorem.
wrong: That is the diagonal of a square.
hint: Take four consecutive vertices: three sides, one diagonal outside and two diagonals inside. $d^2=d+1$.

For the vertices $a,b,c,d$ the equality $|ab||cd|+|ad||bc|=|ac||bd|$ gives $1+d=d^2$. The golden ratio.
:::

::: quiz Two inversions in different circles were made in a row. What happened to angles?
- [x] They are preserved together with their direction :: Each inversion reverses the direction, two in a row restore it.
- [ ] Their size is preserved, the direction is reversed :: That is after one inversion.
- [ ] They doubled :: Inversion does not change the size of angles.
:::

::: do Place a perpendicular circle
Change the radius $r$ without moving the center until the image of $\gamma$ coincides with $\gamma$ itself.
:::
