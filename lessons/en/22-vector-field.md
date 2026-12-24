title: The integral as a flux
stage: The integral
short: The Pólya field: a pole is a source of water
book: 10.1, 11.1, 11.2.1–11.2.5
terms: Pólya field; flux; source

It is often said that a contour integral has no visual meaning. It does: the real part is the work of a vector field, the imaginary part is the flux through the contour. The idea belongs to George Pólya. If you picture the field as flowing water, Cauchy's theorem says: if no water is added inside the contour, as much flows out as flows in.

## Which vector to draw

At every point $z$ put the vector $\overline{f(z)}$, the conjugate of the value of the function. This is the Pólya field. You may think of it as the velocity of water flowing over the plane.

Why the conjugate? Let $f=|f|e^{i\alpha}$ and let the step along the contour be $dz=e^{i\beta}ds$. Then

$$f\,dz=|f|e^{i(\alpha+\beta)}ds=|f|\cos(\alpha+\beta)\,ds+i\,|f|\sin(\alpha+\beta)\,ds.$$

The vector $\bar f$ points at angle $-\alpha$ and the step at angle $\beta$. The angle between them is exactly $\alpha+\beta$. So the first term is the component of the field along the path, and the second is the component across it.

::: def Pólya's formula
$$\int_\gamma f(z)\,dz=\text{work of the field along }\gamma\;+\;i\cdot\text{flux across }\gamma.$$
The flux is positive if water crosses the line from left to right as you move along it. For a closed contour traversed counterclockwise this is the flux from the inside out.
:::

## A source

For $f=\frac1z$ the field is $\frac1{\bar z}=\frac{z}{|z|^2}$. The vector points away from zero and its length is $\frac1r$. Water spreads out from one point.

Compute the integral over a circle of radius $r$ without integrating anything. The field is perpendicular to the circle everywhere, so the work is zero. The flux is speed times length: $\frac1r\cdot2\pi r=2\pi$. Hence

$$\oint\frac{dz}{z}=0+2\pi i.$$

The radius cancelled, and it is clear why: whatever is poured in at the center flows out through any circle.

::: guess A crooked contour
Instead of a circle take a crooked potato shape that also goes around zero once. The field is no longer perpendicular to the boundary, and the work on separate pieces is not zero. What is the integral?
---
The same, $2\pi i$. Water does not appear or disappear anywhere except at zero, so the same amount flows out through every boundary around it.
:::

::: try A source at zero
The arrows and the moving particles show the field $\bar f$; the lengths of the arrows are compressed. The work and the flux are written under the integral. Drag the contour until zero is outside: as much flows in as flows out.
:::

## A vortex

For $f=-\frac iz$ the field is turned by a right angle: water goes around counterclockwise. Nothing crosses the circle, so the flux is zero. But the field pushes you along the whole way, and the work is $\frac1r\cdot2\pi r=2\pi$.

::: try A vortex and a source together
$a$ is the strength of the source, $b$ is the strength of the vortex. Set $a=1$: water spirals out. Set $a=-1$: it drains as in a sink. The flux is always $2\pi a$, the work is $2\pi b$.
:::

::: def The meaning of a residue
Near a simple pole $f\approx\dfrac{A+iB}{z-a}$. This is a source of strength $2\pi A$ together with a vortex whose work over one trip is $-2\pi B$. The complex number $A+iB$ is the residue, the subject of lesson {{residues}}.
:::

## Analytic means no sources and no vortices

For the field $(u,-v)$ the density of sources is the divergence $u_x-v_y$, and the density of rotation is the curl $-v_x-u_y$. The Cauchy–Riemann equations say that both numbers are zero.

::: def The physical meaning of analyticity
$f$ is analytic exactly where its Pólya field has neither sources nor rotation.
:::

Cauchy's theorem now reads as follows: if nothing is poured in and nothing is stirred inside the contour, then the outward flux is zero and the work around the loop is zero. So $\oint f\,dz=0$.

For $f=\bar z$, however, the field is $z$: water flows from the center faster and faster. For that it must be added at every point, $2$ units per unit of area. Hence $\oint\bar z\,dz=2i\cdot S$ from the previous lesson: everything that was added left through the boundary.

::: try Rain over the whole plane
Move the circle: the flux does not depend on the position, only on the area. Change the formula to `f(z) = z` and the field becomes a saddle. As much flows in as flows out, and the integral is zero.
:::

## The dipole: why $\frac1{z^2}$ gives zero

$\frac1{z^2}$ has a pole at zero, yet the integral around it is zero. Where did the water go?

Put a source at $h$ next to a sink of the same strength at $-h$:

$$\frac1{2h}\left(\frac1{z-h}-\frac1{z+h}\right)=\frac1{z^2-h^2}\xrightarrow[h\to0]{}\frac1{z^2}.$$

As they merge, the strength grows, but the sum is always zero: everything that left the source went into the sink. Such a pair is called a dipole. Every pole of order higher than one is built in a similar way, so only the power $-1$ affects the integral.

::: try Merge a source with a sink
Decrease $h$: the streamlines turn into circles through zero. The integral stays zero all the time. Now set $h=0.6$ and enclose only one of the poles.
:::

One can keep merging: two dipoles together give a quadrupole. This is the subject of lesson {{multipoles}}. And lesson {{index}} counts how many turns the arrow of the field makes around such points.

## Problems

::: input Let $f(z)=\dfrac{3-2i}{z}$. What is the outward flux of the Pólya field through the circle $|z|=1$?
wrong: The flux is real. The factor $i$ stands separately in the formula.
wrong: That is the work. The flux comes from the real part of the residue.
hint: The integral equals $2\pi i(3-2i)$. The flux is its imaginary part.

$2\pi i(3-2i)=4\pi+6\pi i$. The flux is $6\pi$.
:::

::: input And what is the work of the same field over one counterclockwise trip?
wrong: Check the sign: $2\pi i\cdot(-2i)=+4\pi$.
wrong: That is the flux.
hint: The real part of the integral.

$\operatorname{Re}(4\pi+6\pi i)=4\pi$.
:::

::: input A velocity field is uniform, the velocity is $1+2i$ everywhere. Which function $f$ does it correspond to?
wrong: The field is $\bar f$, not $f$.
hint: $\bar f=1+2i$.

$f=\overline{1+2i}=1-2i$, a constant function.
:::

::: input The Pólya field of $\bar z$ flows through the boundary of a square with side $2$. What is the outward flux?
wrong: That is the area. Two units of water are added per unit of area.
wrong: The flux is real.
hint: $\oint\bar z\,dz=2i\cdot S$.

$2S=2\cdot4=8$.
:::

::: input There are sources at $0$, $3$ and $-1$: $f(z)=\dfrac1z+\dfrac2{z-3}-\dfrac3{z+1}$. Find the outward flux through $|z|=2$.
wrong: The source at $3$ is outside the disk and does not count.
wrong: The flux is real, the factor $i$ is extra.
hint: Add the strengths of the sources inside; each gives $2\pi$ times its coefficient.

Inside are $0$ and $-1$: $2\pi(1-3)=-4\pi$. The minus sign means that more flows in than out.
:::

::: quiz In the picture of the field the arrows around the point $a$ run along circles, with no motion toward the center or away from it. What can you say about the residue at $a$?
- [ ] It is zero :: Then there would be no vortex, and the work around a loop would be zero.
- [x] It is purely imaginary :: There is no flux, so the real part of the residue is zero. There is work, so the imaginary part is not.
- [ ] It is real :: A real residue is a source or a sink, and the arrows would run along radii.
:::

::: do Find the sink
Look at the field and put the circle where the water disappears. The flux must become $-2\pi$.
:::

::: input Let $f=(1-2i)\bar z$. What work does the Pólya field do during one counterclockwise trip around a region of area $1$?
wrong: That is the outward flux.
wrong: Check the sign: $2i\cdot(-2i)=4$.
hint: $\oint\bar z\,dz=2i\cdot S$.

$2i(1-2i)=4+2i$. On every unit of area the field both pours water and spins it: the flux is $2$, the work is $4$. The function is not analytic, so the densities are not zero.
:::
