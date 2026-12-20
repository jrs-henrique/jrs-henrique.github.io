---
title: "Series 10"
description: "Inverse and implicit function theorems, implicit differentiation (list 2ι)."
date: 2022-10-27
order: 10
---

## Exercise 3(b)

For $$f(x,y)=\big(e^x\cos y,\ e^x\sin y\big)$$ the derivative is

$$f'(x,y)=\begin{pmatrix}e^x\cos y&-e^x\sin y\\e^x\sin y&e^x\cos y\end{pmatrix}\implies\det f'(x,y)=e^{2x}(\cos^2y+\sin^2y)=e^{2x}>0\quad\forall (x,y)\in\mathbb{R}^2.$$

However, $$f(0,0)=f(0,2\pi)=(1,0)$$, so $$f$$ is not injective on the whole plane: there are $$a\neq b$$ in $$\mathbb{R}^2$$ with $$f(a)=f(b)$$.

## Exercise 15

$$f(x,y)=\ln(xy)-2xy+2.$$

1. $$f$$ is continuously differentiable in a neighbourhood of $$(1,1)$$. It is not defined on the axes, but we only need a neighbourhood of $$(1,1)$$.
2. $$f(1,1)=\ln 1-2+2=0$$.
3. $$f'(x,y)=\left(\dfrac1x-2y,\ \dfrac1y-2x\right)\implies f'(1,1)=(-1,-1)\neq(0,0)$$.

By the implicit function theorem, $$f(x,y)=0$$ defines $$y=g(x)$$ near $$(1,1)$$.

**First derivative.** Differentiate $$f(x,g(x))=0$$ with respect to $$x$$:

$$\dfrac{1}{x\,g(x)}\big(g(x)+x\,g'(x)\big)-2g(x)-2x\,g'(x)=0.$$

At $$(x,y)=(1,1)$$: $$1+g'(1)-2-2g'(1)=0\implies g'(1)=-1$$, that is $$y'(1)=-1$$.

**Second derivative.** Rewrite the equation above as

$$\dfrac1x+\dfrac{g'(x)}{g(x)}-2g(x)-2x\,g'(x)=0$$

and differentiate again:

$$-\dfrac{1}{x^2}+\dfrac{g''(x)g(x)-g'(x)^2}{g(x)^2}-2g'(x)-2g'(x)-2x\,g''(x)=0.$$

At $$x=1$$, with $$g(1)=1$$ and $$g'(1)=-1$$:

$$-1+\big(g''(1)-1\big)+2+2-2g''(1)=0\implies g''(1)=2,$$

that is $$y''(1)=2$$.

## Exercise 19(c)

$$F(x,y)=\dfrac{\sin(x+y)}{\cos(x-y)}.$$

First we check that $$F(x,y)=0$$ defines $$y=g(x)$$.

1. The domain is $$\{(x,y):\cos(x-y)\neq 0\}$$, that is $$x-y\neq\dfrac{2k+1}{2}\pi$$ for all $$k\in\mathbb{Z}$$. On this domain $$D$$, $$F$$ is continuously differentiable (a quotient of $$C^\infty$$ functions).

2. $$F(x,y)=0\implies\sin(x+y)=0\implies x+y=k\pi$$, $$k\in\mathbb{Z}$$, with $$x-y\neq\dfrac{2k+1}{2}\pi$$.

3. The derivative of $$F$$ is
$$F'(x,y)=\left(\dfrac{\cos(x+y)\cos(x-y)+\sin(x-y)\sin(x+y)}{\cos^2(x-y)},\ \dfrac{\cos(x+y)\cos(x-y)-\sin(x-y)\sin(x+y)}{\cos^2(x-y)}\right)=\left(\dfrac{\cos 2y}{\cos^2(x-y)},\ \dfrac{\cos 2x}{\cos^2(x-y)}\right).$$

$$F'$$ never vanishes on the zero set inside $$D$$. Suppose it did. Then $$2y=(2k_2+1)\dfrac{\pi}{2}$$ and $$2x=(2k_1+1)\dfrac{\pi}{2}$$, so $$x-y=(k_1-k_2)\dfrac{\pi}{2}$$. Since $$x+y=k\pi$$,

$$(2k_1+2k_2+2)\dfrac{\pi}{4}=k\pi\implies k_1+k_2=2k-1,$$

so $$k_1+k_2$$ is odd, and so is $$k_1-k_2$$. Hence $$x-y=(2k'+1)\dfrac{\pi}{2}$$ for some $$k'$$, which means $$(x,y)\notin D$$. This is a contradiction.

So $$F(x,y)=0$$ defines $$y=g(x)$$. To compute $$y'$$, differentiate $$F(x,y)=0$$ with respect to $$x$$:

$$\dfrac{\cos(x+y)(1+y')\cos(x-y)+\sin(x-y)(1-y')\sin(x+y)}{\cos^2(x-y)}=0\implies\cos 2y+y'\cos 2x=0.$$

Hence

$$y'(x)=-\dfrac{\cos 2y}{\cos 2x}=-\dfrac{\cos(2k\pi-2x)}{\cos 2x}=-1,$$

for $$x\neq\dfrac{\pi}{4}(2k+1)$$, $$k\in\mathbb{Z}$$. (If $$\cos 2x=0$$ then $$\cos 2y=0$$ too and the derivative would vanish, which cannot happen at any point of $$D$$, as shown in 3.)

## Exercise 20(d)

$$F$$ is $$C^\infty(\mathbb{R}^2)$$, $$F(1,0)=0$$ and $$\nabla F(1,0)=(3,-3)\neq(0,0)$$. By the implicit function theorem, $$F(x,y)=0$$ defines $$y=g(x)$$ near $$(1,0)$$.

Let $$\gamma(x)=(x,g(x))$$. Then $$F(\gamma(x))=0$$. By the chain rule, $$\nabla F(\gamma(x))\cdot\gamma'(x)=0$$. At $$x=1$$:

$$\nabla F(1,0)\cdot\gamma'(1)=(3,-3)\cdot(1,g'(1))=0\implies g'(1)=1\implies\gamma'(1)=(1,1).$$

The gradient is orthogonal to the level curve, so $$\gamma'(1)$$ is a direction vector of the tangent line at $$(1,0)$$. The tangent line is

$$r:\ (x,y)=(1,0)+\lambda(1,1),\qquad\lambda\in\mathbb{R}.$$

## Exercise 31

**(a)** Since $$x=x(u,v)$$ and $$y=y(u,v)$$ are defined implicitly, $$u$$ and $$v$$ are independent variables, so $$\dfrac{\partial v}{\partial u}=0$$. Differentiating $$v=xy$$ with respect to $$u$$:

$$0=\dfrac{\partial x}{\partial u}\,y+\dfrac{\partial y}{\partial u}\,x\implies\dfrac{\partial y}{\partial u}=-\dfrac{y}{x}\dfrac{\partial x}{\partial u}.$$

**(b)** By the chain rule and part (a):

$$\dfrac{\partial f}{\partial u}=\dfrac{\partial f}{\partial x}\dfrac{\partial x}{\partial u}+\dfrac{\partial f}{\partial y}\dfrac{\partial y}{\partial u}=\left(\dfrac{\partial f}{\partial x}-\dfrac{y}{x}\dfrac{\partial f}{\partial y}\right)\dfrac{\partial x}{\partial u}=0$$

by the hypothesis of the exercise. This means $$f$$ is constant along the curves where $$v$$ is constant.

## Exercise 35(b)

Since $$u=u(x,y)$$ and $$v=v(x,y)$$ are defined implicitly (functions of class $$C^\infty$$), $$x$$ and $$y$$ are independent variables. Differentiating both equations with respect to $$x$$ gives the system

$$\begin{cases}1-2u\,\dfrac{\partial u}{\partial x}+2v\,\dfrac{\partial v}{\partial x}=0\\[2mm]v\,\dfrac{\partial u}{\partial x}+u\,\dfrac{\partial v}{\partial x}=0\end{cases}$$

From the second equation, $$\dfrac{\partial v}{\partial x}=-\dfrac{v}{u}\dfrac{\partial u}{\partial x}$$. Substituting in the first:

$$1-2u\,\dfrac{\partial u}{\partial x}-\dfrac{2v^2}{u}\dfrac{\partial u}{\partial x}=0\implies\dfrac{\partial u}{\partial x}=\dfrac{u}{2(u^2+v^2)}.$$
