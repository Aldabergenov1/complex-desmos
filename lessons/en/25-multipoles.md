title: Multipoles
stage: The integral
short: What stands at a pole if it is not a source
book: 10.1.4, 11.2.7–11.2.10
terms: quadrupole

In lesson {{vector-field}} a source merged with a sink and made the dipole $\frac1{z^2}$. What if two dipoles merge? This way one can assemble a pole of any order, and it becomes clear why only the term with $\frac1z$ affects the integral.

## A closer look at the dipole

A source and a sink of equal strength stand side by side. If you simply push them together, they annihilate. For something to remain, the strength must grow in inverse proportion to the distance $2h$:

$$\frac1{2h}\left(\frac1{z-h}-\frac1{z+h}\right)\to\frac1{z^2}.$$

On the left is a difference quotient, so the limit is a derivative: $-\left(\frac1z\right)'=\frac1{z^2}$. Merging two opposite devices is differentiation.

::: def Dipole
The Pólya field of $\dfrac d{z^2}$ is a dipole with moment $d$. Water flows out of zero in the direction $d$ and returns from the opposite side. The streamlines are circles that pass through zero and touch the axis of the dipole there.
:::

::: more Why the streamlines are circles
Take $d=1$. The field $\overline{1/z^2}$ is the conjugate of the derivative of $-\frac1z$. Along a streamline the imaginary part of such a function does not change (lesson {{flows}} has the details). The condition $\operatorname{Im}\frac1z=\text{const}$ describes a line for the number $\frac1z$, and the map $\frac1z$ sends lines to circles through zero.
:::

::: try Turn the axis of the dipole
Drag the point $d$ around zero: the picture turns after it. The integral stays zero for every $d$.
:::

## The quadrupole and beyond

Now merge two opposite dipoles, again increasing the strength:

$$\frac1{2h}\left(\frac1{(z-h)^2}-\frac1{(z+h)^2}\right)=\frac{2z}{(z^2-h^2)^2}\to\frac2{z^3}.$$

This is a quadrupole. Two merged quadrupoles give the octupole $\frac1{z^4}$, and so on.

::: try Merge two dipoles
Decrease $h$. Four petals grow around zero, as many as $\frac1{z^3}$ has.
:::

So $\oint\frac{dz}{z^m}=0$ for $m\ge2$. A source and a sink cancel each other's flux, they have no vortex, and all higher multipoles are assembled from such pairs.

## Another way to see the zero

Let $f=z^n$ and let the contour be a circle centered at zero. Turn the whole picture of the Pólya field by an angle $\alpha$. The work and the flux do not change under a rotation.

At a point with angle $\theta$ the field points at the angle $-n\theta$. After the picture is turned, the arrow there has the angle $\alpha-n(\theta-\alpha)=-n\theta+(n+1)\alpha$. For

$$\alpha=\frac\pi{n+1}$$

all the arrows are reversed. The work and the flux changed sign and at the same time did not change. So they are zero.

::: guess Where the argument breaks
For which power $n$ does it fail?
---
For $n=-1$: the angle $\frac\pi0$ does not exist. The field of a source does not change under a rotation at all. This is the only power with a nonzero integral.
:::

## The view from afar

Near a pole of order three

$$f(z)=\underbrace{\frac q{z^3}}_{\text{quadrupole}}+\underbrace{\frac d{z^2}}_{\text{dipole}}+\underbrace{\frac\rho z}_{\text{source and vortex}}+\dots$$

Right next to the pole the quadrupole drowns out everything: it grows faster. The farther you are, the more noticeable the dipole, and from afar only the source with the vortex is visible. A large contour measures exactly that: $\oint f\,dz=2\pi i\rho$.

::: try Zoom out with the wheel
The initial scale shows the neighborhood of the pole. Zoom out: the picture gets simpler until almost a pure source is left. Both integrals stay equal to $2\pi i$ all the time.
:::

Physicists describe charges this way. A water molecule is neutral as a whole, it has no source, but the charges in it are separated, and from a distance it looks like a dipole.

## Multipoles at infinity

And what stands behind the positive powers? A constant function is a uniform flow: water comes from infinity on one side and leaves there on the other. On the Riemann sphere all its streamlines become circles through the north pole. It is a dipole that stands at $\infty$. The function $z$ gives a quadrupole at $\infty$, and $z^2$ an octupole.

A series with positive and negative powers can now be read as a whole: the negative ones describe what stands at the pole, the positive ones what stands at infinity. Lesson {{laurent}} deals with such series.

## Problems

::: input How many times weaker does the field of the quadrupole $\dfrac1{z^3}$ become if you move twice as far from it?
wrong: That is how a dipole weakens.
wrong: That is how a source weakens.
hint: $|f|=\dfrac1{r^3}$.

$2^3=8$. That is why only the lowest terms are visible from afar.
:::

::: input Compute $\displaystyle\oint_{|z|=1}\left(\frac5{z^3}-\frac2{z^2}+\frac{3-i}z+7\right)dz$.
wrong: Check the sign: $2\pi i\cdot(-i)=+2\pi$.
wrong: That is the residue. Multiply by $2\pi i$.
hint: Multipoles and a uniform flow contribute nothing.

$2\pi i(3-i)=2\pi+6\pi i$: the work of the vortex is $2\pi$, the flux of the source is $6\pi$.
:::

::: input What is the smallest positive angle by which the picture of the Pólya field of $z^3$ must be turned to reverse all the arrows?
wrong: That is the angle for $z^2$.
wrong: A turn by $\frac\pi2$ brings the field back to itself.
hint: $\alpha=\dfrac\pi{n+1}$.

$\frac\pi{3+1}$.
:::

::: input Which function is the limit of $\dfrac1{2h}\left(\dfrac1{(z-h)^3}-\dfrac1{(z+h)^3}\right)$ as $h\to0$?
wrong: The derivative of $z^{-3}$ brings a factor.
wrong: Check the sign: $z-h$ comes first.
hint: It is $-\left(\dfrac1{z^3}\right)'$.

$-(z^{-3})'=3z^{-4}$, an octupole.
:::

::: input The outward flux of a Pólya field through a large circle is $6\pi$, the work along it is $-2\pi$. What is the coefficient $\rho$ of $\dfrac1z$?
wrong: Check: $2\pi i\rho=-2\pi+6\pi i$.
wrong: Divide by $2\pi i$, not by $2\pi$.
hint: The integral equals the work plus $i$ times the flux.

$\rho=\dfrac{-2\pi+6\pi i}{2\pi i}=3+i$.
:::

::: quiz A source of strength $2$ and two sinks of strength $1$ stand close together. What does the field look like from afar?
- [ ] Like a source :: The strengths add up to zero, no source is visible from afar.
- [x] Like a dipole or a weaker multipole :: The term $\frac1z$ is gone. If the sinks are placed symmetrically, the dipole disappears too.
- [ ] There is no field at all :: It decays quickly but does not vanish.
:::

::: quiz What stands at infinity for the uniform flow $f=1$?
- [ ] Nothing :: Water comes from somewhere and goes somewhere.
- [x] A dipole :: A source and a sink merged at one point $\infty$.
- [ ] A source :: Then water would only be coming.
:::

::: do Make a dipole from afar
Choose the strength $k$ of the second point so that in total nothing flows out through the large circle.
:::
