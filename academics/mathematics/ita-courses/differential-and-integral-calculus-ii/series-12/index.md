---
title: "Series 12"
description: "Differentiation under the integral sign and iterated integrals (list 3β)."
date: 2022-11-09
order: 12
---

## Exercise 8

Let $$F(y)=\int_a^b f(x,y)\,dx$$, where $$f$$ and $$\dfrac{\partial f}{\partial y}$$ are continuous. We show that

$$F'(y)=\int_a^b\dfrac{\partial f(x,y)}{\partial y}\,dx.$$

By the fundamental theorem of calculus,

$$\int_{y_0}^{y}\dfrac{\partial f(x,y)}{\partial y}\,dy=f(x,y)-f(x,y_0).$$

Define, for some $$y_0\in(c,d)$$,

$$G(y)=\int_{y_0}^{y}\int_a^b\dfrac{\partial f(x,y)}{\partial y}\,dx\,dy.$$

By the fundamental theorem of calculus, $$G'(y)=\int_a^b\dfrac{\partial f(x,y)}{\partial y}\,dx$$. Since $$\dfrac{\partial f}{\partial y}$$ is continuous, Fubini's theorem lets us swap the order of integration:

$$G(y)=\int_a^b\left(\int_{y_0}^{y}\dfrac{\partial f(x,y)}{\partial y}\,dy\right)dx=\int_a^b\big(f(x,y)-f(x,y_0)\big)dx=F(y)-F(y_0).$$

Hence $$G'(y)=F'(y)$$, that is

$$F'(y)=\int_a^b\dfrac{\partial f(x,y)}{\partial y}\,dx.$$

The result only depends on being able to apply Fubini's theorem, so the hypothesis can be relaxed: continuity of $$\dfrac{\partial f}{\partial y}$$ is not needed, it is enough that it be integrable.

## Exercise 13(b)

Compute the integral in both orders:

$$I_1=\int_1^4\int_0^{\pi/6}x\sin(xy)\,dy\,dx,\qquad I_2=\int_0^{\pi/6}\int_1^4x\sin(xy)\,dx\,dy.$$

The function $$x\sin(xy)$$ is $$C^\infty(\mathbb{R}^2)$$, hence continuous, so Fubini's theorem applies.

**First order.**

$$I_1=\int_1^4\Big[-\cos(xy)\Big]_{y=0}^{y=\pi/6}dx=\int_1^4\left(1-\cos\dfrac{\pi x}{6}\right)dx=\left[x-\dfrac{6}{\pi}\sin\dfrac{\pi x}{6}\right]_1^4=3-\dfrac{6}{\pi}\left(\sin\dfrac{2\pi}{3}-\sin\dfrac{\pi}{6}\right).$$

**Second order.**

$$I_2=\int_0^{\pi/6}\left[\dfrac{\sin(xy)-xy\cos(xy)}{y^2}\right]_{x=1}^{x=4}dy=\int_0^{\pi/6}\left(\dfrac{\sin 4y-4y\cos 4y}{y^2}-\dfrac{\sin y-y\cos y}{y^2}\right)dy=\left[-\dfrac{\sin 4y}{y}+\dfrac{\sin y}{y}\right]_0^{\pi/6}.$$

At $$y=\pi/6$$ this is $$-\dfrac{6}{\pi}\sin\dfrac{2\pi}{3}+\dfrac{6}{\pi}\sin\dfrac{\pi}{6}$$. As $$y\to 0$$ it tends to $$-4+1=-3$$. Therefore

$$I_2=-\dfrac{6}{\pi}\sin\dfrac{2\pi}{3}+\dfrac{6}{\pi}\sin\dfrac{\pi}{6}+3=I_1.$$

Both orders give the same value, $$3-\dfrac{3(\sqrt{3}-1)}{\pi}\approx 2.301$$, but one order can take much longer to solve than the other.

## Exercise 15(a)

$$D=\{(x,y):x\in[0,3],\ y\in[-2,0]\},\qquad f(x,y)=3x-2y+1.$$

$$f$$ is continuous, so Fubini's theorem applies:

$$\int_0^3\left(\int_{-2}^0(3x-2y+1)\,dy\right)dx=\int_0^3\Big[3xy-y^2+y\Big]_{-2}^0dx=\int_0^3(6x+6)\,dx=\Big[3x^2+6x\Big]_0^3=45.$$

## Exercise 15(l)

$$D=\left\{(x,y):x\in\left[-\dfrac{\pi}{2},\dfrac{\pi}{2}\right],\ y\in[0,\cos x]\right\},\qquad f(x,y)=x+y.$$

By Fubini's theorem:

$$\int_{-\pi/2}^{\pi/2}\left(\int_0^{\cos x}(x+y)\,dy\right)dx=\int_{-\pi/2}^{\pi/2}\left(x\cos x+\dfrac{\cos^2x}{2}\right)dx.$$

An antiderivative is $$x\sin x+\cos x+\dfrac{\sin 2x}{8}+\dfrac{x}{4}$$, so the integral is

$$\Big[x\sin x+\cos x+\dfrac{\sin 2x}{8}+\dfrac{x}{4}\Big]_{-\pi/2}^{\pi/2}=\dfrac{\pi}{4}.$$

## Exercise 17(b)

The region of integration, given the limits, is the following.

![Region under the curve y = √x for 0 ≤ x ≤ 9](region-17b.png)

The function is continuous on the region, so by Fubini's theorem:

$$\int_0^9\int_0^{\sqrt{x}}y\cos(x^2)\,dy\,dx=\int_0^9\dfrac{2x\cos(x^2)}{4}\,dx=\dfrac{\sin 81}{4}-\dfrac{\sin 0}{4}=\dfrac{\sin 81}{4}.$$

## Exercise 18(d)

$$\int_{-1}^1\int_1^{e^x}\dfrac{x}{y}\,dy\,dx$$

The function $$\dfrac{x}{y}$$ is continuous wherever $$y\neq 0$$. Since $$e^x>0$$, $$y$$ never reaches $$0$$ on the region, so by Fubini's theorem

$$\int_{-1}^1\left(\int_1^{e^x}\dfrac{x}{y}\,dy\right)dx=\int_{-1}^1x\ln(e^x)\,dx=\int_{-1}^1x^2\,dx=\dfrac{2}{3}.$$

## Exercise 18(q)

$$\int_0^2\int_0^{\sqrt{4-y^2}}\int_0^{2-y}z\,dx\,dz\,dy$$

The function $$z$$ is continuous, so by Fubini's theorem we integrate first in $$x$$, then in $$z$$:

$$\int_0^2\int_0^{\sqrt{4-y^2}}z(2-y)\,dz\,dy=\int_0^2\dfrac{4-y^2}{2}(2-y)\,dy.$$

Put $$u=2-y$$. Then $$4-y^2=u(4-u)$$ and

$$\int_0^2\dfrac{4-y^2}{2}(2-y)\,dy=\dfrac12\int_0^2u^2(4-u)\,du=\dfrac12\left(4\cdot\dfrac83-4\right)=\dfrac{10}{3}.$$

## Exercise 18(y)

$$\int_0^{\pi/2}\int_{\pi/6}^{\pi/2}\int_0^2\rho^3\sin\phi\cos\phi\,d\rho\,d\phi\,d\theta$$

The integrand is continuous, so by Fubini's theorem

$$\int_0^2\rho^3\sin\phi\cos\phi\,d\rho=4\sin\phi\cos\phi=2\sin 2\phi,$$

and

$$\int_0^{\pi/2}\int_{\pi/6}^{\pi/2}2\sin 2\phi\,d\phi\,d\theta=\int_0^{\pi/2}\Big[-\cos 2\phi\Big]_{\pi/6}^{\pi/2}d\theta=\int_0^{\pi/2}\left(1+\dfrac12\right)d\theta=\dfrac{3\pi}{4}.$$

## Exercise 22(c)

The region of integration is bounded by the lines $$y=0$$, $$x=1$$ and $$y=x$$. Since $$e^{x^2}$$ is continuous, we can reverse the order of integration:

$$\int_0^1\int_y^1e^{x^2}\,dx\,dy=\int_0^1\int_0^xe^{x^2}\,dy\,dx=\int_0^1xe^{x^2}\,dx=\left[\dfrac{e^{x^2}}{2}\right]_0^1=\dfrac{e-1}{2}.$$

## Exercise 22(f)

$$\iint_D\big(x^2\tan x+y^3+4\big)\,dA,\qquad D\text{ the disk }x^2+y^2\leq 2.$$

We integrate over the disk with $$-\sqrt{2}\leq x\leq\sqrt{2}$$, $$\vert y\vert \leq\sqrt{2-x^2}$$, and split the integral into three:

$$=2\int_{-\sqrt2}^{\sqrt2}x^2\sqrt{2-x^2}\,\tan x\,dx+\int_{-\sqrt2}^{\sqrt2}0\,dx+\int_{-\sqrt2}^{\sqrt2}8\sqrt{2-x^2}\,dx.$$

The first integrand is odd in $$x$$, so the first integral is $$0$$ (the integral of an odd function over $$[-a,a]$$ is zero). The second is $$0$$ as well. For the last integral substitute $$x=\sqrt2\sin\theta$$:

$$\int_{-\sqrt2}^{\sqrt2}8\sqrt{2-x^2}\,dx=8\int_{-\pi/2}^{\pi/2}2\cos^2\theta\,d\theta=16\int_{-\pi/2}^{\pi/2}\dfrac{\cos 2\theta+1}{2}\,d\theta=8\pi.$$
