title: Rotations and quaternions
stage: Non-Euclidean geometry
short: Two rotations make one
book: 6.2.2, 6.2.4, 6.2.5
terms: quaternion

Turn a book by $90^\circ$ about the axis pointing at you, then by $90^\circ$ about the axis running from left to right. The same position can be reached by a single rotation. About which axis and by what angle? A drawing in space is more likely to confuse than to help. With complex numbers the answer comes from multiplying two brackets.

## A rotation of the sphere on the plane

A rotation of the sphere preserves angles and orientation. After stereographic projection it becomes a conformal map of the extended plane onto itself, that is, a Möbius transformation (lesson {{mobius}}). The opposite points $z$ and $-\frac1{\bar z}$ must stay opposite, and this leaves only the following formulas.

::: def A rotation as a Möbius transformation
$$R(z)=\frac{Az+B}{-\bar Bz+\bar A},\qquad|A|^2+|B|^2=1.$$
There are two fixed points, $a$ and $-\frac1{\bar a}$: they are the ends of the axis. The transformation is elliptic (lesson {{mobius-types}}).
:::

For the coordinate axes the formulas are short. The point $1$ of the map is the end of the $x$ axis, the point $i$ is the end of the $y$ axis, and $\infty$ is the North Pole.

| Axis | Rotation by the angle $\psi$ | For $\psi=180^\circ$ |
|---|---|---|
| $z$, vertical | $e^{i\psi}z$ | $-z$ |
| $x$ | $\dfrac{z\cos\frac\psi2+i\sin\frac\psi2}{iz\sin\frac\psi2+\cos\frac\psi2}$ | $\dfrac1z$ |
| $y$ | $\dfrac{z\cos\frac\psi2-\sin\frac\psi2}{z\sin\frac\psi2+\cos\frac\psi2}$ | $-\dfrac1z$ |

::: try A rotation about the $x$ axis
Move the angle $s$. On the sphere the disk just rides along with it, and its size does not change. On the map it swells when it passes closer to the North Pole. The last row shows where the South Pole has gone.
:::

## Any axis

To rotate about a point $a$, reduce the problem to the vertical axis. The map $G(z)=\dfrac{z-a}{1+\bar az}$ is a rotation that sends $a$ to $0$. Then rotate the plane by the angle $s$ and return.

::: try Orbits
$\gamma$ is the path of the point $q$ during a full turn about the axis through $a$ and $b$. On the sphere it is a circle of latitude, on the plane it is a circle too, only its center is not at $a$.
:::

## Adding rotations

A composition of Möbius transformations corresponds to a product of matrices. A rotation is determined by the matrix $\begin{pmatrix}A&B\\-\bar B&\bar A\end{pmatrix}$. The three rotations by $180^\circ$ about the axes $x$, $y$, $z$ give the matrices

$$I=\begin{pmatrix}0&i\\i&0\end{pmatrix},\quad J=\begin{pmatrix}0&-1\\1&0\end{pmatrix},\quad K=\begin{pmatrix}i&0\\0&-i\end{pmatrix}.$$

Multiply them yourself: $I^2=J^2=K^2=-1$, $\ IJ=K=-JI$, $\ JK=I$, $\ KI=J$. These are the rules of quaternions. Hamilton discovered them on 16 October 1843 during a walk, after ten years of attempts to multiply points of space.

::: def The quaternion of a rotation
The rotation by the angle $\psi$ about the unit vector $(l,m,n)$ is
$$q=\cos\frac\psi2+\sin\frac\psi2\,(lI+mJ+nK).$$
First the rotation $q_1$, then $q_2$: this is the product $q_2q_1$.
:::

::: example Example: the book from the beginning of the lesson
**Given.** A rotation by $90^\circ$ about the $x$ axis, then by $90^\circ$ about the $y$ axis.

**Step 1.** $q_1=\dfrac{1+I}{\sqrt2}$, $\ q_2=\dfrac{1+J}{\sqrt2}$.

**Step 2.** $q_2q_1=\dfrac{(1+J)(1+I)}2=\dfrac{1+I+J+JI}2=\dfrac{1+I+J-K}2$.

**Step 3.** The scalar part is $\cos\frac\psi2=\frac12$, so $\psi=120^\circ$. The axis points along $(1,1,-1)$.

**Answer:** $\boxed{120^\circ\text{ about }(1,1,-1)}$
:::

::: try Check it on the plane
$X$ and $Y$ are rotations by $90^\circ$, and $C$ is their composition. Three applications of $C$ return any point to its place: the angle is indeed $120^\circ$. Change the order, type $C(z)$ as `X(Y(z))`, and the points $u$, $v$ go to other places.
:::

::: guess Where the half of the angle comes from
Why does the quaternion contain $\frac\psi2$ and not $\psi$?
---
A rotation by $\psi$ is two reflections in planes with the angle $\frac\psi2$ between them. The multiplier of the Möbius transformation is $e^{i\psi}$, and a matrix with determinant $1$ contains its root $e^{i\psi/2}$.
:::

::: more Why a turn by $360^\circ$ changes the sign
For $\psi=2\pi$ the quaternion is $-1$, not $1$. The rotation is the same: $q$ and $-q$ define the same map. But if you follow the rotation continuously, one full turn and two full turns are different. You can see this with your hands. Fix one end of a belt and turn the buckle by $360^\circ$: the twist cannot be undone without rotating the buckle. After $720^\circ$ the belt can be untangled, it is enough to carry the buckle around.
:::

This is how rotations are stored in computer graphics and robotics: as four numbers. Multiplying quaternions is cheaper than multiplying $3\times3$ matrices, and it is easy to build a smooth motion between two positions.

## Problems

::: input Which Möbius transformation corresponds to the rotation of the sphere by $180^\circ$ about the $y$ axis, which passes through $i$ and $-i$?
wrong: Its fixed points are $\pm1$, so this is the $x$ axis.
wrong: That is a rotation about the vertical axis.
hint: The points $i$ and $-i$ are fixed, $0$ and $\infty$ are swapped.

$-\dfrac1i=i$, $-\dfrac1{-i}=-i$.
:::

::: input Where does the rotation by $90^\circ$ about the $x$ axis from the table send the point $0$?
wrong: Substitute $z=0$: the numerator is $i\sin45^\circ$, the denominator is $\cos45^\circ$.
wrong: The point $1$ is fixed, nothing else goes there.
hint: $z=0$, $\frac\psi2=45^\circ$.

The South Pole moves to the equator.
:::

::: input The quaternion of a rotation is $\dfrac{\sqrt3+J}2$. By what angle does it rotate (in radians)?
wrong: That is half of the angle.
wrong: $\cos\frac\psi2=\frac{\sqrt3}2$, not $\frac12$.
hint: The scalar part is $\cos\frac\psi2$.

$\dfrac\psi2=\dfrac\pi6$.
:::

::: input Two rotations by $180^\circ$ are made about horizontal axes with an angle of $45^\circ$ between them. By what angle does their composition rotate?
wrong: The angle is doubled, as for two reflections.
wrong: Angles of rotations about different axes cannot be added.
hint: $I\cdot\left(I\cos45^\circ+J\sin45^\circ\right)=-\cos45^\circ+K\sin45^\circ$.

Half of the angle is $45^\circ$ up to the sign of the quaternion. The axis is vertical.
:::

::: input Find the angle of the composition: $90^\circ$ about the $x$ axis, then $180^\circ$ about the $z$ axis (in radians, from $0$ to $\pi$).
wrong: The angles do not add: the axes are different.
wrong: That is the answer for two rotations by $90^\circ$.
hint: $K\cdot\dfrac{1+I}{\sqrt2}=\dfrac{K+J}{\sqrt2}$.

The scalar part is zero, so $\frac\psi2=90^\circ$. The axis is $(0,1,1)$.
:::

::: quiz Two rotations of the sphere about different axes were made in the other order. What changes?
- [ ] Nothing :: $JI=-IJ$, the order matters.
- [x] The axis but not the angle :: The scalar parts of $q_1q_2$ and $q_2q_1$ are the same, and the vector parts differ.
- [ ] The angle but not the axis :: The angle is determined by the scalar part, which does not depend on the order.
:::

::: quiz Can a composition of two rotations of the sphere be a shift without fixed points?
- [ ] Yes, as on the plane :: On the plane two rotations can give a translation. There are no parallel lines on the sphere.
- [x] No, it is always a rotation :: A Möbius transformation has a fixed point $a$, and then $-\frac1{\bar a}$ is fixed too.
- [ ] Yes, if the axes are perpendicular :: Then it is a rotation too, as in the example with the book.
:::

::: do Find the axis
Find the end of the axis of the composition: a point $p$ that stays in place. You can drag $p$ toward $u$, or you can solve an equation. The axis points along $(1,1,-1)$ or the opposite way, either end will do.
:::
