---
title: "DC servomotor, PI control and digital implementation"
description: "Motor and gearbox model, P + feedforward versus PI, the effect of inductance, discretisation and anti-windup."
order: 3
layout: theory
kicker: "Theory · 3"
---

The speed servomotor of the ITAndroids robot GLaDOS (Maxon EC-45, 12 V, reduction $$N=3$$) is the running example of [Lab 3](../../labs/lab-3-speed-servo/).

## Motor, gearbox and load

Motor equations (current $$i$$, speed $$\omega_m$$, torque constant $$K_t$$):

$$J_m\dot\omega_m + B_m\omega_m = K_t i, \qquad V = L\dot i + R i + K_t\omega_m.$$

A gear pair with reduction $$N = N_1/N_2$$ and efficiency $$\eta$$ gives $$\omega_l = \omega_m/N$$ and $$\tau_{out} = N\eta\,\tau_{in}$$. Moving the load inertia $$J_l$$ and friction $$B_l$$ to the motor shaft:

$$J_{eq} = J_m + \frac{J_l}{N^2\eta}, \qquad B_{eq} = B_m + \frac{B_l}{N^2\eta}, \qquad J_{eq}\dot\omega_m + B_{eq}\omega_m = K_t i + \frac{\tau_e}{N\eta},$$

where $$\tau_e$$ is an external torque on the load. For the robot, $$J_{eq} = 1.12\times 10^{-5}$$ kg m² and $$B_{eq} = 8.1\times 10^{-6}$$ N m s.

Eliminating the current,

$$\frac{\Omega_m(s)}{V(s)} = \frac{K_t}{(Ls+R)(J_{eq}s + B_{eq}) + K_t^2} \;\xrightarrow{\;L\to 0\;}\; \frac{K_t}{RJ_{eq}s + RB_{eq} + K_t^2}.$$

The sensor (encoder) is on the motor shaft, so the loop is closed on $$\omega_m$$ with reference $$r_m = N r_l$$.

## P + feedforward

With $$V = K_p(r_m - \omega_m) + K_f r_m$$ and $$L\approx 0$$ the closed loop is first order. Choosing the time constant $$\tau$$ and zero steady-state error for a step:

$$K_p = \frac{RJ_{eq}/\tau - K_t^2 - RB_{eq}}{K_t}, \qquad K_f = \frac{RB_{eq} + K_t^2}{K_t}.$$

The DC gain does not depend on $$L$$ (at $$s=0$$ the inductor disappears), so the zero error also holds with the real, third-order plant. For $$\tau = 10$$ ms: $$K_p = 0.0268$$, $$K_f = 0.0259$$.

**Disturbance.** A torque step $$\tau_e$$ shifts the steady speed by $$\dfrac{R/(N\eta)}{RB_{eq} + K_t^2 + K_tK_p}\,\tau_e$$ (superposition + final value theorem): for $$\tau_e = 0.2$$ N m the wheel speed moves from 50 to 71.1 rad/s. A proportional controller attenuates the disturbance but cannot remove it.

## PI with prefilter

The compensator $$C(s) = K_p + K_i/s$$ with prefilter $$F(s) = K_i/(K_ps + K_i)$$ gives, for $$L \approx 0$$, $$R J_{eq}s^2 + (RB_{eq} + K_t^2 + K_tK_p)s + K_tK_i$$, so

$$K_i = \frac{\omega_n^2 R J_{eq}}{K_t}, \qquad K_p = \frac{2\xi\omega_n RJ_{eq} - RB_{eq} - K_t^2}{K_t}.$$

With the full plant the reference-to-output transfer function is third order:

$$G_R(s) = \frac{K_iK_t}{LJ_{eq}s^3 + (LB_{eq}+RJ_{eq})s^2 + (RB_{eq}+K_t^2+K_tK_p)s + K_iK_t}.$$

For $$t_r = 20$$ ms, $$M_p = 4.6\%$$ ($$\xi = 0.7$$, $$\omega_n = 164$$ rad/s): $$K_p = 0.095$$ V s/rad, $$K_i = 14.2$$ V/rad.

> **Why the error is zero.** $$G_D(s) = \Omega/T_e$$ has a zero at $$s=0$$ (the integrator), so a step disturbance leaves no error. After the disturbance the steady-state command is not the same: the integrator term supplies whatever voltage is needed to hold $$\omega_m$$ against back-EMF $$K_t\omega_m$$ and viscous friction $$B_{eq}\omega_m$$ minus the help of the disturbance, here $$V = \tfrac{R}{K_t}\big(B_{eq}\omega_m - \tfrac{\tau_e}{N\eta}\big) + K_t\omega_m$$, from 3.88 V to 0.54 V in the lab. The proportional term is zero in steady state (zero error), so the **I term** provides all of it.
{: .result}

## The inductance and dominant poles

Neglecting $$L$$ removes the third pole. The approximation is valid while that pole is much faster than the complex pair. With the nominal inductance (0.56 mH) the poles are $$-1900$$ and $$-122 \pm 125j$$ (ideal: $$-115 \pm 117j$$). The pole pair that the design assumes moves as $$L$$ grows, and for $$8L_{nom}$$ the three poles are $$-53\pm 204j$$ and $$-163$$: no pole is dominant any more and the overshoot rises. The same happens if the controller is made faster ($$t_r$$ divided by 8 pushes the real pole from $$-1900$$ to $$-1300$$ and the pair to $$-422\pm 1633j$$). So the validity of the approximation depends on the product of plant and controller speed, not on $$L$$ alone.

## Discretisation

Approximating the integral by trapezoids with sampling period $$T$$:

$$u[k] = u[k-1] + \left(K_p + \tfrac{K_iT}{2}\right)e[k] + \left(-K_p + \tfrac{K_iT}{2}\right)e[k-1].$$

The prefilter $$F(s) = a/(s+a)$$ with $$a = K_i/K_p$$ is discretised with a backward difference: $$y[k] = \dfrac{y[k-1] + aT\,r[k]}{1 + aT}$$.

Sampling adds a delay of about $$T/2$$ (zero-order hold) that eats phase margin. In simulation the response at 1 kHz is practically the continuous one (overshoot 4.2%), at 100 Hz the sampling period is half the rise time and the overshoot jumps to about 49%.

## Windup and anti-windup

The battery limits the voltage to $$\pm V_{max}$$ (12 V). While the command is saturated the integrator keeps accumulating error that the plant cannot yet remove, and the speed overshoots when the error finally changes sign. For a 100 rad/s step this gives a peak of 117 rad/s (17%). The simplest fix with the recursive form above is to **clamp $$u[k]$$ itself** to $$[-V_{max}, V_{max}]$$ before it is stored as $$u[k-1]$$: the "memory" of the integrator is then bounded and the peak drops to 102 rad/s (2%).
