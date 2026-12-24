title: A function as a picture
stage: The plane and functions
short: Reading the colors: zeros and poles
book: 2.1, 2.2.3, 7.3
terms: phase portrait

You cannot draw the graph of a function $f\colon\mathbb C\to\mathbb C$: it needs four dimensions, two for the input and two for the output. But one plane and color are enough. Leave the point $z$ where it is and color it according to the value $f(z)$. The result is called a phase portrait.

## Reading the colors

The color shows the angle $\arg f(z)$:

| Color | Angle of $f(z)$ | Direction |
|---|---|---|
| red | $0^\circ$ | positive numbers |
| yellow-green | $90^\circ$ | same as $i$ |
| light blue | $180^\circ$ | negative numbers |
| purple | $-90^\circ$ | same as $-i$ |

Brightness shows the modulus: darker near zeros, lighter near poles. Crossing the edge of a band means that $|f|$ has changed by a factor of two. Dense bands mean the modulus changes fast.

::: try Start with $f(z)=z$
Here the color of a point is its own angle, so this picture is the legend for all the others. Move the mouse: $z$ and $f(z)$ are shown at the bottom left.

Then type `f(z) = z + 1`. It is the same picture, shifted: the colors now meet at $-1$, because $f=0$ there.
:::

## Zeros and their order

A zero is a point where $f(a)=0$. Zero has no angle, so all the colors meet there.

::: def Order of a zero
The point $a$ is a zero of order $n$ if near it $f(z)=(z-a)^n g(z)$, where $g$ is smooth (analytic, see lesson {{derivative}}) and $g(a)\ne0$.
:::

You can read the order from the colors. Near $a$ the factor $g(z)\approx g(a)$ is almost constant, so

$$\arg f(z)\approx n\arg(z-a)+\text{const}.$$

Go around $a$ once counterclockwise. The angle $\arg(z-a)$ grows by $2\pi$ and $\arg f$ by $2\pi n$. So the colors run through the full circle $n$ times.

::: example Example: the order without a portrait
**Given.** What is the order of the zero of $1-\cos z$ at $0$?

**Step 1.** Expand: $1-\cos z=\frac{z^2}{2}-\frac{z^4}{24}+\dots$

**Step 2.** Factor out the lowest power: $z^2\left(\frac12-\frac{z^2}{24}+\dots\right)$. The bracket equals $\frac12\ne0$ at zero.

**Answer:** $\boxed{2}$. On the portrait every color appears twice around zero.
:::

::: try Powers of $z$
Count how many times red appears on one trip around zero. Change the power to $3$, then to $5$. The modulus bands get denser too, because $|z|^5$ grows faster than $|z|^2$.
:::

## Poles

::: def Pole of order $n$
Near $a$ the function has the form $f(z)=\dfrac{g(z)}{(z-a)^n}$, where $g$ is smooth and $g(a)\ne0$. As $z\to a$, $|f|\to\infty$.
:::

Now $\arg f\approx-n\arg(z-a)+\text{const}$. The colors again run through the circle $n$ times, but in the opposite order. To sum up:

- around a zero, counterclockwise: red, green, blue, purple, dark center;
- around a pole, counterclockwise: red, purple, blue, green, light center.

::: try Find zeros and poles by eye
First cover the formula with your hand. The portrait has three special points. Use the colors to decide which one is a simple zero, which is a double zero and which is a pole. Then compare with the formula.
:::

## A third view: the relief

There is another way: drop the angle and build a column of height $|f(z)|$ above every point $z$. The result is a surface. Zeros are pits that reach the ground, poles are volcanoes.

::: try Pits and a volcano
The same function as in the previous experiment. Rotate the relief. The simple zero at $1$ looks like a funnel with a sharp bottom, the double one at $-1$ like a bowl with a flat bottom: near it $|f|$ grows as the square of the distance. The black line is the section along the real axis.
:::

The relief has no separate peaks: you can climb only toward a pole or toward the edge. The maximum principle in lesson {{winding}} explains why.

## Going around a large circle

Walk along a circle that contains all the zeros and poles. Each zero adds its $2\pi n$ to the angle of $f$, each pole subtracts. Hence

$$\text{number of color cycles}=N-P,$$

where $N$ and $P$ count the zeros and poles inside with their orders. This formula returns in lesson {{mappings}} as the argument principle, and in lesson {{winding}} it becomes a way to count roots.

For example, far from zero a polynomial of degree $n$ looks like its leading power $z^n$, so the colors cycle $n$ times on a large circle. A polynomial has no poles, so there are exactly $n$ zeros inside. That is the fundamental theorem of algebra.

::: guess How many times is it red
For $f(z)=z^5+z^2$ go around the circle $|z|=10$, then around $|z|=0.1$. How many times do you meet red in each case?
---
Five times on the large circle, where $z^5$ dominates. Twice on the small one, where $z^5$ is negligible next to $z^2$. The other three zeros lie in between, on the circle $|z|=1$.
:::

::: try Five zeros of a polynomial
Drag $p$: the zeros travel around the plane, but there are always five of them. Try to make two zeros collide. At the meeting point you get a zero of order two.
:::

## What the portrait does not show

Multiply $f$ by a positive number and the colors stay the same, only the bands shift. Multiplying by $i$ recolors everything: each color moves a quarter of the way around the wheel. You cannot read exact values from the picture, but zeros, poles and their orders are visible at once.

## Problems

::: quiz Around a point the colors run through the circle twice, in the order opposite to that of $f(z)=z$. What is there?
- [ ] A zero of order two :: A zero has the same color order as $z$.
- [ ] Two simple poles :: They would sit at different points, with one color cycle around each.
- [x] A pole of order two :: The opposite order means a pole, two cycles mean order 2.
:::

::: quiz How does the portrait of $1/f$ differ from the portrait of $f$?
- [x] Zeros and poles swap, and the color order around them is reversed :: The angle of $1/f$ is opposite and the modulus is reciprocal.
- [ ] It does not, only the brightness changes :: The angle changes sign as well, so the colors change.
- [ ] The picture rotates by $180^\circ$ :: The points $z$ stay where they are, only the colors change.
:::

::: input What is the order of the zero of $z-\sin z$ at $0$?
wrong: The first-degree terms cancel: $\sin z=z-\frac{z^3}{6}+\dots$
hint: Expand the sine and see which power comes first.

$z-\sin z=\frac{z^3}{6}-\frac{z^5}{120}+\dots=z^3\left(\frac16-\dots\right)$.
:::

::: input You go once counterclockwise around $|z|=10$. By how many full turns does the angle of $f(z)=\dfrac{(z-1)^2(z+i)}{z^5}$ change? If the colors run in the opposite order, the answer is negative.
wrong: The number is right but the sign is not: there are more poles than zeros.
wrong: The zero at $1$ is double and counts twice.
hint: Compute $N-P$ with orders.

Zeros: $1$ of order $2$ and $-i$ of order $1$, so $N=3$. The pole at zero has order $5$. $3-5=-2$.
:::

::: input Write a fraction with simple zeros at $i$ and $-i$, a pole of order two at zero, and $f(1)=2$. It has no other zeros or poles.
wrong: The zeros and the pole are right. Check $f(1)$.
wrong: This pole has order one.
hint: Build the numerator from $(z-i)(z+i)$ and then choose the constant.

$f(z)=C\dfrac{(z-i)(z+i)}{z^2}=C\dfrac{z^2+1}{z^2}$. From $f(1)=2C=2$ we get $C=1$.
:::

::: do Build a polynomial from its zeros
In the line for $f$ type a polynomial of degree two with leading coefficient $1$ and zeros at $1+i$ and $-2$. Use the portrait to check yourself.
:::
