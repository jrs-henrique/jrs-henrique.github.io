---
title: "Series 11"
description: "The Riemann integral on rectangles: integrability, Fubini, upper and lower sums (list 3α)."
date: 2022-11-03
order: 11
---

## Exercise 1

Here $$f$$ is defined on $$[0,1]\times[0,1]$$. It is constant on the points with $$x\in\left[0,\tfrac12\right)$$ (equal to $$0$$) and constant on the points with $$x\in\left(\tfrac12,1\right]$$ (equal to $$1$$). So $$f$$ is continuous everywhere except possibly at the points with $$x=\tfrac12$$. Let

$$B=\{(x,y): f\text{ is not continuous at }(x,y)\}\subset\left\{\left(\tfrac12,y\right):0\leq y\leq1\right\}.$$

$$B$$ is contained in a line segment, so it is closed and bounded, hence compact. It can be covered by rectangles of arbitrarily small total area (a segment has zero area), so $$B$$ has zero content and therefore zero measure. Since $$f$$ is bounded and its set of discontinuities has measure zero, $$f$$ is integrable on $$[0,1]\times[0,1]$$.

To compute the integral, note that the functions $$g_x(y)$$ (equal to $$0$$ or $$1$$ for fixed $$x$$) are integrable, so by Fubini's theorem

$$\int_{[0,1]\times[0,1]}f=\int_0^1\left(\int_0^{1/2}0\,dx\right)dy+\int_0^1\left(\int_{1/2}^1 1\,dx\right)dy=0+\dfrac12=\dfrac12.$$

## Exercise 3

Let $$f,g$$ be bounded on a rectangle $$A$$. For a partition $$P$$ of $$A$$ into subrectangles $$S$$, write

$$m_S(f)=\inf_{S}f,\qquad M_S(f)=\sup_{S}f,$$

$$L(f,P)=\sum_P v(S)\,m_S(f),\qquad U(f,P)=\sum_P v(S)\,M_S(f).$$

**(a)** Show that $$L(f+g,P)\geq L(f,P)+L(g,P)$$ and $$U(f+g,P)\leq U(f,P)+U(g,P)$$.

For every $$a\in S$$ we have $$f(a)\geq m_S(f)$$ and $$g(a)\geq m_S(g)$$, so $$(f+g)(a)\geq m_S(f)+m_S(g)$$. Taking the infimum over $$a\in S$$:

$$m_S(f+g)\geq m_S(f)+m_S(g).$$

Therefore

$$L(f+g,P)=\sum_P v(S)\,m_S(f+g)\geq\sum_P v(S)\big(m_S(f)+m_S(g)\big)=L(f,P)+L(g,P).$$

Similarly, $$(f+g)(a)\leq M_S(f)+M_S(g)$$ for every $$a\in S$$, so $$M_S(f+g)\leq M_S(f)+M_S(g)$$, and

$$U(f+g,P)\leq U(f,P)+U(g,P).$$

**(b)** Show that if $$f$$ and $$g$$ are integrable, then $$f+g$$ is integrable and $$\int_A(f+g)=\int_Af+\int_Ag$$.

Since $$f$$ and $$g$$ are integrable,

$$\sup_P L(f,P)=\inf_P U(f,P)=\int_Af,\qquad\sup_P L(g,P)=\inf_P U(g,P)=\int_Ag.$$

By (a),

$$\sup_P L(f+g,P)\geq\sup_P L(f,P)+\sup_P L(g,P)=\int_Af+\int_Ag=\inf_P U(f,P)+\inf_P U(g,P)\geq\inf_P U(f+g,P).$$

In particular $$\sup_P L(f+g,P)\geq\inf_P U(f+g,P)$$.

On the other hand, for any partitions $$P'$$ and $$P''$$ we have $$L(f+g,P')\leq U(f+g,P'')$$, which gives $$\sup_P L(f+g,P)\leq\inf_P U(f+g,P)$$. So the two are equal. Also $$f+g$$ is bounded, because $$f$$ and $$g$$ are. Hence $$f+g$$ is integrable, all the quantities in the chain above coincide, and

$$\int_A(f+g)=\int_Af+\int_Ag.$$

**(c)** Show that $$\int_A cf=c\int_Af$$ for every constant $$c$$.

*Case $$c=0$$.* Then $$m_S(cf)=M_S(cf)=0$$ and $$\int_A 0\cdot f=0=0\cdot\int_Af$$.

*Case $$c>0$$.* Then $$m_S(cf)=c\,m_S(f)$$, so

$$\int_A cf=\sup_P L(cf,P)=\sup_P\Big\{c\sum_P m_S(f)\,v(S)\Big\}=c\,\sup_P L(f,P)=c\int_Af.$$

*Case $$c<0$$.* Then $$m_S(cf)=c\,M_S(f)$$, so

$$\int_A cf=\sup_P L(cf,P)=\sup_P\Big\{c\sum_P M_S(f)\,v(S)\Big\}=c\,\inf_P U(f,P)=c\int_Af.$$

In the last two cases we used the properties of the supremum and infimum of bounded sets: $$\sup(cX)=c\sup X$$ for $$c>0$$ and $$\sup(cX)=c\inf X$$ for $$c<0$$.

## Exercise 7

Let $$A=[0,1]\times[0,1]$$ and let $$B$$ be the set of points where $$f$$ is not continuous. Here $$B=\mathbb{Q}^2\cap A$$.

$$B$$ is countable (its elements can be listed in a sequence), so it has measure zero. Since $$f$$ is also bounded on the closed rectangle $$A$$, $$f$$ is integrable on $$A$$. As $$f$$ is zero outside $$B$$,

$$\int_Af=\int_{A\setminus B}f=\int_{A\setminus B}0=0.$$

Here we used that the integral of the zero function is $$0$$, which is part (c) of the previous exercise with $$c=0$$.
