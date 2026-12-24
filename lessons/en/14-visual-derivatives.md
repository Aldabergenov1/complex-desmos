title: Derivatives in pictures
stage: Analyticity
short: The power, the logarithm and the exponential without limits
book: 5.1–5.8

Why is $(z^a)'=az^{a-1}$? In real calculus it is derived through limits. On the plane one well-chosen arrow is enough. A derivative is an amplitwist (lesson {{derivative}}): a single number stretches and turns all small arrows at once. Since the number is shared, we may take the arrow that is easiest to work with.

## The convenient arrow

Take the point $z=re^{i\varphi}$. The most convenient arrow is perpendicular to $z$: turn $z$ by a small angle $\varepsilon$. The point travels an arc of length $r\varepsilon$, and this arc points at the angle $\varphi+90^\circ$.

::: example The derivative of a power
**Given.** $f(z)=z^a$, where $a$ is real.

**Step 1.** The angle of the point is multiplied by $a$, the radius becomes $r^a$. The image of the arc is an arc of length $r^a\cdot a\varepsilon$. The stretch is $\dfrac{a\,r^a\varepsilon}{r\varepsilon}=a\,r^{a-1}$.

**Step 2.** The arrow was at the angle $\varphi+90^\circ$ and is now at the angle $a\varphi+90^\circ$. The turn is $(a-1)\varphi$.

**Answer:** $f'=a\,r^{a-1}e^{i(a-1)\varphi}=\boxed{a\,z^{a-1}}$
:::

::: guess And an arrow along the ray?
Take an arrow pointing away from zero and try to find the amplitwist from it. What do you get at once and what stays hidden?
---
The turn is visible at once: the ray at angle $\varphi$ went to the ray at angle $a\varphi$. The stretch is hidden: you need to know how $r^a$ changes under a small change of $r$, which is the ordinary real derivative. The perpendicular arrow gives it for free. Real analysis has no such arrow.
:::

::: try A cell made of an arc and a segment
$\gamma$ is an arc, $\sigma$ is a piece of a ray of almost the same length. Their images on the right are again equal and perpendicular. Change the power to $3$ and watch the cell grow.
:::

## The logarithm

When $z$ turns by $\varepsilon$, the number $\ln z=\ln r+i\varphi$ rises by exactly $i\varepsilon$.

- The stretch: an arrow of length $r\varepsilon$ became an arrow of length $\varepsilon$, that is $\frac1r$.
- The turn: it was at the angle $\varphi+90^\circ$ and became vertical, that is $-\varphi$.

The amplitwist is $\frac1re^{-i\varphi}$, so $(\ln z)'=\dfrac1z$. All branches of the logarithm rise together by the same $i\varepsilon$, so they share one derivative.

::: try The logarithm straightens the cell
The image of the arc is a vertical segment, the image of the piece of a ray is horizontal. Move $p$ closer to zero: the cell on the left shrinks and the one on the right stays the same. That is what the stretch $\frac1{|p|}$ means.
:::

The branches of a root behave differently. An arrow at $z$ has several images, each with its own turn.

::: def The derivative of a branch
$$(z^a)'=a\,\frac{z^a}{z}.$$
The same branch must stand on the left and on the right.
:::

## The exponential

A step $i\varepsilon$ upward turns $w=e^z$ by the angle $\varepsilon$. The point travels an arc of length $|w|\varepsilon$ in the direction $\arg w+90^\circ$. The stretch is $|w|$, the turn is $\arg w$. The amplitwist equals $w$ itself:

$$(e^z)'=e^z.$$

The argument can be reversed. Suppose all we know about a function is $E'=E$ and $E(0)=1$.

- A small square at $z$ is turned by the angle of the number $w=E(z)$. So a step to the right moves $w$ along the ray, and a step up moves it across.
- The stretch is $|w|$. A step to the right increases the distance in proportion to the distance itself, so along a horizontal line we get the ordinary $e^x$.
- A step up by $\varepsilon$ is an arc of length $|w|\varepsilon$ on a circle of radius $|w|$, that is a turn by the angle $\varepsilon$.

So one equation restores the whole picture: $E(x+iy)=e^x(\cos y+i\sin y)$.

## Rules

**Composition.** First $f$ stretches and turns, then $g$ does. Stretches multiply and turns add: $\bigl(g(f(z))\bigr)'=g'(f(z))\,f'(z)$.

**The inverse function.** To bring an arrow back, shrink it by the same factor and turn it back: $(f^{-1})'(w)=\dfrac1{f'(z)}$, where $w=f(z)$ and $f'(z)\ne0$.

**A power series.** Inside the disk of convergence it is differentiated term by term, and the radius does not change. So it can be differentiated again and again. The sum of a series is infinitely differentiable. Lesson {{cauchy-formula}} will show that every analytic function is locally the sum of a series, so this holds for all of them.

::: example Example: a sum through a derivative
**Given.** $\displaystyle\sum_{n=1}^\infty\frac n{2^n}$.

**Step 1.** Differentiate $\sum z^n=\dfrac1{1-z}$: $\ \sum nz^{n-1}=\dfrac1{(1-z)^2}$.

**Step 2.** Multiply by $z$: $\ \sum nz^n=\dfrac z{(1-z)^2}$.

**Step 3.** Substitute $z=\frac12$: $\dfrac{1/2}{1/4}=2$.

**Answer:** $\boxed{2}$
:::

## Cauchy–Riemann in polar coordinates

Take a cell with sides $dr$ and $r\,d\varphi$. When they are equal it is a square, and its image must be a square too: the second side is the first one multiplied by $i$.

::: def The polar form
$$\frac{\partial f}{\partial\varphi}=ir\,\frac{\partial f}{\partial r}.$$
:::

::: example Who sends circles to vertical lines
**Given.** An analytic $f=u+iv$ sends every circle centered at zero to a vertical line. Find all such $f$.

**Step 1.** On a circle $u$ is constant, that is $u=U(r)$.

**Step 2.** The polar form: $u_\varphi+iv_\varphi=ir(u_r+iv_r)$. Imaginary parts: $v_\varphi=rU'(r)$. Real parts: $0=-rv_r$, so $v$ depends only on $\varphi$.

**Step 3.** On the left is a function of $\varphi$, on the right a function of $r$. They can only be equal to a common constant $A$. So $v=A\varphi+\dots$, $u=A\ln r+\dots$

**Answer:** $\boxed{f=A\ln z+B}$ with real $A$. There are no others.
:::

There are as many non-analytic maps with this property as you like. An analytic function is so rigid that one geometric requirement was enough to compute it completely. Lesson {{continuation}} returns to this rigidity.

## Problems

::: input By what factor does the logarithm stretch small figures near the point $3+4i$?
wrong: That is $|z|$. The logarithm shrinks there.
wrong: Check the modulus: $|3+4i|=5$.
hint: $|(\ln z)'|=\dfrac1{|z|}$.

$\dfrac1{|3+4i|}=\dfrac15$: figures shrink five times.
:::

::: input A branch of $\sqrt[3]z$ takes the value $1+\sqrt3\,i$ at the point $-8$. What is its derivative there?
wrong: That is the derivative of the branch with the value $-2$.
wrong: You must divide by $z=-8$, which changes the sign.
hint: $(z^a)'=a\,\dfrac{z^a}z$ with the same value of the root.

$\dfrac13\cdot\dfrac{1+\sqrt3i}{-8}=-\dfrac{1+\sqrt3i}{24}$. The modulus is the same for all three branches, $\frac1{12}$, while the turns differ.
:::

::: input Find the derivative of $\ln(z^2+1)$.
wrong: The amplitwist of the inner function is missing.
hint: The outer function gives $\dfrac1{z^2+1}$, the inner one $2z$.

$\dfrac1{z^2+1}\cdot2z$.
:::

::: input The function $f(z)=z^3+z$ sends $i$ to $0$. What is the derivative at $0$ of the branch of the inverse function that returns $i$?
wrong: That is the branch that returns $0$: there $f'(0)=1$.
wrong: That is $f'(i)$. The inverse function shrinks.
hint: $\dfrac1{f'(i)}$.

$f'(i)=3i^2+1=-2$, so the derivative of the inverse is $-\dfrac12$.
:::

::: input Find the sum $\displaystyle\sum_{n=1}^\infty\frac n{3^n}$.
wrong: That is the sum $\sum\frac1{3^n}$ without the factor $n$.
wrong: The factor $z$ is missing: that is $\frac1{(1-z)^2}$.
hint: $\sum nz^n=\dfrac z{(1-z)^2}$.

$\dfrac{1/3}{4/9}=\dfrac34$.
:::

::: quiz Which function sends circles centered at zero to horizontal lines?
- [ ] $\ln z$ :: Its images are vertical.
- [x] $i\ln z$ :: Multiplication by $i$ turned the vertical lines by $90^\circ$.
- [ ] $e^z$ :: The exponential does the opposite: it makes circles out of vertical lines.
:::

::: quiz How do the derivatives of the two branches of $\sqrt z$ differ at the same point?
- [ ] They do not, as for the logarithm :: The branches of the logarithm differ by a constant. The branches of the root differ by a factor.
- [x] By sign :: The branches are $w$ and $-w$, the derivatives are $\frac w{2z}$ and $-\frac w{2z}$.
- [ ] By modulus :: The moduli are equal: $\frac1{2\sqrt{|z|}}$.
:::

::: do Find a point with a given amplitwist
Place $p$ where the logarithm stretches twice and turns by $90^\circ$ counterclockwise.
:::
