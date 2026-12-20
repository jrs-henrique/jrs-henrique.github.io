---
title: "Lab 1: Cruise control simulation"
description: "System identification from data, open-loop control and feedforward + P control in Simulink."
order: 1
layout: code
kicker: "lab 01 / MATLAB + Simulink R2023b"
tags: [first-order system, system identification, feedforward, disturbance rejection]
---

## Goal

Get comfortable with simulating dynamic systems in Simulink, using the cruise control plant $$m\dot v + bv = u + d$$ from class. The lab has three parts: identify $$m$$ and $$b$$ from an experiment, simulate open-loop control, then close the loop with feedforward + P. The theory is in the note [First-order systems and cruise control](../../theory/first-order-systems/).

## 1. System identification

An experiment applies a constant force $$f = 500$$ N to the car at rest and measures the speed every 0.1 s. The final speed gives $$b = f/v_\infty$$. One later sample gives the time constant, $$\tau = t_k / \ln\frac{f}{f - b v_k}$$, and then $$m = \tau b$$.

<p class="file"><span>identificarCruiseControl.m</span><a href="identificarCruiseControl.m">download</a></p>

```matlab
function [m, b] = identificarCruiseControl(f, t, v)
% [m, b] = identificarCruiseControl(f, t, v)
% System identification of the cruise control plant  m*dv/dt + b*v = f.
% Experiment: constant force f, car starting at rest, speed v measured at
% the times t (vectors). Returns the mass m and the damping coefficient b.

% Steady-state speed: v_inf = f / b
v_inf = v(end);
b = f / v_inf;

% Time constant from one sample where the data is already informative:
% v(t) = (f/b) * (1 - exp(-t/tau))  =>  tau = t / (ln(f) - ln(f - b*v))
k = 10;
tau = t(k) / (log(f) - log(f - b*v(k)));

% tau = m / b
m = tau * b;

end
```


Result: $$b = 50$$ N s/m, $$\tau = 20$$ s, $$m = 1000$$ kg.

<p class="file"><span>plotIdentification.m</span><a href="plotIdentification.m">download</a></p>

```matlab
% Load the experiment and compare it with the identified model.
load('data.mat');                       % struct 'data' with fields f, t, v
[m, b] = identificarCruiseControl(data.f, data.t, data.v);
fprintf('m = %.1f kg, b = %.2f N s/m\n', m, b);

% Analytic step response of the model (not computed from the measured v!)
vModel = (data.f / b) * (1 - exp(-b * data.t / m));

figure; hold on; grid on;
plot(data.t, data.v, 'b', 'LineWidth', 3);
plot(data.t, vModel, 'r--', 'LineWidth', 2);
xlabel('Time (s)'); ylabel('Speed (m/s)');
legend('Experiment', 'Model');
```


<figure><img src="identification.png" alt="Experiment versus the identified first-order model. The curves coincide, which confirms that the model structure is adequate."><figcaption>Experiment versus the identified first-order model. The curves coincide, which confirms that the model structure is adequate.</figcaption></figure>


## 2. Open-loop control

Simulink diagram: reference $$v_r$$ → gain $$b_c$$ → sum with the disturbance $$d$$ → gain $$1/m$$ → integrator ($$v$$) with the feedback of $$b\,v$$ inside the plant. Stop time 100 s. Control law $$u = b_c v_r$$.

### (a) Three references, perfect model

<figure><img src="open_a.png" alt="… = 10, 20, 30 m/s with …."><figcaption>\(v_r\) = 10, 20, 30 m/s with \(b_c = b\).</figcaption></figure>

All three curves reach their reference and take the same time, because the time constant $$\tau = m/b = 20$$ s does not depend on the reference.

### (b) Minimum time with $$f_{max} = 2000$$ N

Apply $$f_{max}$$ until $$v = 10$$ m/s and then switch to $$b v_r = 500$$ N. This needs a fixed-step solver (1 ms) in Simulink, otherwise the switch is badly resolved.

<figure><img src="open_b.png" alt="Bang-bang strategy. The speed reaches 10 m/s in 5.75 s, against more than 60 s for the plain open loop."><figcaption>Bang-bang strategy. The speed reaches 10 m/s in 5.75 s, against more than 60 s for the plain open loop.</figcaption></figure>

The response is much faster because the maximum force is used at the beginning. This can be desirable or not, depending on whether the system tolerates the jerk.

### (c) Disturbances $$d$$ = 100, 200, 300 N

<figure><img src="open_c.png" alt="Open loop with disturbance. The steady speed is shifted by … (2, 4, 6 m/s); the time constant is unchanged."><figcaption>Open loop with disturbance. The steady speed is shifted by \(d/b\) (2, 4, 6 m/s); the time constant is unchanged.</figcaption></figure>


### (d) and (e) Model errors

<figure><img src="open_de.png" alt="Left: a 100 kg passenger. Right: a collision raises the drag by 10 N s/m."><figcaption>Left: a 100 kg passenger. Right: a collision raises the drag by 10 N s/m.</figcaption></figure>

More mass means more inertia: the same final speed, reached more slowly ($$\tau = 22$$ s). A larger $$b$$ changes both the final value ($$b v_r/(b+\Delta b) = 8.33$$ m/s) and the time constant ($$\tau = 16.7$$ s), as the exponential solution predicts.

## 3. Closed loop: feedforward + P

Control law $$u = b_c v_r + K_p(v_r - v)$$, with $$K_p$$ chosen for a closed-loop time constant of 10 s: $$K_p = m/10 - b = 50$$.

### (a) Three references

<figure><img src="closed_a.png" alt="Closed loop with …. Same shape for every reference, now with … s instead of 20 s."><figcaption>Closed loop with \(b_c = b\). Same shape for every reference, now with \(	au = 10\) s instead of 20 s.</figcaption></figure>


### (b) Without feedforward ($$b_c = 0$$)

<figure><img src="closed_b.png" alt="Without feedforward the car stops at 5 m/s: it needs an error to generate the force that balances the drag."><figcaption>Without feedforward the car stops at 5 m/s: it needs an error to generate the force that balances the drag.</figcaption></figure>

In steady state $$K_p e = b v$$, so $$v_\infty = K_p v_r/(b+K_p) = 5$$ m/s: a 50% error.

### (c) Disturbances

<figure><img src="closed_c.png" alt="Closed loop with disturbances of 100, 200 and 300 N: the final speed rises by 1, 2 and 3 m/s."><figcaption>Closed loop with disturbances of 100, 200 and 300 N: the final speed rises by 1, 2 and 3 m/s.</figcaption></figure>

The shift is $$d/(b+K_p) = d/100$$, half of the open-loop value, because the feedback reacts to the speed error.

### (d) Collision after the design ($$\Delta b = 10$$ N s/m)

<figure><img src="closed_d.png" alt="The speed settles at 9.09 m/s (open loop: 8.33 m/s) and the response is faster, since the effective damping … is larger."><figcaption>The speed settles at 9.09 m/s (open loop: 8.33 m/s) and the response is faster, since the effective damping \(b + K_p + \Delta b\) is larger.</figcaption></figure>


### (e) Control effort

<figure><img src="closed_e.png" alt="Force and speed with …. The force starts at 1000 N and decays to 500 N."><figcaption>Force and speed with \(b_c = b\). The force starts at 1000 N and decays to 500 N.</figcaption></figure>

Like in the open-loop minimum-time strategy, the force is higher at the beginning and then falls to the value that holds the speed. Here the transition is smooth and the peak is lower, so there is less jerk.
