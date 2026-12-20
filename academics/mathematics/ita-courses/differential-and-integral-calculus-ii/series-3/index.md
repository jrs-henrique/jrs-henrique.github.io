---
title: "Series 3"
description: "Limits and continuity of functions of several variables (lists δ and ε)."
date: 2022-08-21
order: 3
---

## Exercise 1(h), list δ

Show that

$$\lim_{(x,y)\to(3,-1)} (x^2+y^2-4x+2y) = -4.$$

We must show that for every $$\varepsilon>0$$ there is $$\delta>0$$ such that

$$0<\Vert (x-3,\,y+1)\Vert <\delta \implies \vert x^2+y^2-4x+2y+4\vert <\varepsilon.$$

First note that

$$\vert x^2+y^2-4x+2y+4\vert  = \vert (x^2-4x+3)+(y^2+2y+1)\vert  = \vert (x-3)(x-1)+(y+1)^2\vert  \leq \vert x-3\vert \,\vert x-1\vert  + (y+1)^2. \tag{1}$$

From the hypothesis, $$\sqrt{(x-3)^2+(y+1)^2}<\delta$$, and since both squares are non-negative,

$$\vert x-3\vert <\delta \tag{2}$$

$$\vert y+1\vert <\delta \tag{3}$$

From (2), $$\vert x-1\vert  \leq \vert x-3\vert +2 < \delta+2$$ (4).

Using (2), (3) and (4) in (1):

$$\vert x^2+y^2-4x+2y+4\vert  < (\delta+2)\delta+\delta^2 = 2\delta(\delta+1).$$

Take $$\delta=\min\left(\dfrac{\varepsilon}{4},1\right)$$. Then $$\delta\leq 1$$ and $$\delta\leq\dfrac{\varepsilon}{4}$$, so

$$\vert x^2+y^2-4x+2y+4\vert  < 2\delta(\delta+1) \leq 2\delta(1+1) = 4\delta \leq 4\cdot\dfrac{\varepsilon}{4} = \varepsilon.$$

This proves the limit.

## Exercise 2(n), list δ

$$\lim_{(x,y,z)\to(0,0,0)} \dfrac{xy+xz+yz}{\sqrt{x^2+y^2+z^2}}$$

The limit theorems do not apply directly and the expression has no trivial simplification. The most common paths through the origin, such as $$\gamma(t)=(t,t,t)$$, give

$$\lim_{t\to 0} f\circ\gamma(t)=0,$$

where $$f(x,y,z)=\dfrac{xy+xz+yz}{\sqrt{x^2+y^2+z^2}}$$. This suggests that the limit exists and is zero. Let us prove it.

We want: for every $$\varepsilon>0$$ there is $$\delta>0$$ such that $$0<\sqrt{x^2+y^2+z^2}<\delta$$ implies $$\vert f(x,y,z)\vert <\varepsilon$$.

Note that

$$\vert x\vert \leq\sqrt{x^2+y^2+z^2}, \qquad \vert y\vert \leq\sqrt{x^2+y^2+z^2}, \qquad \vert z\vert \leq\sqrt{x^2+y^2+z^2}.$$

By the triangle inequality,

$$\left\vert \dfrac{xy+xz+yz}{\sqrt{x^2+y^2+z^2}}\right\vert  \leq \dfrac{\vert x\vert \vert y\vert }{\sqrt{x^2+y^2+z^2}}+\dfrac{\vert x\vert \vert z\vert }{\sqrt{x^2+y^2+z^2}}+\dfrac{\vert y\vert \vert z\vert }{\sqrt{x^2+y^2+z^2}}.$$

Using the three inequalities above, each term is at most $$\sqrt{x^2+y^2+z^2}$$, so

$$\vert f(x,y,z)\vert  \leq 3\sqrt{x^2+y^2+z^2} < 3\delta.$$

Taking $$\delta=\dfrac{\varepsilon}{3}$$ proves that the limit is $$0$$.

## Exercise 3(h), list δ

$$f(x,y)=\dfrac{x^9 y}{(x^6 + y^2)^2}$$

Take the paths $$\gamma_1(t)=(t,t^3)$$ and $$\gamma_2(t)=(t,-t^3)$$. Both pass through $$(0,0)$$ at $$t=0$$, and

$$\lim_{t\to 0} f\circ\gamma_1(t)=\lim_{t\to 0}\dfrac{t^9\,t^3}{(t^6+t^6)^2}=\dfrac{1}{4},$$

$$\lim_{t\to 0} f\circ\gamma_2(t)=\lim_{t\to 0}\dfrac{t^9\,(-t^3)}{(t^6+t^6)^2}=-\dfrac{1}{4}.$$

Two paths through $$(0,0)$$ give different limits, so $$\lim_{(x,y)\to(0,0)}f(x,y)$$ does not exist.

## Exercise 1(14), list ε

$$f(x,y)=\ln(x^2+y^2-9)-\ln(1-x^2-y^2)$$

The domain is

$$\operatorname{Dom} f=\{(x,y)\in\mathbb{R}^2 : x^2+y^2-9>0 \ \text{and}\ 1-x^2-y^2>0\}.$$

This is the intersection of $$\mathbb{R}^2\setminus \overline{B}((0,0);3)$$ with $$B((0,0);1)$$, which is empty. So $$\operatorname{Dom} f=\varnothing$$.

By definition, a function $$f:A\subset\mathbb{R}^n\to\mathbb{R}^m$$ is continuous at a point $$a\in A$$ if $$\lim_{x\to a}f(x)=f(a)$$. Here $$A=\varnothing$$, so there is no point $$a\in A$$ at which $$f$$ is continuous.

## Exercise 2(e), list ε

$$f(x,y)=\dfrac{x^3y^2}{x^6+y^4}$$

The discontinuity at $$(0,0)$$ is essential, because $$\lim_{(x,y)\to(0,0)}f(x,y)$$ does not exist. Take the paths $$\gamma_1(t)=(t^{2/3},t)$$ and $$\gamma_2(t)=(-t^{2/3},t)$$, both through $$(0,0)$$ at $$t=0$$:

$$\lim_{t\to 0} f\circ\gamma_1(t)=\lim_{t\to 0}\dfrac{(t^{2/3})^3\,t^2}{(t^{2/3})^6+t^4}=\dfrac{1}{2},$$

$$\lim_{t\to 0} f\circ\gamma_2(t)=\lim_{t\to 0}\dfrac{(-t^{2/3})^3\,t^2}{(-t^{2/3})^6+t^4}=-\dfrac{1}{2}.$$

The limits differ, so the limit at the origin does not exist and the discontinuity is essential.
