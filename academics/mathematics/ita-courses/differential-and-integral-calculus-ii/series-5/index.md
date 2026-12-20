---
title: "Series 5"
description: "Partial derivatives, tangent lines, the mean value theorem and curve length (lists 2β and 2γ)."
date: 2022-09-03
order: 5
---

## Exercise 1(j), list 2β

$$f(r,s,t,u,v,w)=3r^2+st^2v-2tuv^2-tvw+3uw^2.$$

We want $$f_v$$. From the definition,

$$f_v=\lim_{h\to 0}\dfrac{f(r,s,t,u,v+h,w)-f(r,s,t,u,v,w)}{h}.$$

The numerator is

$$st^2h-2tu\big((v+h)^2-v^2\big)-twh = st^2h-2tu(h^2+2vh)-twh,$$

so

$$f_v=\lim_{h\to 0}\big(st^2-4tuv-tw-2tuh\big).$$

The term $$-2tuh$$ tends to $$0$$ as $$h\to 0$$. Therefore

$$f_v=st^2-4tuv-wt.$$

## Exercise 2(l), list 2β

$$f(r,\theta,\phi)=4r^2\sin\theta+5e^r\cos\theta\sin\phi-2\cos\phi.$$

Differentiating with respect to $$\theta$$ (the second variable):

$$f_2(r,\theta,\phi)=\dfrac{\partial f}{\partial\theta}=4r^2\cos\theta-5e^r\sin\theta\sin\phi.$$

## Exercise 18, list 2β

The surface is $$36x^2-9y^2+4z^2+36=0$$ and the plane is $$x=1$$. The intersection is described by

$$-9y^2+4z^2+72=0.$$

So

$$z=-\dfrac{\sqrt{9y^2-72}}{2}\qquad\text{and}\qquad y=\dfrac{\sqrt{4z^2+72}}{3}.$$

At the point $$(1,\sqrt{12},-3)$$ we have $$y>0$$ and $$z<0$$, so we use the branch $$z=-\tfrac12\sqrt{9y^2-72}$$.

The slope is the partial derivative of $$z$$ with respect to $$y$$ (only $$y$$ and $$z$$ vary):

$$\dfrac{\partial z}{\partial y}=-\dfrac{1}{2}\cdot\dfrac{1}{2}\cdot\dfrac{1}{\sqrt{9y^2-72}}\cdot 18y.$$

At $$(1,\sqrt{12},-3)$$:

$$\dfrac{\partial z}{\partial y}=-\dfrac{18\sqrt{12}}{4\sqrt{36}}=-\dfrac{3\sqrt{3}}{2}.$$

This is the tangent of the inclination angle $$\theta$$ of the tangent line with the $$y$$-axis:

$$\tan\theta=-\dfrac{3\sqrt{3}}{2}\implies\theta=\pi+\arctan\left(-\dfrac{3\sqrt{3}}{2}\right).$$

The acute angle between the tangent line and the $$y$$-axis is $$\arctan\dfrac{3\sqrt{3}}{2}$$.

## Exercise 24, list 2β

The present value is

$$V=100\,\dfrac{1-(1+i)^{-t}}{i}.$$

**(a)** We want $$\dfrac{\partial V}{\partial i}$$ at $$t=8$$.

$$\dfrac{\partial V}{\partial i}=100\,\dfrac{t(1+i)^{-t-1}\,i-\big(1-(1+i)^{-t}\big)}{i^2}.$$

With $$t=8$$:

$$\dfrac{\partial V}{\partial i}=100\,\dfrac{8i(1+i)^{-9}+(1+i)^{-8}-1}{i^2}.$$

**(b)** Use $$\dfrac{\Delta V}{\Delta i}\approx\dfrac{\partial V}{\partial i}(0.06;\,8)$$ with $$\Delta i=0.01$$:

$$\dfrac{\Delta V}{\Delta i}\approx 100\,\dfrac{8\cdot 0.06\,(1.06)^{-9}+(1.06)^{-8}-1}{0.06^2}\implies \Delta V\approx -\$24.58.$$

**(c)** We want $$\dfrac{\partial V}{\partial t}$$ at $$i=0.06$$.

$$\dfrac{\partial V}{\partial t}=\dfrac{100\ln(1+i)\,(1+i)^{-t}}{i}\ \Longrightarrow\ \dfrac{\partial V}{\partial t}=\dfrac{100\ln(1.06)\,(1.06)^{-t}}{0.06}.$$

**(d)** Use $$\dfrac{\Delta V}{\Delta t}\approx\dfrac{\partial V}{\partial t}(0.06;\,8)$$ with $$\Delta t=-1$$:

$$\Delta V\approx-\dfrac{100\ln(1.06)\,(1.06)^{-8}}{0.06}\approx-\$60.93.$$

## Exercise 1(k), list 2γ

$$f(x,y)=e^y\tan x,\qquad y\in[3,5],\quad x=\dfrac{\pi}{4}.$$

Since the partial derivative with respect to $$y$$ exists, the mean value theorem gives $$\xi\in(3,5)$$ with

$$f(x,5)-f(x,3)=2\,\dfrac{\partial f}{\partial y}(x,\xi).$$

Here $$\dfrac{\partial f}{\partial y}=e^y\tan x$$ and $$\tan\dfrac{\pi}{4}=1$$, so $$e^5-e^3=2e^\xi$$, that is

$$\xi=\ln\left(\dfrac{e^5-e^3}{2}\right).$$

## Exercise 2(j), list 2γ

For the curve $$\gamma(t)=\big(e^t\cos t,\ e^t\sin t,\ e^t\big)$$, $$t\in[0,1]$$:

$$\dfrac{d\gamma}{dt}=\big(e^t(\cos t-\sin t),\ e^t(\sin t+\cos t),\ e^t\big),\qquad \left\Vert \dfrac{d\gamma}{dt}\right\Vert =e^t\sqrt{3}.$$

The length of the curve is

$$\int_0^1\left\Vert \dfrac{d\gamma}{dt}\right\Vert dt=\int_0^1 e^t\sqrt{3}\,dt=\sqrt{3}\,(e-1).$$

## Exercise 54

The gas law $$PV=kT$$ gives $$P=\dfrac{kT}{V}$$, so

$$\dfrac{dP}{dt}=k\left(\dfrac{1}{V}\dfrac{dT}{dt}-\dfrac{T}{V^2}\dfrac{dV}{dt}\right).$$

Substituting $$k=5$$, $$V=80$$, $$T=75$$, $$\dfrac{dV}{dt}=3$$ and $$\dfrac{dT}{dt}=\dfrac{0.3}{60}=0.005$$:

$$\dfrac{dP}{dt}=5\left(\dfrac{0.005}{80}-\dfrac{75}{80^2}\cdot 3\right)=-\dfrac{1123}{6400}.$$
