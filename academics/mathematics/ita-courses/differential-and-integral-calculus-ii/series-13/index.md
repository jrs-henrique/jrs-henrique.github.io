---
title: "Series 13"
description: "Change of variables in multiple integrals: polar, cylindrical and spherical coordinates (lists 3γ, 3δ and 3ε)."
date: 2022-11-20
order: 13
---

## Exercise 3(e), list 3γ

The region is $$D=\{(x,y):1\leq x\leq 3,\ 0\leq y\leq x\}$$ and we integrate $$\dfrac{1}{\sqrt{x^2+y^2}}$$.

In polar coordinates, $$(x,y)=g(r,\theta)=(r\cos\theta,\ r\sin\theta)$$ is continuously differentiable and injective (away from the origin), with $$\vert \det g'\vert =r>0$$. The region becomes

$$\begin{cases}1\leq r\cos\theta\leq 3\implies\dfrac{1}{\cos\theta}\leq r\leq\dfrac{3}{\cos\theta}\\[2mm]0\leq r\sin\theta\leq r\cos\theta\implies 0\leq\theta\leq\dfrac{\pi}{4}\end{cases}$$

Thus

$$\iint_D\dfrac{1}{\sqrt{x^2+y^2}}\,dA=\int_0^{\pi/4}\int_{1/\cos\theta}^{3/\cos\theta}\dfrac1r\,r\,dr\,d\theta=2\int_0^{\pi/4}\sec\theta\,d\theta.$$

Multiplying and dividing by $$\sec\theta+\tan\theta$$,

$$2\int_0^{\pi/4}\sec\theta\,d\theta=2\Big[\ln(\sec\theta+\tan\theta)\Big]_0^{\pi/4}=2\ln(\sqrt2+1).$$

## Exercise 7, list 3γ

The region of integration is described by

$$\begin{cases}y\leq x\\y\geq x-2\\y\geq 0\\y\leq 1\end{cases}\implies\begin{cases}0\leq x-y\leq 2\\0\leq y\leq 1\end{cases}$$

Put $$u=x-y$$ and $$v=y$$, so $$x=u+v$$ and $$y=v$$. The map

$$(x,y)=g(u,v)=(u+v,\ v)$$

is injective and continuously differentiable with $$\vert \det g'\vert =1\neq 0$$. The integral of the vector $$(x,y)$$ over the region is $$I=(I_x,I_y)$$ with

$$I_x=\int_0^1\int_0^2(u+v)\,du\,dv=\int_0^1(2+2v)\,dv=3,\qquad I_y=\int_0^1\int_0^2v\,du\,dv=1.$$

So $$I=(3,1)$$.

## Exercise 11(d), list 3γ

We use cylindrical coordinates $$(x,y,z)=g(r,\theta,z)=(r\cos\theta,\ r\sin\theta,\ z)$$, with $$\vert \det g'\vert =r>0$$ (it vanishes only on the axis, which has zero content). The region is given by $$a\leq z\leq b$$ and $$0\leq r^2\leq b^2-z^2$$. The integral of $$z$$ over it is

$$\int_{a}^{b}\int_{0}^{\sqrt{b^2-z^2}}\int_{0}^{2\pi}z\,r\,d\theta\,dr\,dz=2\pi\int_a^bz\,\dfrac{b^2-z^2}{2}\,dz=\dfrac{\pi\,(b^2-a^2)^2}{4}.$$

## Exercise 20, list 3γ

Put $$u=x-y+z$$, $$v=x+y-z$$ and $$w=z$$. Then

$$(x,y,z)=g(u,v,w)=\left(\dfrac{u+v}{2},\ \dfrac{v-u+2w}{2},\ w\right),$$

with $$g$$ continuously differentiable and injective, and $$\vert \det g'\vert =\dfrac12$$. In the new variables the integrand is $$\dfrac{e^u}{v}$$ and the region is $$0\leq u\leq 1$$, $$1\leq v\leq 2$$, $$0\leq w\leq 1$$, so

$$I=\int_0^1\int_1^2\int_0^1\dfrac{e^u}{2v}\,du\,dv\,dw=\dfrac{(e-1)\ln 2}{2}.$$

## Exercise 1(b), list 3δ

The mean value of $$f(x,y)=e^y\sqrt{x+e^y}$$ over $$R=[0,4]\times[0,1]$$ is

$$\bar f=\dfrac{\int_0^4\int_0^1e^y\sqrt{x+e^y}\,dy\,dx}{\int_0^4\int_0^11\,dy\,dx}=\dfrac{\int_0^4\left(\dfrac23(x+e)^{3/2}-\dfrac23(x+1)^{3/2}\right)dx}{4}=\dfrac{1-25\sqrt5-e^{5/2}+(4+e)^{5/2}}{15}.$$

## Exercise 4(g), list 3δ

The region of interest is the area between the cardioid $$r=2(1+\cos\theta)$$ and the circle $$r=2$$, outside the circle.

![The cardioid r = 2(1 + cos θ) and the circle r = 2](cardioid-and-circle.png)

By symmetry, the area is given by the following integral in polar coordinates ($$\vert \det g'\vert =r$$):

$$A=2\left(\int_0^{\pi/2}\int_0^{2(1+\cos\theta)}r\,dr\,d\theta-\int_0^{\pi/2}\int_0^2r\,dr\,d\theta\right)=2\left(2\left(2+\dfrac{3\pi}{4}\right)-\pi\right)=8+\pi.$$

## Exercise 5(f), list 3δ

The region is bounded by the curves $$y=x^3$$ and $$y=\sqrt{x}$$ for $$0\leq x\leq 1$$.

![The curves y = x³ and y = √x between (0,0) and (1,1)](curves-5f.jpg)

$$A=\int_0^1\int_{x^3}^{\sqrt{x}}1\,dy\,dx=\int_0^1\left(\sqrt{x}-x^3\right)dx=\dfrac23-\dfrac14=\dfrac{5}{12}.$$

## Exercise 2, list 3ε

We work in cylindrical coordinates. The function is $$f(r,\theta,z)=z\,r^2$$ on the region $$0\leq z\leq 1-r^2$$, $$0\leq r\leq 1$$. The mean value is

$$\bar f=\dfrac{\int_0^1\int_0^{1-r^2}\int_0^{2\pi}z\,r^2\cdot r\,d\theta\,dz\,dr}{\int_0^1\int_0^{1-r^2}\int_0^{2\pi}r\,d\theta\,dz\,dr}=\dfrac{\int_0^1\dfrac{r^3(1-r^2)^2}{2}\,dr}{\int_0^1r(1-r^2)\,dr}=\dfrac12\cdot\dfrac{\tfrac1{24}}{\tfrac14}=\dfrac{1}{12}.$$

## Exercise 3(b), list 3ε

We compute the volume of a ball of radius $$a$$ in spherical coordinates:

$$(x,y,z)=g(r,\theta,\phi)=(r\sin\theta\cos\phi,\ r\sin\theta\sin\phi,\ r\cos\theta),\qquad\vert \det g'\vert =r^2\sin\theta.$$

The map is continuously differentiable and injective, and $$\vert \det g'\vert $$ vanishes only for $$r=0$$ or $$\sin\theta=0$$, a set of measure zero. The region is $$0\leq r\leq a$$, $$0\leq\theta\leq\pi$$, $$0\leq\phi\leq 2\pi$$, so

$$V=\int_0^{2\pi}\int_0^{\pi}\int_0^a r^2\sin\theta\,dr\,d\theta\,d\phi=2\pi\cdot\dfrac{a^3}{3}\int_0^{\pi}\sin\theta\,d\theta=\dfrac{4\pi a^3}{3}.$$

## Exercise 21, list 3ε

The region is described by $$1\leq z\leq 2$$ and $$0\leq r\leq\sqrt{4-z^2}$$. In cylindrical coordinates $$\vert \det g'\vert =r$$, so

$$V=\int_1^2\int_0^{\sqrt{4-z^2}}\int_0^{2\pi}r\,d\theta\,dr\,dz=2\pi\int_1^2\dfrac{4-z^2}{2}\,dz=\dfrac{5\pi}{3}.$$
