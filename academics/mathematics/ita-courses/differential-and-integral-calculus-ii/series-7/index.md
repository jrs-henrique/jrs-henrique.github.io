---
title: "Series 7"
description: "Taylor's formula for functions of two variables (list 2ζ)."
date: 2022-10-03
order: 7
---

## Exercise 1

Let $$f(x,y)=e^{x+5y}$$ and let $$P_1$$ be its Taylor polynomial of order 1 at $$(0,0)$$.

**(a)** Show that $$\vert e^{x+5y}-P_1(x,y)\vert <\dfrac{3}{2}(x+5y)^2$$ whenever $$x+5y<1$$.

By Taylor's formula,

$$\vert e^{x+5y}-P_1(x,y)\vert =\vert R_2(x,y)\vert =\left\vert \dfrac{f_{xx}(\xi)x^2+f_{yy}(\xi)y^2+2f_{xy}(\xi)xy}{2}\right\vert ,$$

where $$\xi=(a,b)$$ lies in the interior of the segment with endpoints $$(0,0)$$ and $$(x,y)$$. The partial derivatives are

$$f_{xx}=e^{x+5y},\qquad f_{yy}=25\,e^{x+5y},\qquad f_{xy}=5\,e^{x+5y}.$$

So

$$\vert R_2(x,y)\vert =\dfrac{e^{a+5b}}{2}\,\big\vert x^2+25y^2+10xy\big\vert =\dfrac{e^{a+5b}}{2}\,(x+5y)^2.$$

Now $$a+5b<1$$. Indeed, $$(0,0)$$ and $$(x,y)$$ both belong to the convex region $$x+5y<1$$, so the whole segment between them does, and $$\xi$$ in particular. Therefore $$e^{a+5b}<e<3$$ and

$$\vert e^{x+5y}-P_1(x,y)\vert =\dfrac{e^{a+5b}}{2}(x+5y)^2<\dfrac{3}{2}(x+5y)^2.\qquad\blacksquare$$

**(b)** Bound the error at $$(0.01,\,0.01)$$.

With the notation of (a), $$R_2(x,y)=\dfrac{e^{a+5b}}{2}(x+5y)^2$$. For $$\xi$$ in the interior of the segment from $$(0,0)$$ to $$(0.01,0.01)$$ we have $$0<a<0.01$$ and $$0<b<0.01$$, so

$$0<a+5b<0.01+5\cdot 0.01=0.06\implies 1<e^{a+5b}<e^{0.06}.$$

Hence, for $$x=y=0.01$$:

$$\dfrac{1}{2}(0.06)^2<R_2(0.01,0.01)<\dfrac{e^{0.06}}{2}(0.06)^2.$$

## Exercise 3(n)

$$f(x,y)=\sin(xy),\quad\text{Taylor polynomial of order 2 at }(1,\pi).$$

$$P_2(x,y)=f+f_x(x-1)+f_y(y-\pi)+\dfrac{1}{2}\Big(f_{xx}(x-1)^2+2f_{xy}(x-1)(y-\pi)+f_{yy}(y-\pi)^2\Big),$$

with every derivative evaluated at $$(1,\pi)$$:

$$f(1,\pi)=\sin\pi=0$$

$$f_x=y\cos(xy)\implies f_x(1,\pi)=\pi\cos\pi=-\pi$$

$$f_y=x\cos(xy)\implies f_y(1,\pi)=\cos\pi=-1$$

$$f_{xx}=-y^2\sin(xy)\implies f_{xx}(1,\pi)=0$$

$$f_{xy}=\cos(xy)-xy\sin(xy)\implies f_{xy}(1,\pi)=\cos\pi-\pi\sin\pi=-1$$

$$f_{yy}=-x^2\sin(xy)\implies f_{yy}(1,\pi)=0$$

Substituting:

$$P_2(x,y)=-\pi(x-1)-(y-\pi)-(x-1)(y-\pi)=\pi-xy.$$

## Exercise 3(s)

$$f(x,y)=\sin x\cos y,\quad\text{Taylor polynomial of order 2 at }\left(\dfrac{\pi}{2},\pi\right).$$

With every derivative evaluated at $$\left(\tfrac{\pi}{2},\pi\right)$$:

$$f=\sin\tfrac{\pi}{2}\cos\pi=-1,\qquad f_x=\cos x\cos y=0,\qquad f_y=-\sin x\sin y=0,$$

$$f_{xx}=-\sin x\cos y=1,\qquad f_{xy}=-\cos x\sin y=0,\qquad f_{yy}=-\sin x\cos y=1.$$

Substituting:

$$P_2(x,y)=-1+\dfrac{1}{2}\left(x-\dfrac{\pi}{2}\right)^2+\dfrac{1}{2}(y-\pi)^2.$$

## Exercise 5

$$f(x,y)=x^3+2x^2y+3y^3+x-y.$$

What is asked for is the Taylor polynomial $$P_3$$ at $$(1,1)$$. Since $$f$$ is a polynomial of degree 3, the remainder involves only fourth-order derivatives, which vanish, so $$P_3=f$$. The derivatives at $$(1,1)$$ are:

$$f(1,1)=6,\qquad f_x=3x^2+4xy+1\implies f_x(1,1)=8,\qquad f_y=2x^2+9y^2-1\implies f_y(1,1)=10,$$

$$f_{xx}=6x+4y\implies 10,\qquad f_{xy}=4x\implies 4,\qquad f_{yy}=18y\implies 18,$$

$$f_{xxx}=6,\qquad f_{xxy}=4,\qquad f_{xyy}=0,\qquad f_{yyy}=18.$$

The Taylor polynomial is

$$P_3=f+f_x(x-1)+f_y(y-1)+\dfrac12\Big(f_{xx}(x-1)^2+2f_{xy}(x-1)(y-1)+f_{yy}(y-1)^2\Big)$$

$$\qquad+\dfrac16\Big(f_{xxx}(x-1)^3+3f_{xxy}(x-1)^2(y-1)+3f_{xyy}(x-1)(y-1)^2+f_{yyy}(y-1)^3\Big).$$

Substituting the values:

$$P_3(x,y)=6+8(x-1)+10(y-1)+5(x-1)^2+4(x-1)(y-1)+9(y-1)^2$$

$$\qquad+(x-1)^3+2(x-1)^2(y-1)+3(y-1)^3=x^3+2x^2y+3y^3+x-y=f(x,y).$$

## Exercise 6(c)

For $$f(x,y)=\sin(xy)$$, the Taylor polynomial of order 3 at the origin uses the derivatives at $$(0,0)$$:

$$f(0,0)=0,\qquad f_x=y\cos(xy)\implies 0,\qquad f_y=x\cos(xy)\implies 0,$$

$$f_{xx}=-y^2\sin(xy)\implies 0,\qquad f_{yy}=-x^2\sin(xy)\implies 0,\qquad f_{xy}=\cos(xy)-xy\sin(xy)\implies 1,$$

$$f_{xxx}=-y^3\cos(xy)\implies 0,\qquad f_{yyy}=-x^3\cos(xy)\implies 0,$$

$$f_{xxy}=-2y\sin(xy)-xy^2\cos(xy)\implies 0,\qquad f_{xyy}=-2x\sin(xy)-x^2y\cos(xy)\implies 0.$$

The only nonzero term is the one with $$f_{xy}$$, so

$$P_3(x,y)=\dfrac12\cdot 2f_{xy}(0,0)\,xy=xy.$$

This agrees with $$\sin(xy)=xy-\dfrac{(xy)^3}{6}+\cdots$$, whose terms of degree at most 3 reduce to $$xy$$.
