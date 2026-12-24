title: Elliptic curves
stage: Riemann surfaces
short: A curve whose points can be added
terms: cryptography; rational points

When a browser opens a secure site, it almost certainly adds points on a cubic curve. The rule is strange: draw a line through two points, find the third one and reflect it. Why this gives a genuine addition, where order and brackets do not matter, is not visible on the curve at all. On a torus it is obvious: there it is the ordinary addition of complex numbers.

## The torus and the curve are the same thing

By lesson {{weierstrass}} the point $(\wp(z),\wp'(z))$ satisfies the equation $y^2=4x^3-g_2x-g_3$ for every $z$. A shift of $z$ by a period does not change it.

::: def Parametrization
The map $z\mapsto(\wp(z),\wp'(z))$ sends the parallelogram with identified sides, that is, a torus, onto a cubic curve one-to-one. The nodes of the lattice correspond to the point at infinity $O$.
:::

That it is one-to-one follows from the order: every value $x=\wp(z)$ is taken at two points, $z$ and $-z$, and they have different signs of $y$. For the circle this role was played by $\cos$ and $\sin$: the point $(\cos t,\sin t)$, with the parameter defined up to $2\pi$.

::: try A quarter of the parallelogram unfolds into a half-plane
$\gamma$ runs along the sides of a quarter of the square and cuts off the corner at the pole. The sides fall on the real axis, because $\wp$ is real on them, and the cut becomes an arc. Move the ends of the cut closer to zero: the arc goes far down, and almost the whole lower half-plane is inside the image. This is the map of a rectangle from lesson {{riemann-map}}, only in the opposite direction.
:::

## Addition

Take the equation in the form $y^2=x^3+ax+b$, which is preferred in arithmetic. A line meets the curve at three points (with multiplicity and the point $O$).

::: def The chord rule
$P+Q$: draw a line through $P$ and $Q$, find the third point of intersection and reflect it in the $x$ axis. Zero is $O$, and the opposite point $-P$ is symmetric to $P$. For doubling take a tangent.
$$m=\frac{y_2-y_1}{x_2-x_1},\qquad x_3=m^2-x_1-x_2,\qquad y_3=m(x_1-x_3)-y_1.$$
:::

::: try Add points
The curve is $y^2=x^3-x+1$. $N$ is the third point on the line $PQ$, and $S=P+Q$ is its reflection. Move $p$ and $q$. If they meet, the line becomes a tangent and the formula with $m$ breaks: doubling needs another one.
:::

::: example Example: addition in integers
**Given.** $y^2=x^3+1$, $\ P=(0,1)$, $\ Q=(2,3)$.

**Step 1.** $m=\dfrac{3-1}{2-0}=1$.

**Step 2.** $x_3=1-0-2=-1$, $\ y_3=1\cdot(0+1)-1=0$.

**Answer:** $\boxed{(-1,\,0)}$. Check: $0=(-1)^3+1$.
:::

## Why this is addition

::: def Addition on the torus
Three points of the curve with parameters $u$, $v$, $w$ lie on one line if and only if $u+v+w$ is a point of the lattice. So the chord rule corresponds to the addition of parameters:
$$(\wp(u),\wp'(u))+(\wp(v),\wp'(v))=(\wp(u+v),\wp'(u+v)).$$
:::

::: more Proof
The line $y=mx+c$ through two points corresponds to the function $F(z)=\wp'(z)-m\wp(z)-c$. It has one triple pole at zero, hence three zeros: $u$, $v$ and $w$. It remains to show that the sum of the zeros minus the sum of the poles lies in the lattice.

For this integrate $\frac{zF'(z)}{F(z)}$ over the boundary of the parallelogram. The residues give the sum of the zeros minus the sum of the poles. And opposite sides now do not cancel completely: the factor $z$ on them differs by a period. What remains is a period times $\frac1{2\pi i}\int\frac{F'}Fdz$ over a side. This is a number of turns, and it is an integer because $F$ is the same at the ends of the side.
:::

This shows at once everything that is hard to check on the curve: $P+Q=Q+P$ and $(P+Q)+R=P+(Q+R)$. For complex numbers it is clear anyway.

::: try Add the parameters
Move $u$ and $v$ over the parallelogram. The two rows agree: the first computes $\wp$ at the sum of the parameters, the second finds the $x$ of the third point by the chord rule. The four in the denominator appears because the equation here is $y^2=4x^3-\dots$
:::

::: guess Points that return quickly
How many points on a complex curve satisfy $3P=O$?
---
Nine. On the torus we must solve $3u\in$ lattice: $u=\frac{m+nT}3$ with $m,n=0,1,2$. On the curve these are $O$ itself and eight inflection points: the tangent at them meets the curve three times at one place.
:::

## From the torus to ciphers

The formulas of addition consist of the four operations. So they also work where there are neither angles nor limits: in rational numbers and in remainders modulo a prime.

- **Rational points.** The sum of two rational points is rational, and infinitely many can be obtained from one point. In 1922 Mordell proved that a finite set of initial points is always enough. How to find out how many are needed is the question of the Birch and Swinnerton-Dyer conjecture, and the answer is sought in the behavior of a function related to zeta (lesson {{zeta}}).
- **Cryptography.** In remainders modulo $p$ there are finitely many points, about $p$. Computing $nP$ is easy: double and add. Nobody can quickly find $n$ from $P$ and $nP$. Secure connections rest on this.
- **Fermat's theorem.** A solution of $a^n+b^n=c^n$ would give a curve $y^2=x(x-a^n)(x+b^n)$ with impossible properties. This is what Wiles proved in 1994.

## Problems

::: input Double the point $(2,3)$ on the curve $y^2=x^3+1$. What is the $x$ of the result?
wrong: That is $m^2$. Subtract $2x$.
wrong: The slope of the tangent is $m=\frac{3x^2}{2y}=2$, and $x_3=m^2-2x$.
hint: $m=\dfrac{3x^2+a}{2y}$.

$m=\dfrac{12}6=2$, $\ x_3=4-4=0$. The result is the point $(0,1)$.
:::

::: input On the same curve $2P=(0,1)$ and $3P=(-1,0)$ for $P=(2,3)$. What is the smallest $n>0$ with $nP=O$?
wrong: $3P=(-1,0)$, which is not $O$ yet.
wrong: $4P=2(0,1)=(0,-1)$.
hint: The tangent at the point $(-1,0)$ is vertical. What is its double?

$2\cdot3P=O$, and $O$ did not occur earlier: $4P=(0,-1)$, $5P=(2,-3)$.
:::

::: input How many points on a complex elliptic curve satisfy $5P=O$?
wrong: That is so on a circle. A torus has two directions.
wrong: The numbers of choices are multiplied: $5\cdot5$.
hint: $u=\dfrac{m+nT}5$.

$m$ and $n$ run from $0$ to $4$.
:::

::: input A line meets the curve at points with parameters $u=0.2+0.1i$ and $v=0.5+0.6i$. The lattice is square, $T=i$. What is the parameter of the third point in the square $0\le x<1$, $0\le y<1$?
wrong: That is the sum. The third point on the line is its opposite.
wrong: Correct up to the lattice, but the parameter must lie in the square.
hint: $u+v+w$ must be a point of the lattice.

$1+i-(0.7+0.7i)$.
:::

::: input For which positive $a$ does the curve $y^2=x^3-ax+2$ stop being a torus because two roots of the cubic merge?
wrong: Check the discriminant: $4a^3=27\cdot4$.
wrong: From $a^3=27$ a root still has to be taken.
hint: A multiple root is a common root of $x^3-ax+2$ and $3x^2-a$.

$x^3-3x+2=(x-1)^2(x+2)$. At the point $(1,0)$ the curve crosses itself, and the tube of the torus is pinched.
:::

::: quiz Why is associativity of the addition of points easy to prove on the torus and hard on the curve?
- [x] On the torus it is the addition of complex numbers, and on the curve two long rational formulas have to be compared :: The Weierstrass function carries a ready property from one to the other.
- [ ] On the curve it is not always true :: It is always true, the check is just bulky.
- [ ] There are fewer points on the torus :: There are as many, the correspondence is one-to-one.
:::

::: quiz What do the circle $x^2+y^2=1$ and an elliptic curve have in common from this point of view?
- [ ] Both are surfaces of genus $1$ :: The complex circle is a sphere, its genus is $0$.
- [x] On both, points are added through the addition of parameters :: For the circle it is the addition of angles, with $\cos$ and $\sin$ in the role of $\wp$ and $\wp'$. There is one period there.
- [ ] Nothing :: The formulas for $\cos(u+v)$ and $\wp(u+v)$ are addition theorems of the same kind.
:::

::: do A point of order three
$S=2P$ is built from the tangent at the point $P$. Find the $P$ for which $2P=-P$: the points $S$ and $P$ will be one above the other. The tangent there fits the curve more closely than usual.
:::

## The end of the road

The course began with multiplication by $i$, which rotates the plane. It has ended with tori, where the same rotations and shifts control a pendulum, ciphers and prime numbers. Along the way almost everything rested on one idea: an analytic function is so rigid that it can be recovered entirely from its values on a contour, from its zeros and poles, or from two periods.

If you want to go further, here are four directions. The general theory of Riemann surfaces: Forster, "Lectures on Riemann Surfaces". Elliptic curves with arithmetic: Silverman and Tate, "Rational Points on Elliptic Curves". Modular forms, functions on the set of all lattices: the last chapter of Serre's "A Course in Arithmetic". Functions of several complex variables, where everything is different again: Shabat, "Introduction to Complex Analysis, Part II".
