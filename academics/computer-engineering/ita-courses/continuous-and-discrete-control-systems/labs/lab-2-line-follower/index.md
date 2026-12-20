---
title: "Lab 2: Line-following robot"
description: "Frontal and lateral controllers for a differential robot, linear versus nonlinear model, and the complete controller with heuristics."
order: 2
layout: code
kicker: "lab 02 / MATLAB + Simulink R2023b"
tags: [unicycle model, nested loops, gain scheduling, saturation heuristics]
---

## Goal

Design, simulate and validate a feedback loop for a differential-drive robot (the ITAndroids setting) that follows a line and stops at a given point of it. The robot is modelled as a unicycle:

$$\dot x = v\cos\psi, \qquad \dot y = v\sin\psi, \qquad \dot\psi = \omega.$$

This is nonlinear and MIMO, so it is split into a **frontal** controller (speed $$v$$, from $$x$$) and a **lateral** controller (turn rate $$\omega$$, from the offset $$y$$ and heading $$\psi$$). Theory: [Cascaded loops and dominant-pole design](../../theory/multi-loop-design/) and [Second-order systems](../../theory/time-domain-design/).

> The lateral model uses $$\sin\psi\approx\psi$$. With an outer position loop $$\psi_r = K_y(y_r - y)$$ and an inner angle loop $$\omega = K_\psi(\psi_r - \psi)$$ the closed loop is $$G_l(s) = \dfrac{K_yK_\psi v}{s^2 + K_\psi s + K_yK_\psi v}$$, so for a chosen $$\omega_n$$ and $$\xi$$: $$K_y = \dfrac{\omega_n}{2\xi v}$$, $$K_\psi = 2\xi\omega_n$$. The frontal loop $$\dot x = v = K_x(x_r - x)$$ has time constant $$\tau = 1/K_x$$.
{: .result-box}

## 1. Frontal controller

The Simulink diagram is a proportional gain around an integrator ($$\dot x = v$$). With $$\tau = 0.15$$ s ($$K_x = 1/\tau$$) and a unit step:

<figure><img src="frontal.png" alt="Position response of the frontal loop: a first-order curve with … s, as the theory predicts."><figcaption>Position response of the frontal loop: a first-order curve with \(\tau = 0.15\) s, as the theory predicts.</figcaption></figure>


## 2. Lateral controller: linear versus nonlinear

Two Simulink models: the linearised one ($$\sin\psi\approx\psi$$) and the original nonlinear one with a heuristic that saturates $$\psi_r$$ at 80°, so that $$\lvert\psi\rvert < 90^\circ$$ (beyond that $$\cos\psi < 0$$ and the robot would move *away* from the target). Parameters: $$v = 0.8$$ m/s, $$\omega_n = 2\pi\cdot 3$$ rad/s, $$\xi = 0.7$$.

<figure class="two"><img src="lateral_y0_0.1.png" alt=""><img src="lateral_y0_0.3.png" alt=""><figcaption>Offsets \(y_0 = 0.1\) and \(0.3\) m: the two models agree closely.</figcaption></figure>

<figure><img src="lateral_y0_0.5.png" alt="Offset … m. The linear model asks for a heading of more than 300°, which is physically meaningless; the nonlinear model saturates at 80° and approaches the line almost linearly in time (speed … m/s)."><figcaption>Offset \(y_0 = 0.5\) m. The linear model asks for a heading of more than 300°, which is physically meaningless; the nonlinear model saturates at 80° and approaches the line almost linearly in time (speed \(v\sin 80^\circ\approx 0.79\) m/s).</figcaption></figure>


For far starting points the linear approximation stops being valid: the nonlinear model is slower and shaped by the saturation, while for small offsets both are practically identical. The heuristic is exactly what keeps the loop working in the nonlinear case.

## 3. The complete controller

Frontal and lateral loops run together in a MATLAB Function block. Two more heuristics are needed:

1. $$K_y = K_y'/v$$ must be re-computed at every step (gain scheduling) to keep $$\omega_n$$ and $$\xi$$ constant while $$v$$ varies, but for small $$\lvert v\rvert$$ it explodes, so $$\lvert v\rvert$$ is bounded below by $$v_{min}$$.
2. $$v$$ is saturated at $$v_{max}$$ (the wheels have a speed limit) **before** the scheduling.

<p class="file"><span>controller.m</span><a href="controller.m">download</a></p>

```matlab
function [v, w] = controller(xr, yr, Kx, KyPrime, Kpsi, vMin, vMax, psirMax, x, y, psi)
% Line-following controller: follows the line y = yr and stops at x = xr.
% xr, yr   : reference point on the line
% Kx       : proportional gain of the frontal controller (1/tau)
% KyPrime  : constant part of the lateral position gain, wn / (2*xi)
% Kpsi     : angle (velocity) gain of the lateral controller, 2*xi*wn
% vMin     : minimum speed used when scheduling Ky
% vMax     : maximum commanded speed
% psirMax  : maximum reference angle (saturation)
% x, y, psi: current pose of the robot

% Frontal controller: P on x, saturated BEFORE the gain scheduling
v = Kx * (xr - x);
v = min(max(v, -vMax), vMax);

% Gain scheduling: Ky = Ky'/v keeps wn and xi of the lateral loop constant
% when v changes; |v| is bounded from below to avoid dividing by ~0
if abs(v) > vMin
    Ky = KyPrime / v;
else
    Ky = KyPrime / (vMin * sign(v));
end

% Lateral controller: outer position loop, inner angle loop
psir = Ky * (yr - y);
psir = min(max(psir, -psirMax), psirMax);   % keep |psi| < pi/2
w = Kpsi * (psir - psi);

end
```


Known edge case: if $$v = 0$$ exactly, `sign(v)` is zero and $$K_y$$ becomes infinite. In the simulations $$v$$ approaches zero asymptotically and never hits it, but a robust version would use `sign(v) + (v == 0)`.

### Results

Simulation with $$x_0 = y_0 = \psi_0 = 0$$, $$\tau = 0.15$$ s, $$v_{max} = 0.8$$ m/s, $$v_{min} = 0.1$$ m/s, wheel limit 37 rad/s, wheel radius 3 cm, 11 reference lines $$y_r\in[-0.5, 0.5]$$ m.

<figure><img src="followline_forward.png" alt="Robot starts at the origin and must stop at … m on each line."><figcaption>Robot starts at the origin and must stop at \(x_r = 1\) m on each line.</figcaption></figure>

<figure><img src="followline_backward.png" alt="Same experiment going backwards, … m."><figcaption>Same experiment going backwards, \(x_r = -1\) m.</figcaption></figure>


All the lines are reached, the robot stops at the target and the time to converge is about the same for every case, forwards or backwards. This kind of controller is interesting when the target has to be reached in a fixed time, independently of the direction. (The animation `followline.avi` generated with the course script runs in real time, so the speed of the robot is easy to judge.)
