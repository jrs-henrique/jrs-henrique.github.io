---
title: "Series 8"
description: "Critical points, local and absolute extrema (list 2η)."
date: 2022-10-07
order: 8
---

## Exercise 1(d)

$$f(x,y)=x^4+y^4-2(x-y)^2.$$

A point is critical if and only if $$\nabla f(x,y)=(0,0)$$:

$$\big(4x^3-4(x-y),\ 4y^3+4(x-y)\big)=(0,0).$$

Adding the two equations gives $$x^3+y^3=0$$, so $$y=-x$$. Then $$x^3=x-y=2x$$, so $$x=0$$ or $$x=\pm\sqrt{2}$$. The critical points are

$$(0,0)\qquad\text{and}\qquad(\pm\sqrt{2},\mp\sqrt{2}).$$

The Hessian matrix is

$$Hf=\begin{pmatrix}12x^2-4&4\\4&12y^2-4\end{pmatrix}.$$

**At $$(\pm\sqrt{2},\mp\sqrt{2})$$:**

$$Hf=\begin{pmatrix}20&4\\4&20\end{pmatrix},\qquad\det Hf=384>0,\qquad 20>0.$$

So the associated quadratic form is positive definite, and these two points are local minima (with $$f=-8$$).

**At $$(0,0)$$:**

$$Hf(0,0)=\begin{pmatrix}-4&4\\4&-4\end{pmatrix},\qquad\det Hf(0,0)=0,$$

with eigenvalues $$0$$ and $$-8$$. The point is degenerate, so the Hessian is not enough to decide. Look at $$f$$ along two lines through the origin:

$$f(t,t)=2t^4>0=f(0,0)\qquad\text{for } t\neq 0,$$

$$f(t,-t)=2t^4-8t^2<0=f(0,0)\qquad\text{for small } t\neq 0.$$

In every neighbourhood of the origin $$f$$ takes values both above and below $$f(0,0)$$, so $$(0,0)$$ is a saddle point.

## Exercise 2(k)

$$f(x,y)=\sin x+\sin y,\qquad 0\leq x\leq\pi,\quad 0\leq y\leq\pi.$$

Every extremum is either a critical point or lies on the boundary of the domain. Interior critical points:

$$\nabla f=(\cos x,\cos y)=(0,0)\implies x=y=\dfrac{\pi}{2}.$$

$$Hf\left(\dfrac{\pi}{2},\dfrac{\pi}{2}\right)=\begin{pmatrix}-1&0\\0&-1\end{pmatrix}.$$

The determinant is $$1\neq 0$$ and the matrix is diagonal with negative eigenvalues, so the quadratic form is negative definite. Thus $$\left(\dfrac{\pi}{2},\dfrac{\pi}{2}\right)$$ is a local maximum, with $$f=2$$.

On the boundary:

$$f(0,y)=\sin y,\quad f(\pi,y)=\sin y,\quad f(x,0)=\sin x,\quad f(x,\pi)=\sin x,$$

all with values in $$[0,1]$$. The value $$0$$ is attained at the four corners, so $$(0,0)$$, $$(0,\pi)$$, $$(\pi,0)$$ and $$(\pi,\pi)$$ are minimum points.

## Exercise 3

$$f(x,y)=2x+4y-x^2y^4.$$

The gradient is $$\nabla f=(2-2xy^4,\ 4-4x^2y^3)$$. At a critical point, $$xy^4=1$$ and $$x^2y^3=1$$. Dividing the first equation by the second gives $$y=x$$, then $$x^5=1$$, so $$(1,1)$$ is the only critical point, and there $$(xy^3)^2=1$$.

The Hessian is

$$Hf=\begin{pmatrix}-2y^4&-8xy^3\\-8xy^3&-12x^2y^2\end{pmatrix}.$$

The first leading minor is $$-2y^4<0$$ and

$$\det Hf=24x^2y^6-64x^2y^6=-40\,(xy^3)^2=-40<0.$$

Since the determinant is negative, the quadratic form is indefinite (Sylvester's criterion), so $$(1,1)$$ is a saddle point. Therefore $$f$$ has no local extremum.

## Exercise 11

$$f(x,y)=x^2+4y^2-4xy+2,\qquad\nabla f=(2x-4y,\ 8y-4x).$$

$$\nabla f=(0,0)\iff x=2y$$, so the critical points are all the points of the line $$x=2y$$. The Hessian is

$$Hf=\begin{pmatrix}2&-4\\-4&8\end{pmatrix},\qquad\det Hf=0,$$

so every critical point is degenerate. But

$$f(x,y)=(x-2y)^2+2\geq 2=f(x_c,y_c)$$

for every $$(x,y)\in\mathbb{R}^2$$ and every critical point $$(x_c,y_c)$$ (with $$x_c=2y_c$$). So all the critical points are global minima.

## Exercise 41(b)

$$f(x,y)=xy,\qquad\nabla f=(y,x)=(0,0)\iff x=y=0.$$

The origin is the only critical point of $$f$$, and it does not belong to $$D$$. The set $$D$$ consists of the points $$\left(x,\pm\sqrt{x^2-1}\right)$$ with $$x$$ from $$1$$ to $$2$$. It is bounded and closed, hence compact, and $$f$$ is continuous, so absolute extrema exist. Since the only critical point is not in $$D$$, they lie on the boundary of $$D$$.

On $$D$$, $$f$$ equals

$$g(x)=x\sqrt{x^2-1}\qquad\text{or}\qquad h(x)=-x\sqrt{x^2-1}.$$

On $$[1,2]$$, $$g$$ is increasing and $$h$$ is decreasing. So the maximum is $$g(2)$$ and the minimum is $$h(2)$$:

$$g(2)=2\sqrt{3},\qquad h(2)=-2\sqrt{3}.$$
