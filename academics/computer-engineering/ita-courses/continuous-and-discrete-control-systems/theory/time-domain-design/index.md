---
title: "Second-order systems and time-domain design"
description: "Overshoot, rise time, pole placement, PI/PD design with prefilter, stability and steady-state error."
order: 2
layout: theory
kicker: "Theory · 2"
---

Most of the designs in the course reduce the closed loop to the standard second-order system and then choose the gains to place its poles. Applied in [Problem sets 5–6](../../problem-sets/) and in Labs [3](../../labs/lab-3-speed-servo/) and [4](../../labs/lab-4-multicopter/).

## The standard second-order system

$$G(s) = \frac{\omega_n^2}{s^2 + 2\xi\omega_n s + \omega_n^2}, \qquad p_{1,2} = -\sigma \pm j\omega_d, \quad \sigma = \xi\omega_n, \quad \omega_d = \omega_n\sqrt{1-\xi^2}.$$

For $$0<\xi<1$$ the unit step response is $$y(t) = 1 - \dfrac{e^{-\sigma t}}{\sqrt{1-\xi^2}}\sin(\omega_d t + \arccos\xi)$$. It first reaches 1 when $$\omega_d t + \arccos\xi = \pi$$ and has its peak at $$\omega_d t = \pi$$. This gives the two formulas used all over the labs:

$$M_p = e^{-\pi\xi/\sqrt{1-\xi^2}} \;\Leftrightarrow\; \xi = \frac{-\ln M_p}{\sqrt{\pi^2 + \ln^2 M_p}}, \qquad t_r\big\vert _0^{100\%} = \frac{\pi - \arccos\xi}{\omega_d} \;\Leftrightarrow\; \omega_n = \frac{\pi - \arccos\xi}{t_r\sqrt{1-\xi^2}}.$$

> **Useful values.** $$M_p = 4.6\%$$ gives $$\xi = 0.70$$; $$M_p = 5\%$$ gives $$\xi = 0.69$$; $$M_p = 10\%$$ gives $$\xi = 0.59$$.
>
> Approximations that are not exact but good enough for sketches: $$t_r\big\vert _{10\%}^{90\%} \approx \dfrac{2.16\xi + 0.6}{\omega_n}$$ and $$t_s\big\vert _{2\%} \approx \dfrac{4}{\xi\omega_n}$$.
{: .def}

Given $$t_r$$ and $$M_p$$ measured on an experiment, the poles are $$-\sigma \pm j\omega_d$$ with $$\omega_d = (\pi - \arccos\xi)/t_r$$ and $$\sigma = \xi\omega_d/\sqrt{1-\xi^2}$$ ([Set 5, Q1](../../problem-sets/set-5-time-domain-and-pid/)).

## Pole placement with PI and PD controllers

In every case: write the closed-loop characteristic polynomial, match it with $$s^2 + 2\xi\omega_n s + \omega_n^2$$, solve for the gains. Then add a **prefilter** that cancels the zero introduced by the compensator, so the reference response is exactly the standard second-order one.

| Plant | Controller | Characteristic polynomial | Gains |
|---|---|---|---|
| $$\dfrac{1}{ms+b}$$ (cruise control) | PI: $$K_p + K_i/s$$ | $$ms^2 + (b+K_p)s + K_i$$ | $$K_p = 2\xi\omega_n m - b,\ K_i = m\omega_n^2$$ |
| $$\dfrac{1}{Ls+R}$$ (motor current) | PI | $$Ls^2 + (R+K_p)s + K_i$$ | $$K_p = 2\xi\omega_n L - R,\ K_i = L\omega_n^2$$ |
| $$\dfrac{1}{RCs+1}$$ (RC circuit) | PI | $$RCs^2 + (1+K_p)s + K_i$$ | $$K_p = 2\xi\omega_n RC - 1,\ K_i = RC\omega_n^2$$ |
| $$\dfrac{1}{ms^2+bs}$$ (car position) | PD: $$K_p + K_d s$$ | $$ms^2 + (b+K_d)s + K_p$$ | $$K_p = m\omega_n^2,\ K_d = 2\xi\omega_n m - b$$ |

The prefilter is $$F(s) = K_i/(K_p s + K_i)$$ for the PI loops and $$F(s) = K_p/(K_d s + K_p)$$ for the PD loop.

> **Example.** Cruise control with $$m = 1000$$ kg, $$b = 50$$ N s/m, $$\omega_n = 6$$ rad/s, $$\xi = 0.7$$: $$K_p = 2(0.7)(6)(1000) - 50 = 8350$$ and $$K_i = 1000\cdot 36 = 36000$$.
{: .example}

**Why the prefilter matters.** The zero at $$-K_i/K_p$$ (or $$-K_p/K_d$$) is in the closed loop from reference to output and adds overshoot and speeds the rise. In the multicopter vertical loop the PID without prefilter has $$M_p = 19.8\%$$ for a design that gives 9.3% with it ([Lab 4](../../labs/lab-4-multicopter/)).

## Third-order loops and dominant poles

A PID on a double integrator gives a third-order characteristic polynomial. Placing the poles at $$-\xi\omega_n \pm j\omega_d$$ and a third one at $$a = -5\xi\omega_n$$ (five times farther from the imaginary axis) keeps the complex pair dominant. Matching coefficients of $$(s^2 + 2\xi\omega_n s + \omega_n^2)(s + 5\xi\omega_n)$$ gives

$$s^3 + 7\xi\omega_n s^2 + (1 + 10\xi^2)\omega_n^2 s + 5\xi\omega_n^3.$$

The remaining pole still adds some lag, so the real response is slightly slower than the design values. See [Cascaded loops](../multi-loop-design/) for the numerical refinement.

## Stability and steady-state error

**Routh–Hurwitz.** For $$\dfrac{5K}{(s+2)(s+3)(s+4)}$$ the characteristic polynomial is $$s^3 + 9s^2 + 26s + 24 + 5K$$. The first column of the Routh array stays positive when $$9\cdot 26 > 24 + 5K$$ and $$24 + 5K > 0$$, so $$-4.8 < K < 42$$.

**Final value theorem.** For a stable loop $$e_\infty = \lim_{s\to 0} sE(s)$$. In the cruise control with a PI controller, a ramp disturbance $$D(s) = 1/s^2$$ gives

$$E(s) = -\frac{s}{ms^2 + (b+K_p)s + K_i}\cdot\frac{1}{s^2}\;\Rightarrow\; e_\infty = -\frac{1}{K_i}.$$

**Time-domain estimates from the dominant poles.** For $$G_f(s) = \dfrac{600}{(s+10)(s+20)(s^2+2s+4)}$$ the DC gain is $$600/(10\cdot 20\cdot 4) = 0.75$$, so $$e_\infty = 0.25$$. The pair $$s^2 + 2s + 4$$ has $$\omega_n = 2$$, $$\xi = 0.5$$, so $$t_r\big\vert_{10\%}^{90\%} \approx 0.84$$ s and $$t_s\big\vert_{2\%} \approx 4$$ s. A numerical step response gives 0.85 s and 4.2 s.

## Linearisation

To design with linear tools, linearise around an equilibrium $$(x_0, u_0)$$: $$\delta\dot x = A\,\delta x + B\,\delta u$$ with $$A = \partial f/\partial x$$ and $$B = \partial f/\partial u$$ evaluated there. For the magnetic levitator $$m\dot v = K_f u^2/(y_{max}-y)^2 - bv - mg$$, with $$u_0 = \sqrt{mg/K_f}\,(y_{max}-y_0)$$:

$$A = \begin{bmatrix} 0 & 1\\ \dfrac{2g}{y_{max}-y_0} & -\dfrac{b}{m}\end{bmatrix}, \qquad B = \begin{bmatrix}0\\ \dfrac{2\sqrt{K_f g}}{\sqrt{m}\,(y_{max}-y_0)}\end{bmatrix}.$$

The positive entry in $$A$$ shows the levitator is open-loop unstable.
