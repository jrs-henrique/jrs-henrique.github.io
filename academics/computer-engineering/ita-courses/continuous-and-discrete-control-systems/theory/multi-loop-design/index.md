---
title: "Cascaded loops and dominant-pole design"
description: "How the 2D multicopter is split into pitch, vertical and horizontal loops and tuned by pole placement and grid search."
order: 4
layout: theory
kicker: "Theory · 4"
---

A MIMO nonlinear system can often be tuned with classical tools if it is split into nested SISO loops. The 2D multicopter of [Lab 4](../../labs/lab-4-multicopter/) is the example: $$m = 0.5$$ kg, $$J = 0.04$$ kg m², rotor distance $$l = 0.2$$ m.

## Model and linearisation

States $$(x, \dot x, z, \dot z, \theta, \dot\theta)$$, inputs total thrust $$f$$ and torque $$\tau$$:

$$\ddot\theta = \frac{\tau}{J}, \qquad \ddot x = \frac{f}{m}\sin\theta, \qquad \ddot z = \frac{f}{m}\cos\theta - g.$$

The equilibrium is hover: $$\theta = 0$$, $$f = mg$$, $$\tau = 0$$. For small deviations $$\delta\ddot x = g\,\delta\theta$$, $$\delta\ddot z = \delta f/m$$ and $$\delta\ddot\theta = \delta\tau/J$$: three decoupled chains of integrators. The rotor speeds follow from $$f = k(v_1^2 + v_2^2)$$ and $$\tau = \tfrac{l}{2}k(v_2^2 - v_1^2)$$.

## Three loops

| Loop | Controller | Plant seen | Role |
|---|---|---|---|
| Pitch $$\theta$$ (inner) | P + V: $$\tau = K_v\big(K_p(\theta_r - \theta) - \dot\theta\big)$$ | $$1/(Js^2)$$ | fast: sets the tilt |
| Vertical $$z$$ | PID + prefilter on $$f$$ | $$1/(ms^2)$$ | altitude; $$f = mg + \delta f$$ |
| Horizontal $$x$$ (outer) | PID + prefilter producing $$\theta_r$$ | $$g\,G_{f\theta}(s)/s^2$$ | position, through the pitch loop |

The pitch loop is designed ten times faster than the horizontal one ($$t_r = 0.1$$ s against 1 s) so that, to a first approximation, $$G_{f\theta}\approx 1$$ in the horizontal design.

## Pitch: P + V

$$G_{f\theta}(s) = \frac{\Theta}{\Theta_r} = \frac{K_pK_v}{Js^2 + K_vs + K_pK_v}, \qquad K_v = 2\xi\omega_nJ, \quad K_p = \frac{\omega_n}{2\xi}.$$

For $$t_r = 0.1$$ s, $$M_p = 5\%$$: $$\omega_n = 32.2$$ rad/s, $$K_v = 1.78$$, $$K_p = 23.35$$. Simulated: $$t_r = 0.101$$ s, $$M_p = 5.0\%$$.

## Vertical and horizontal: PID with pole placement

Vertical: $$C_z(s) = (K_{d}s^2 + K_{p}s + K_{i})/s$$ on $$1/(ms^2)$$ gives the characteristic polynomial $$ms^3 + K_ds^2 + K_ps + K_i$$. Matching with the polynomial of the dominant-pole design ([note 2](../time-domain-design/)):

$$K_d = 7\xi\omega_n m, \qquad K_p = (1 + 10\xi^2)\omega_n^2 m, \qquad K_i = 5\xi\omega_n^3 m, \qquad F_z(s) = \frac{K_i}{K_ds^2 + K_ps + K_i}.$$

Horizontal: the same with $$m \to 1/g$$ for the gains, and the transfer function including the pitch loop is fifth order:

$$G_{fx}(s) = \frac{K_{ix}K_pK_vg}{Js^5 + K_vs^4 + K_pK_vs^3 + K_{dx}K_pK_vg\,s^2 + K_{px}K_pK_vg\,s + K_{ix}K_pK_vg}.$$

## Grid search on the requirements

The third pole and the pitch loop make the real response slower than the design. Rather than moving the pole further away (bigger gains), search over the *design* parameters. Take a $$20\times 20$$ grid of $$t_{r,proj} \in [0.8, 1.2]\,t_{r,req}$$ and $$M_{p,proj} \in [0.8, 1.2]\,M_{p,req}$$. For each pair compute the gains analytically, simulate the step response and measure the real $$(t_r, M_p)$$. Pick the pair that minimises

$$J_{ij} = \frac{\lvert t_{r,req} - t_{r,ij}\rvert}{t_{r,req}} + \frac{\lvert M_{p,req} - M_{p,ij}\rvert}{M_{p,req}}.$$

## Results (requirement: $$t_r = 1$$ s, $$M_p = 10\%$$)

| Design | Kp | Ki | Kd | real $$t_r$$ (s) | real $$M_p$$ |
|---|---|---|---|---|---|
| Vertical, analytic | 16.77 | 30.13 | 5.65 | 1.150 | 9.3% |
| Vertical, grid search | 21.05 | 43.54 | 6.30 | 0.997 | 10.0% |
| Vertical, no prefilter | 16.77 | 30.13 | 5.65 | 0.167 | 19.8% |
| Horizontal, analytic | 3.419 | 6.142 | 1.152 | 1.148 | 8.6% |
| Horizontal, grid search | 3.990 | 8.201 | 1.232 | 0.997 | 9.9% |

The grid search picks a design target of $$t_r \approx 0.86$$ s to get a real 1.0 s: it overdesigns the dominant pair to compensate for the lag of the extra pole (and, horizontally, of the pitch loop).
