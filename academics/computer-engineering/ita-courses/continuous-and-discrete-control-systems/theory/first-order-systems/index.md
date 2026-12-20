---
title: "First-order systems and cruise control"
description: "Identification, open-loop and feedforward + P control of a first-order plant."
order: 1
layout: theory
kicker: "Theory · 1"
---

The cruise control is the simplest useful plant in the course, and almost every idea of classical control shows up in it: time constant, steady state, disturbance, model error, feedback versus feedforward. Applied in [Lab 1](../../labs/lab-1-cruise-control/).

## The plant

A car of mass $$m$$ with air drag coefficient $$b$$, driven by a force $$u$$ and pushed by a constant disturbance $$d$$ (slope, wind), obeys

$$m\dot v + b v = u + d, \qquad \frac{V(s)}{U(s)} = \frac{1}{ms+b}.$$

For a constant force $$f$$ starting from rest the solution is

$$v(t) = \frac{f}{b}\left(1 - e^{-t/\tau}\right), \qquad \tau = \frac{m}{b}, \qquad v_\infty = \frac{f}{b}.$$

> **Rules of thumb.** The response reaches 63% of $$v_\infty$$ at $$t=\tau$$, the 10–90% rise time is $$\approx 2.2\,\tau$$ and the 2% settling time is $$\approx 4\,\tau$$.
{: .def}

## Identification from one experiment

Apply a constant force $$f$$, measure $$v$$ every 0.1 s. Two numbers are enough:

1. the final value gives the damping, $$b = f / v_\infty$$;
2. any later sample $$(t_k, v_k)$$ gives the time constant. From $$v_k = \tfrac{f}{b}(1-e^{-t_k/\tau})$$ we get $$e^{-t_k/\tau} = (f - b v_k)/f$$, hence

$$\tau = \frac{t_k}{\ln f - \ln (f - b v_k)}, \qquad m = \tau b.$$

With the lab data ($$f = 500$$ N, $$v_\infty = 10$$ m/s) this gives $$b = 50$$ N s/m, $$\tau = 20$$ s and $$m = 1000$$ kg.

## Open-loop control

Choose $$u = b_c v_r$$, with $$b_c$$ the damping used in the design. Then

$$m\dot v + b v = b_c v_r + d \;\Rightarrow\; v_\infty = \frac{b_c}{b}v_r + \frac{d}{b}.$$

With a perfect model ($$b_c=b$$, $$d=0$$) the car reaches $$v_r$$, but:

- the time constant is always $$\tau = m/b$$, whatever the reference (20 s here);
- a disturbance $$d$$ shifts the final speed by $$d/b$$ and cannot be rejected;
- a heavier car ($$m + 100$$ kg) only slows the response, while a larger drag ($$b + \Delta b$$) changes both the speed and the time constant: $$v_\infty = b v_r /(b+\Delta b) = 8.33$$ m/s for $$\Delta b = 10$$ N s/m.

**Minimum time.** If the engine is limited to $$f_{max}$$, the fastest way to reach $$v_r$$ is bang-bang: apply $$f_{max}$$ until $$v = v_r$$, then drop to $$b v_r$$. The time needed is

$$t_{min} = -\tau \ln\left(1 - \frac{b v_r}{f_{max}}\right) = -20\ln\left(1-\tfrac{500}{2000}\right) = 5.75\ \text{s}.$$

## Feedforward + proportional control

Add feedback on the speed error $$e = v_r - v$$:

$$u = \underbrace{b_c v_r}_{\text{feedforward}} + \underbrace{K_p\,(v_r - v)}_{\text{feedback}} \quad\Rightarrow\quad m\dot v + (b + K_p)v = (b_c + K_p)v_r + d.$$

The closed loop is again first order, but now we choose its time constant:

$$\tau_{cl} = \frac{m}{b+K_p} \;\Rightarrow\; K_p = \frac{m}{\tau_{cl}} - b, \qquad v_\infty = \frac{b_c + K_p}{b+K_p}\,v_r + \frac{d}{b+K_p}.$$

> **Result.** For $$\tau_{cl} = 10$$ s: $$K_p = 1000/10 - 50 = 50$$ N s/m.
> - With $$b_c = b$$ the steady-state error is zero, and the disturbance effect is divided by $$(b+K_p)$$ instead of $$b$$ (1 m/s instead of 2 m/s for $$d = 100$$ N).
> - Without feedforward ($$b_c = 0$$) the car only reaches $$K_p v_r/(b+K_p) = 5$$ m/s: pure proportional control needs a nonzero error to produce the force that balances the drag.
> - A model error $$\Delta b = 10$$ N s/m now costs less: $$v_\infty = 9.09$$ m/s instead of 8.33 m/s.
{: .result}

## Control effort

The closed loop starts with $$u(0) = (b+K_p)v_r = 1000$$ N and decays smoothly to $$b v_r = 500$$ N. This is the soft version of the bang-bang strategy: a large force at the start to accelerate quickly, then the force needed to hold the speed, without discontinuities.
