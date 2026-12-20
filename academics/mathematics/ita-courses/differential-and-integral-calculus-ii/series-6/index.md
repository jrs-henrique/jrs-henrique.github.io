---
title: "Series 6"
description: "Second-order partial derivatives, directional derivatives and tangent planes (lists 2δ and 2ε)."
date: 2022-09-10
order: 6
---

## Exercise 2(c), list 2δ

The function is given, for $$xy\neq 0$$, by $$f(x,y)=x^2\tan^{-1}\dfrac{y}{x}-y^2\tan^{-1}\dfrac{x}{y}$$, and $$f=0$$ when $$xy=0$$. We compute the mixed second derivatives at the origin.

If they exist, they are given by

$$f_{12}(0,0)=\lim_{h\to 0}\dfrac{f_1(0,h)-f_1(0,0)}{h},\qquad f_{21}(0,0)=\lim_{h\to 0}\dfrac{f_2(h,0)-f_2(0,0)}{h}.$$

So we first need the first-order partial derivatives:

$$f_1(0,y)=\lim_{h\to 0}\dfrac{f(h,y)-f(0,y)}{h}=\lim_{h\to 0}\left(h\tan^{-1}\dfrac{y}{h}-\dfrac{y^2}{h}\tan^{-1}\dfrac{h}{y}\right).$$

Since $$\tan^{-1}$$ is bounded, $$\vert \tan^{-1}x\vert \leq\dfrac{\pi}{2}$$, we have $$\lim_{h\to 0}h\tan^{-1}\dfrac{y}{h}=0$$. Hence

$$f_1(0,y)=\lim_{h\to 0}\left(-\dfrac{y^2}{h}\tan^{-1}\dfrac{h}{y}\right).$$

Put $$\theta=\tan^{-1}\dfrac{h}{y}$$, so $$\tan\theta=\dfrac{h}{y}$$ and $$\theta\to 0$$ as $$h\to 0$$:

$$f_1(0,y)=\lim_{\theta\to 0}\left(-\dfrac{y\,\theta}{\tan\theta}\right)=-y\lim_{\theta\to 0}\dfrac{\theta}{\tan\theta}=-y.$$

Also $$f_1(0,0)=\lim_{h\to 0}\dfrac{f(h,0)-f(0,0)}{h}=0$$. Therefore

$$f_{12}(0,0)=\lim_{h\to 0}\dfrac{f_1(0,h)-f_1(0,0)}{h}=\lim_{h\to 0}\dfrac{-h-0}{h}=-1.$$

In the same way,

$$f_2(x,0)=x,\qquad f_2(0,0)=0,\qquad f_{21}(0,0)=\lim_{h\to 0}\dfrac{f_2(h,0)-f_2(0,0)}{h}=1.$$

Thus $$f_{12}(0,0)=-1\neq 1=f_{21}(0,0)$$: both mixed derivatives exist at the origin, but they are different.

## Exercise 3(i), list 2δ

$$f(x,y)=e^x\cos y+\tan^{-1}(x)\,\ln y.$$

$$D_{11}f=D_1\left(e^x\cos y+\dfrac{\ln y}{1+x^2}\right)=e^x\cos y-\dfrac{2x\ln y}{(1+x^2)^2}$$

$$D_{22}f=D_2\left(-e^x\sin y+\dfrac{\tan^{-1}x}{y}\right)=-e^x\cos y-\dfrac{\tan^{-1}x}{y^2}$$

$$D_{12}f=D_2\left(e^x\cos y+\dfrac{\ln y}{1+x^2}\right)=-e^x\sin y+\dfrac{1}{y(1+x^2)}$$

$$D_{21}f=D_1\left(-e^x\sin y+\dfrac{\tan^{-1}x}{y}\right)=-e^x\sin y+\dfrac{1}{y(1+x^2)}$$

So $$D_{12}f(x,y)=D_{21}f(x,y)$$.

## Exercise 4(g), list 2δ

$$g(r,s,t)=\ln(r^2+4s^2-5t^2).$$

Write $$Q=r^2+4s^2-5t^2$$. Then $$g_1=\dfrac{2r}{Q}$$.

$$g_{132}=\dfrac{\partial}{\partial s}\dfrac{\partial}{\partial t}\left(\dfrac{2r}{Q}\right)=\dfrac{\partial}{\partial s}\left(\dfrac{20rt}{Q^2}\right)=\dfrac{-2\cdot 20rt\cdot 8s}{Q^3}=\dfrac{-320\,rst}{(r^2+4s^2-5t^2)^3}$$

$$g_{122}=\dfrac{\partial}{\partial s}\dfrac{\partial}{\partial s}\left(\dfrac{2r}{Q}\right)=\dfrac{\partial}{\partial s}\left(\dfrac{-16rs}{Q^2}\right)=-\dfrac{16r}{Q^2}+\dfrac{256\,rs^2}{Q^3}$$

## Exercise 15(c), list 2ε

Take $$f(x,y,z)=x-2y+z^2$$, the points $$P=(3,1,-2)$$ and $$Q=(10,7,4)$$.

$$\overrightarrow{PQ}=Q-P=(7,6,6),\qquad \vec u=\dfrac{(7,6,6)}{\Vert (7,6,6)\Vert }=\dfrac{(7,6,6)}{11}.$$

The gradient is $$\nabla f=(1,-2,2z)$$, so $$\nabla f(P)=(1,-2,-4)$$. The directional derivative is the inner product

$$D_{\vec u}f=\langle\vec u,\nabla f\rangle=\dfrac{1}{11}\langle(7,6,6),(1,-2,-4)\rangle=-\dfrac{29}{11}.$$

The direction of maximum rate of change at $$P$$ is that of the gradient. Take $$\vec n=\dfrac{(1,-2,-4)}{\Vert (1,-2,-4)\Vert }$$:

$$D_{\vec n}f=\langle\vec n,\nabla f\rangle=\Vert (1,-2,-4)\Vert =\sqrt{21}.$$

## Exercise 32(h), list 2ε

The surface is $$z=\sqrt{x}+\sqrt{y}$$ at $$p=(1,1,2)$$. Write it as $$f(x,y,z)=\sqrt{x}+\sqrt{y}-z=0$$. The tangent plane has normal vector $$\nabla f(p)$$:

$$\nabla f=\left(\dfrac{1}{2\sqrt{x}},\dfrac{1}{2\sqrt{y}},-1\right)\implies\nabla f(p)=\left(\dfrac12,\dfrac12,-1\right).$$

A point $$a=(x,y,z)$$ lies in the plane when

$$\langle a-p,\nabla f(p)\rangle=0\iff\dfrac{x-1}{2}+\dfrac{y-1}{2}-(z-2)=0\iff x+y-2z+2=0.$$

This is the tangent plane at $$p$$. The normal line passes through $$p$$ with direction vector $$\nabla f(p)$$. In symmetric form:

$$\dfrac{x-1}{\tfrac12}=\dfrac{y-1}{\tfrac12}=\dfrac{z-2}{-1}.$$
