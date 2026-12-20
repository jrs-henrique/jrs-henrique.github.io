---
title: "Series 4"
description: "Differentiability of functions of several variables (list 2α)."
date: 2022-08-26
order: 4
---

## Exercise 1

Claim: if $$f:A\subset\mathbb{R}^n\to\mathbb{R}^m$$ is differentiable at $$a\in A$$, then $$f$$ is continuous at $$a$$.

By hypothesis there is a linear map $$\lambda:\mathbb{R}^n\to\mathbb{R}^m$$ such that

$$\lim_{h\to 0}\dfrac{\Vert f(a+h)-f(a)-\lambda(h)\Vert }{\Vert h\Vert }=0.$$

Multiply by $$\lim_{h\to 0}\Vert h\Vert =0$$. (Given $$\varepsilon>0$$, taking $$\delta=\varepsilon$$ gives $$0<\Vert h\Vert <\delta\implies \big\vert \,\Vert h\Vert -0\,\big\vert <\varepsilon$$.) Since the limit of a product is the product of the limits,

$$\lim_{h\to 0}\Vert h\Vert \cdot\lim_{h\to 0}\dfrac{\Vert f(a+h)-f(a)-\lambda(h)\Vert }{\Vert h\Vert }=0\cdot 0=0,$$

so

$$\lim_{h\to 0}\Vert f(a+h)-f(a)-\lambda(h)\Vert =0 \implies \lim_{h\to 0}\big[f(a+h)-f(a)-\lambda(h)\big]=0.$$

Now write $$h=tx$$ with $$t\in\mathbb{R}$$ and $$x\in\mathbb{R}^n$$. Since $$\lambda$$ is linear,

$$\lim_{h\to 0}\lambda(h)=\lim_{t\to 0}\lambda(tx)=\lim_{t\to 0}t\lambda(x)=0.$$

Therefore $$\lim_{h\to 0}\big[f(a+h)-f(a)\big]$$ exists and equals $$0$$. Setting $$y=a+h$$, we get $$\lim_{y\to a}f(y)=f(a)$$, which means $$f$$ is continuous at $$a$$.

## Exercise 6

$$f:\mathbb{R}^2\to\mathbb{R},\qquad f(x,y)=\sqrt{\vert xy\vert }.$$

Show that $$f$$ is not differentiable at $$(0,0)$$.

Suppose it were. Then there is a linear map $$\lambda(h,k)=ah+bk$$, with $$a,b\in\mathbb{R}$$ unique, such that

$$\lim_{(h,k)\to(0,0)}\dfrac{\big\vert \sqrt{\vert hk\vert }-\lambda(h,k)\big\vert }{\Vert (h,k)\Vert }=0.$$

Since the limit exists and is zero, it must be zero along every path. Take, for $$t>0$$,

$$\gamma_1(t)=(t,t),\quad \gamma_2(t)=(t,-t),\quad \gamma_3(t)=(-t,t),\quad \gamma_4(t)=(-t,-t).$$

Along $$\gamma_1$$:

$$\lim_{t\to 0^+}\dfrac{\vert t-at-bt\vert }{t\sqrt{2}}=0 \implies 1-a-b=0.$$

Along $$\gamma_2$$:

$$\lim_{t\to 0^+}\dfrac{\vert t-at+bt\vert }{t\sqrt{2}}=0 \implies 1-a+b=0.$$

These two equations give $$a=1$$ and $$b=0$$. Along $$\gamma_3$$:

$$\lim_{t\to 0^+}\dfrac{\vert t+at-bt\vert }{t\sqrt{2}}=0 \implies 1+a-b=0 \implies 2=0,$$

which is absurd. So no linear map makes the limit zero, and $$f$$ is not differentiable at $$(0,0)$$.

## Exercise 8

Let $$f:\mathbb{R}\to\mathbb{R}^2$$ with components $$f^1,f^2$$. Claim: $$f$$ is differentiable at $$a$$ if and only if $$f^1$$ and $$f^2$$ are, and in that case

$$f'(a)=\begin{bmatrix}(f^1)'(a)\\ (f^2)'(a)\end{bmatrix}.$$

**($$\Rightarrow$$)** Let $$\pi^i:\mathbb{R}^2\to\mathbb{R}$$, $$\pi^i(x^1,x^2)=x^i$$. Then $$f^i=\pi^i\circ f$$. By the chain rule,

$$(\pi^i\circ f)'(a)=(\pi^i)'(f(a))\cdot f'(a)=\pi^i f'(a),$$

because $$\pi^i$$ is linear. So each $$f^i$$ is differentiable and its derivative is the $$i$$-th component of $$f'(a)$$.

**($$\Leftarrow$$)** Suppose $$f^1$$ and $$f^2$$ are differentiable at $$a$$. Then

$$\Vert f(a+h)-f(a)-f'(a)h\Vert  \leq \big\vert f^1(a+h)-f^1(a)-(f^1)'(a)h\big\vert  + \big\vert f^2(a+h)-f^2(a)-(f^2)'(a)h\big\vert .$$

Dividing by $$\vert h\vert $$ and letting $$h\to 0$$, both terms on the right tend to $$0$$, so

$$\lim_{h\to 0}\dfrac{\Vert f(a+h)-f(a)-f'(a)h\Vert }{\vert h\vert }=0,$$

and $$f$$ is differentiable at $$a$$.

## Exercise 7

Suppose $$\vert f(x)\vert \leq\Vert x\Vert ^2$$ for all $$x$$ near $$0$$. Then $$\vert f(0)\vert \leq 0$$, so $$f(0)=0$$.

For $$f$$ to be differentiable at the origin there must be a linear map $$\lambda:\mathbb{R}^n\to\mathbb{R}$$ with

$$\lim_{h\to 0}\dfrac{\vert f(h)-f(0)-\lambda(h)\vert }{\Vert h\Vert }=0.$$

Take $$\lambda=0$$. Then

$$\lim_{h\to 0}\dfrac{\vert f(h)\vert }{\Vert h\Vert }\leq\lim_{h\to 0}\dfrac{\Vert h\Vert ^2}{\Vert h\Vert }=0.$$

So $$f$$ is differentiable at $$0$$ with $$f'(0)=0$$.

## Exercise 16

Let $$f$$ be invertible, with $$f$$ and $$f^{-1}$$ differentiable. For $$a\in\mathbb{R}^n$$ define $$g=f\circ f^{-1}$$, so $$g(a)=a$$.

By the chain rule,

$$g'(a)=f'\big(f^{-1}(a)\big)\cdot (f^{-1})'(a).$$

On the other hand $$g$$ is the identity, so $$g'(a)=I$$. Indeed,

$$\lim_{h\to 0}\dfrac{\Vert g(a+h)-g(a)-Ih\Vert }{\Vert h\Vert }=\lim_{h\to 0}\dfrac{\Vert a+h-a-h\Vert }{\Vert h\Vert }=0.$$

Hence $$f'\big(f^{-1}(a)\big)\cdot (f^{-1})'(a)=I$$. Multiplying on the left by $$\big[f'(f^{-1}(a))\big]^{-1}$$:

$$(f^{-1})'(a)=\big[f'\big(f^{-1}(a)\big)\big]^{-1}.$$
