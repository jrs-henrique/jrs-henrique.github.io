---
title: "Set 5: Time-domain requirements and PID"
description: "Poles from rise time and overshoot, a numerical settling time, a PI current loop and a PD controller with prefilter."
order: 5
layout: code
kicker: "set 05 / MATLAB"
tags: [2nd-order systems, pole placement, PI, PD + prefilter]
---

Theory: [Second-order systems and time-domain design](../../theory/time-domain-design/).

## Question 1: poles from $$t_r$$ and $$M_p$$

Given the measured 0–100% rise time and overshoot of a standard underdamped second-order system, return the poles $$p_{1,2} = -\sigma \pm j\omega_d$$.

From $$M_p$$: $$\xi = -\ln M_p/\sqrt{\pi^2 + \ln^2M_p}$$. The step first reaches 1 at $$\omega_d t_r = \pi - \arccos\xi$$, so $$\omega_d = (\pi - \arccos\xi)/t_r$$, $$\omega_n = \omega_d/\sqrt{1-\xi^2}$$ and $$\sigma = \xi\omega_n$$.

For example, $$t_r = 1$$ s and $$M_p = 10\%$$ give $$\xi = 0.591$$, $$\omega_d = 2.20$$ rad/s, $$\sigma = 1.61$$, i.e. $$p = -1.61 \pm 2.20j$$.

<p class="file"><span>questao1.m</span><a href="questao1.m">download</a></p>

```matlab
function [p1, p2] = questao1(tr, Mp)
% Poles of an underdamped standard 2nd-order system from the rise time
% (0 to 100%) and the overshoot:  p = -sigma +- j*wd
xi = -log(Mp) / sqrt(pi^2 + log(Mp)^2);
wd = (pi - acos(xi)) / tr;
wn = wd / sqrt(1 - xi^2);
sigma = xi * wn;
p1 = -sigma + wd*1i;
p2 = -sigma - wd*1i;
end
```


## Question 2: settling time

Write a function that finds the 2% settling time from `step`, numerically and to within $$10^{-2}$$ s, without MATLAB's `stepinfo`. The trick: call `step` once to get its time vector, then again on a 1 ms grid extended to 10 times that final time, so the response is surely in steady state. The settling time is the last instant at which the response is outside the $$\pm 2\%$$ band.

<p class="file"><span>questao2.m</span><a href="questao2.m">download</a></p>

```matlab
function ts = questao2(sys)
% 2% settling time of the step response, found numerically.
[~, t] = step(sys);                  % time vector chosen by MATLAB
tf = 10 * max(t);                    % simulate 10x longer to be in steady state
[y, t] = step(sys, 0:0.001:tf);      % 1 ms grid -> precision of 1e-3 s

yss = y(end);
k = find(abs(y - yss) > 0.02 * abs(yss), 1, 'last');   % last time OUTSIDE the band
ts = t(k);
end
```


## Question 3: PI current loop

A motor current loop (back-EMF ignored) is the circuit $$1/(Ls + R)$$. A P controller leaves a steady-state error for a step, so use a PI. The closed-loop polynomial is $$Ls^2 + (R + K_p)s + K_i$$; matching $$s^2 + 2\xi\omega_n s + \omega_n^2$$:

$$K_p = 2\xi\omega_n L - R, \qquad K_i = L\omega_n^2.$$

<p class="file"><span>questao3.m</span><a href="questao3.m">download</a></p>

```matlab
function [Kp, Ki] = questao3(wn, xi, L, R)
% Current loop of a motor (RL circuit, back-EMF ignored) with a PI controller.
% Closed loop: L s^2 + (R + Kp) s + Ki  ->  match with L (s^2 + 2 xi wn s + wn^2)
Kp = 2*xi*wn*L - R;
Ki = L * wn^2;
end
```


## Question 4: PD controller with prefilter for a car

Plant $$1/(ms^2 + bs)$$ with $$m = 1000$$ kg, $$b = 50$$ N s/m; requirement: standard second-order response with $$\omega_n = 2\pi\cdot 2$$ rad/s and $$\xi = 0.6$$. With $$C(s) = K_ds + K_p$$ the characteristic polynomial is $$ms^2 + (b + K_d)s + K_p$$:

$$K_p = m\omega_n^2 = 157\,914, \qquad K_d = 2\xi\omega_n m - b = 15\,030,$$

and the prefilter $$F(s) = K_p/(K_ds + K_p)$$ cancels the zero at $$-K_p/K_d$$, leaving exactly $$\omega_n^2/(s^2 + 2\xi\omega_ns + \omega_n^2)$$.

<p class="file"><span>questao4.m</span><a href="questao4.m">download</a></p>

```matlab
function [F, C] = questao4()
% PD controller + prefilter for a car position loop, plant 1/(m s^2 + b s).
% Closed loop: m s^2 + (b + Kd) s + Kp
m = 1000;  b = 50;
wn = 2*pi*2;  xi = 0.6;

Kp = m * wn^2;
Kd = 2*xi*wn*m - b;

C = tf([Kd, Kp], 1);        % PD: Kd*s + Kp  (improper, as a pure PD is)
F = tf(Kp, [Kd, Kp]);       % prefilter cancels the PD zero
end
```
