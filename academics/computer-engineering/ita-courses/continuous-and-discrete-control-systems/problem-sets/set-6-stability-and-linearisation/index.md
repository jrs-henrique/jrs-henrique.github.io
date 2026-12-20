---
title: "Set 6: Stability, steady-state error and linearisation"
description: "Routh-Hurwitz, error to a ramp disturbance, linearising a magnetic levitator and dominant-pole estimates."
order: 6
layout: code
kicker: "set 06 / MATLAB"
tags: [Routh-Hurwitz, final value theorem, linearisation, dominant poles]
---

Theory: [Stability and steady-state error, linearisation](../../theory/time-domain-design/).

## Question 1: range of $$K$$ for stability

Loop: gain $$K$$ times $$\dfrac{5}{(s+2)(s+3)(s+4)}$$ in negative feedback. The characteristic polynomial is $$s^3 + 9s^2 + 26s + 24 + 5K$$. Routh array:

| $$s^3$$ | 1 | 26 |
|---|---|---|
| $$s^2$$ | 9 | $$24 + 5K$$ |
| $$s^1$$ | $$(9\cdot 26 - 24 - 5K)/9$$ | 0 |
| $$s^0$$ | $$24 + 5K$$ | |

All entries of the first column are positive when $$K < 42$$ and $$K > -24/5$$.

<p class="file"><span>questao1.m</span><a href="questao1.m">download</a></p>

```matlab
function limites = questao1()
% Loop gain K * 5 / ((s+2)(s+3)(s+4)).
% Characteristic polynomial: s^3 + 9 s^2 + 26 s + (24 + 5K)
% Routh:  9*26 > 24 + 5K   and   24 + 5K > 0   ->   -24/5 < K < 42
limites = [-24/5, (9*26 - 24)/5];
end
```


## Question 2: ramp disturbance with a PI controller

Cruise control $$1/(ms+b)$$ with $$C(s) = K_p + K_i/s$$. Output error caused by the disturbance: $$E(s) = -\dfrac{s}{ms^2 + (b + K_p)s + K_i}D(s)$$. With $$D(s) = 1/s^2$$ and the final value theorem ($$sE(s)$$ has all poles in the left half-plane):

$$e_\infty = \lim_{s\to 0}\, s\cdot\left(-\frac{1}{s\,(ms^2 + (b+K_p)s + K_i)}\right) = -\frac{1}{K_i}.$$

A constant error remains for a ramp disturbance, inversely proportional to $$K_i$$.

<p class="file"><span>questao2.m</span><a href="questao2.m">download</a></p>

```matlab
function erroRegime = questao2(m, b, Kp, Ki)
% Cruise control with a PI controller and a ramp disturbance D(s) = 1/s^2.
% E(s) = -s / (m s^2 + (b + Kp) s + Ki) * D(s)  ->  e_inf = -1/Ki
erroRegime = -1 / Ki;
end
```


## Question 3: magnetic levitator

Model: $$\dot y = v$$, $$m\dot v = K_f\dfrac{u^2}{(y_{max} - y)^2} - bv - mg$$, equilibrium $$v_0 = 0$$, $$u_0 = \sqrt{mg/K_f}\,(y_{max} - y_0)$$. Derivatives at the equilibrium:

$$\frac{\partial \dot v}{\partial y} = \frac{2K_fu_0^2}{m(y_{max}-y_0)^3} = \frac{2g}{y_{max}-y_0}, \quad \frac{\partial \dot v}{\partial v} = -\frac{b}{m}, \quad \frac{\partial \dot v}{\partial u} = \frac{2K_fu_0}{m(y_{max}-y_0)^2} = \frac{2\sqrt{K_fg}}{\sqrt m\,(y_{max}-y_0)}.$$

<p class="file"><span>questao3.m</span><a href="questao3.m">download</a></p>

```matlab
function [A, B] = questao3(ymax, m, b, g, Kf, y0)
% Magnetic levitator:  y' = v,   m v' = Kf u^2/(ymax - y)^2 - b v - m g
% Linearised around v0 = 0, u0 = sqrt(m g / Kf) (ymax - y0).
A = [0,                 1;
     2*g/(ymax - y0),  -b/m];
B = [0;
     2*sqrt(Kf*g) / ((ymax - y0) * sqrt(m))];
end
```


## Question 4: dominant-pole estimates

$$G_f(s) = \dfrac{600}{(s+10)(s+20)(s^2 + 2s + 4)}$$. The real poles at $$-10$$ and $$-20$$ are 10 and 20 times farther from the imaginary axis than the real part ($$-1$$) of the pair $$s^2 + 2s + 4$$ ($$\omega_n = 2$$ rad/s, $$\xi = 0.5$$), so the pair dominates.

- DC gain $$= 600/(10\cdot 20\cdot 4) = 0.75$$, so $$e_\infty = 0.25$$.
- $$t_r\big\vert _{10\%}^{90\%} \approx (2.16\xi + 0.6)/\omega_n = 0.84$$ s.
- $$t_s\big\vert _{2\%} \approx 4/(\xi\omega_n) = 4$$ s.

A numerical step response of the full fourth-order system gives 0.85 s and 4.2 s, so the approximation is good.

<p class="file"><span>questao4.m</span><a href="questao4.m">download</a></p>

```matlab
function [eInf, tr, ts] = questao4()
% Gf = 600 / ((s+10)(s+20)(s^2 + 2s + 4)),  dominant pair: wn = 2, xi = 0.5
eInf = 1 - 600 / (10 * 20 * 4);       % 1 - DC gain = 0.25
wn = 2;  xi = 0.5;
tr = (2.16*xi + 0.6) / wn;            % 10%-90% rise time, about 0.84 s
ts = 4 / (xi * wn);                   % 2% settling time, about 4 s
end
```


## Question 5: PI + prefilter for an RC circuit

Source voltage $$V$$ (controllable), $$R = 10$$ kΩ, $$C = 1$$ µF, output taken as the capacitor voltage: $$G(s) = 1/(RCs + 1)$$. Requirements: $$t_r = 0.01$$ s, $$M_p = 4.6\%$$ ($$\xi = 0.70$$, $$\omega_n = 328.5$$ rad/s). The closed-loop polynomial is $$RCs^2 + (1 + K_p)s + K_i$$, hence

$$K_p = 2\xi\omega_n RC - 1 = 3.60, \qquad K_i = RC\,\omega_n^2 = 1079.$$

Simulation of the closed loop with prefilter $$K_i/(K_ps + K_i)$$: $$t_r = 10.0$$ ms, $$M_p = 4.60\%$$. (If the output is taken as the capacitor charge instead of the voltage, both gains are multiplied by $$1/C$$.)

<p class="file"><span>questao5.m</span><a href="questao5.m">download</a></p>

```matlab
function [Kp, Ki] = questao5()
% RC circuit, input = source voltage V, output = capacitor voltage:
% G(s) = 1 / (R C s + 1).  PI + prefilter: R C s^2 + (1 + Kp) s + Ki
Mp = 0.046;  tr = 0.01;
R = 10e3;  C = 1e-6;

xi = -log(Mp) / sqrt(pi^2 + log(Mp)^2);
wn = (pi - acos(xi)) / (tr * sqrt(1 - xi^2));

Kp = 2*xi*wn*R*C - 1;
Ki = R*C * wn^2;
end
```
