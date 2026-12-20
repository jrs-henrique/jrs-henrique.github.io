---
title: "Series 14"
description: "Surface area, mass, center of mass and moments of inertia (lists 3δ and 3ε)."
date: 2022-11-21
order: 14
---

## Exercise 22, list 3δ

For the surface $$z=f(x,y)=4-2x-y$$ over $$0\leq x\leq 1$$, $$0\leq y\leq 1$$, we have $$f_x=-2$$ and $$f_y=-1$$, so

$$dS=\sqrt{1+f_x^2+f_y^2}\,dx\,dy=\sqrt6\,dx\,dy.$$

The constant function $$\sqrt6$$ is continuous, hence integrable, so

$$S=\int_0^1\int_0^1\sqrt6\,dx\,dy=\sqrt6.$$

## Exercise 48(a), list 3δ

The plate occupies $$0\leq x\leq 3$$, $$0\leq y\leq 2$$ and its density is $$\rho=xy^2$$. The mass is

$$m=\int_0^2\int_0^3xy^2\,dx\,dy=\dfrac92\cdot\dfrac83=12\ \text{kg}.$$

The center of mass is

$$(\bar x,\bar y)=\dfrac1m\left(\iint x\rho\,dA,\ \iint y\rho\,dA\right)=\dfrac{1}{12}\left(\int_0^2\int_0^3x^2y^2\,dx\,dy,\ \int_0^2\int_0^3xy^3\,dx\,dy\right)=\left(2,\ \dfrac32\right),$$

in meters.

## Exercise 48(k), list 3δ

The region is $$\Omega=\left\{(x,y):0\leq x\leq 2,\ 2-x\leq y\leq\sqrt{4-x^2}\right\}$$, with density $$\rho=xy$$. The mass is

$$m=\int_0^2\int_{2-x}^{\sqrt{4-x^2}}xy\,dy\,dx=\dfrac43.$$

(The integral can be computed with Fubini's theorem, since the integrand is continuous.) In the same way:

$$(\bar x,\bar y)=\dfrac1m\left(\int_0^2\int_{2-x}^{\sqrt{4-x^2}}x^2y\,dy\,dx,\ \int_0^2\int_{2-x}^{\sqrt{4-x^2}}xy^2\,dy\,dx\right)=\dfrac34\left(\dfrac85,\ \dfrac85\right)=\left(\dfrac65,\ \dfrac65\right).$$

## Exercise 51, list 3δ

The region is

$$\Omega=\left\{(x,y):-2\leq x\leq 2,\ \dfrac{x^2-4}{4}\leq y\leq\dfrac{4-x^2}{8}\right\},$$

with density $$\rho=kx^2$$. The mass is

$$m=\int_{-2}^2\int_{(x^2-4)/4}^{(4-x^2)/8}kx^2\,dy\,dx=\dfrac{16}{5}k.$$

By the symmetry of the parabolas about $$x=0$$ we expect $$\bar x=0$$, and the formula confirms it:

$$(\bar x,\bar y)=\dfrac1m\left(\int_{-2}^2\int_{(x^2-4)/4}^{(4-x^2)/8}kx^3\,dy\,dx,\ \int_{-2}^2\int_{(x^2-4)/4}^{(4-x^2)/8}kx^2y\,dy\,dx\right)=\dfrac{5}{16k}\left(0,\ -\dfrac{16}{35}k\right)=\left(0,\ -\dfrac17\right).$$

## Exercise 55(c), list 3δ

In polar coordinates, for the region bounded by the cardioid $$r=a(1-\cos\theta)$$ with density $$k$$, the polar moment of inertia is

$$I_0=\int_0^{2\pi}\int_0^{a(1-\cos\theta)}r^2\cdot k\cdot r\,dr\,d\theta=k\int_0^{2\pi}\dfrac{a^4(1-\cos\theta)^4}{4}\,d\theta=\dfrac{ka^4}{4}\cdot\dfrac{35\pi}{4}.$$

## Exercise 27, list 3ε

The solid is given by $$0\leq x\leq 1$$, $$0\leq y\leq 1$$ and $$0\leq z\leq xy$$, with density $$3\sqrt{x^2+y^2}$$. The mass is

$$m=\int_0^1\int_0^1\int_0^{xy}3\sqrt{x^2+y^2}\,dz\,dx\,dy=\int_0^1\int_0^13xy\sqrt{x^2+y^2}\,dx\,dy=\dfrac25\left(2\sqrt2-1\right).$$

## Exercise 29(g), list 3ε

The region is described by

$$\begin{cases}z\geq\sqrt{x^2+y^2}\implies z\geq r\\x^2+y^2+(z-a)^2\leq a^2 \implies z\leq\sqrt{a^2-r^2}+a\end{cases}$$

The two surfaces meet where $$\sqrt{x^2+y^2}=a$$ or $$x^2+y^2=0$$, so $$0\leq r\leq a$$. With density $$r^2$$, the mass in cylindrical coordinates is

$$m=\int_0^{2\pi}\int_0^a\int_{r}^{\sqrt{a^2-r^2}+a}r^2\cdot r\,dz\,dr\,d\theta=\int_0^{2\pi}\int_0^a\left(\sqrt{a^2-r^2}+a-r\right)r^3\,dr\,d\theta=\dfrac{11\pi a^5}{30}.$$

## Exercise 41, list 3ε

The hemisphere has density $$\rho=kr$$, with $$k$$ a real proportionality constant. Place its center at the origin and use spherical coordinates:

$$(x,y,z)=g(r,\theta,\phi)=(r\sin\theta\cos\phi,\ r\sin\theta\sin\phi,\ r\cos\theta),\qquad\vert \det g'\vert =r^2\sin\theta.$$

The mass is

$$m=\int_0^{2\pi}\int_0^{\pi/2}\int_0^akr\cdot r^2\sin\theta\,dr\,d\theta\,d\phi=2\pi\cdot\dfrac{ka^4}{4}=\dfrac{\pi ka^4}{2}.$$

By symmetry we expect $$\bar x=\bar y=0$$. The formula for the center of mass gives

$$\bar z=\dfrac1m\int_0^{2\pi}\int_0^{\pi/2}\int_0^ar\cos\theta\cdot kr\cdot r^2\sin\theta\,dr\,d\theta\,d\phi=\dfrac{2}{\pi ka^4}\cdot\dfrac{\pi a^5k}{5}=\dfrac{2a}{5},$$

so $$(\bar x,\bar y,\bar z)=\left(0,\ 0,\ \dfrac{2a}{5}\right)$$.

## Exercise 44, list 3ε

For a cube of side $$L$$ with constant density $$k$$:

$$I_x=\int_\Omega(y^2+z^2)k=k\int_0^L\int_0^L\int_0^L(y^2+z^2)\,dx\,dy\,dz=\dfrac{2kL^5}{3}=I_y=I_z.$$

The equalities hold by the symmetry of the problem. The polar moment of inertia is

$$I_0=\int_\Omega(x^2+y^2+z^2)k=\dfrac{I_x+I_y+I_z}{2}=kL^5.$$

The moments of inertia about the coordinate planes are

$$I_{xy}=\int_\Omega z^2k=I_0-I_z=I_{xz}=I_{yz}=\dfrac{kL^5}{3}.$$

## Exercise 52, list 3ε

The solid is described by $$0\leq z\leq 4$$ and, in cylindrical coordinates, $$0\leq r\leq\dfrac{z}{2}$$. Then

$$I_z=\int(x^2+y^2)k=\int_0^{2\pi}\int_0^4\int_0^{z/2}r^2\cdot k\cdot r\,dr\,dz\,d\theta=\dfrac{32\pi k}{5}.$$
