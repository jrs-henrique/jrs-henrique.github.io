---
title: "Lab 3: Speed servomotor"
description: "P + feedforward versus PI with prefilter on a DC motor with gearbox, the role of the inductance, digital implementation and anti-windup."
order: 3
layout: code
kicker: "lab 03 / MATLAB + Simulink R2023b"
tags: [DC motor, PI + prefilter, dominant poles, discretisation, anti-windup]
---

## Goal

Design the speed servomotor for the wheel of the ITAndroids robot GLaDOS: Maxon EC-45 motor (12 V), single gear pair with $$N = 3$$, optical encoder on the motor shaft. The lab compares P + feedforward with PI + prefilter, studies the effect of the inductor, implements the controller digitally and adds an anti-windup. Derivations: [DC servomotor, PI control and digital implementation](../../theory/servomotor-and-digital-control/).

Common simulation settings: wheel speed reference 50 rad/s from $$t = 0$$ (so the motor reference is $$r_m = N r_l = 150$$ rad/s) and an external torque step of 0.2 N m on the load at $$t = 0.1$$ s.

## 1. P + feedforward

<p class="file"><span>projetarControladorPFeedforward.m</span><a href="projetarControladorPFeedforward.m">download</a></p>

```matlab
function controlador = projetarControladorPFeedforward(planta, requisitos)
% P + feedforward design for the speed servomotor, neglecting the current
% dynamics (L ~ 0). Requirements: time constant tau and zero steady-state
% error for a step reference.
%
% With L ~ 0:  Jeq*dw/dt + (Beq + Kt^2/R)*w = (Kt/R)*V
% V = Kp*(r - w) + Kf*r  =>  closed-loop time constant
%   tau = Jeq / (Beq + Kt^2/R + Kt*Kp/R)
% and unit DC gain requires  Kt*(Kp + Kf)/R = Beq + Kt^2/R + Kt*Kp/R.

R = planta.R;  Jeq = planta.Jeq;  Beq = planta.Beq;  Kt = planta.Kt;

controlador.Kp = (Jeq*R/requisitos.tau - Kt^2 - Beq*R) / Kt;
controlador.Kf = (Beq*R + Kt^2) / Kt;

end
```


For $$\tau = 10$$ ms: $$K_p = 0.0268$$ and $$K_f = 0.0259$$.

<figure><img src="pff.png" alt="Motor speed, wheel speed and voltage. The dashed red line marks the disturbance at 0.1 s."><figcaption>Motor speed, wheel speed and voltage. The dashed red line marks the disturbance at 0.1 s.</figcaption></figure>


- The wheel speed is the motor speed divided by 3, as expected: 150 rad/s at the motor and 50 rad/s at the wheel.
- The response is first order. Before the disturbance the error is zero (the design). After it, the proportional loop attenuates the disturbance but does not remove it: the final wheel speed is **71.1 rad/s**, and superposition with the final value theorem gives 50 + 0.2 × 105.6 = 71.1 rad/s.
- The command settles at 3.88 V before the disturbance (needed to overcome the back-EMF and friction) and at 2.19 V after, because the disturbance now helps to turn the shaft and the loop lowers the voltage.

## 2. PI with prefilter

<p class="file"><span>projetarControladorPI.m</span><a href="projetarControladorPI.m">download</a></p>

```matlab
function controlador = projetarControladorPI(planta, requisitos)
% PI + prefilter design for the speed servomotor, neglecting L.
% Requirements: rise time tr (0 to 100%) and overshoot Mp.
%
% Closed-loop polynomial (L ~ 0):
%   R*Jeq*s^2 + (R*Beq + Kt^2 + Kt*Kp)*s + Kt*Ki
% matched with  s^2 + 2*xi*wn*s + wn^2.

R = planta.R;  Jeq = planta.Jeq;  Beq = planta.Beq;  Kt = planta.Kt;

xi = -log(requisitos.Mp) / sqrt(pi^2 + log(requisitos.Mp)^2);
wn = (pi - acos(xi)) / (requisitos.tr * sqrt(1 - xi^2));

controlador.Ki = wn^2 * R * Jeq / Kt;
controlador.Kp = (2*xi*wn*R*Jeq - R*Beq - Kt^2) / Kt;

end
```


For $$t_r = 20$$ ms and $$M_p = 4.6\%$$ ($$\xi = 0.7$$, $$\omega_n = 164$$ rad/s): $$K_p = 0.0952$$, $$K_i = 14.2$$. The simulated step has $$t_r = 19.3$$ ms and $$M_p = 4.7\%$$ (the small difference is the inductor, which was neglected in the design).

<figure><img src="pi.png" alt="PI + prefilter. The speed returns exactly to 50 rad/s after the disturbance."><figcaption>PI + prefilter. The speed returns exactly to 50 rad/s after the disturbance.</figcaption></figure>


- Both requirements are met and the steady-state error is zero for the reference **and** the disturbance.
- The command settles at 3.88 V before the disturbance and **0.54 V** after. The proportional term is zero when the error is zero, so it is the **integral term** that supplies the voltage in steady state.
- The voltage has to "cancel" two physical effects: the back electromotive force $$K_t\omega_m$$ and the viscous friction $$B_{eq}\omega_m$$ (the current needed to keep rotating at constant speed). After the disturbance part of the friction is compensated by the external torque, so the voltage falls.

## 3. Dominant-pole approximation

The design neglects $$L$$. This script computes the real poles:

<p class="file"><span>obterPolosPI.m</span><a href="obterPolosPI.m">download</a></p>

```matlab
function polos = obterPolosPI(controlador, planta)
% Closed-loop poles of the servomotor with PI + prefilter, WITH inductance.
% G_R(s) = Ki*Kt / (L*Jeq*s^3 + (L*Beq + R*Jeq)*s^2
%                    + (R*Beq + Kt^2 + Kt*Kp)*s + Ki*Kt)

s = tf('s');
Kp = controlador.Kp;  Ki = controlador.Ki;
L = planta.L;  R = planta.R;  Jeq = planta.Jeq;  Beq = planta.Beq;  Kt = planta.Kt;

GR = Ki*Kt / (L*Jeq*s^3 + (L*Beq + R*Jeq)*s^2 + (Beq*R + Kt^2 + Kp*Kt)*s + Ki*Kt);
polos = pole(GR);

end
```


<figure><img src="inductance.png" alt="Left: step responses for … = 0.5, 1, 2, 4 and 8 times the nominal value. Right: closed-loop poles (note the symmetric-log real axis)."><figcaption>Left: step responses for \(L\) = 0.5, 1, 2, 4 and 8 times the nominal value. Right: closed-loop poles (note the symmetric-log real axis).</figcaption></figure>


| $$L/L_{nom}$$ | real pole | complex pair |
|---|---|---|
| 0.5 | −4050 | −118 ± 121j |
| 1 | −1900 | −122 ± 125j |
| 2 | −813 | −130 ± 137j |
| 4 | −281 | −128 ± 187j |
| 8 | −163 | −53 ± 204j |

The ideal pair is $$-115\pm117j$$. For small $$L$$ the complex poles are very close to it and the real one is much faster, so the second-order design is valid. As $$L$$ increases the real pole moves toward the origin until, for $$8L_{nom}$$, it is slower than the pair's real part: the complex poles are no longer dominant, damping drops and the overshoot grows.

The effect of $$L$$ also depends on the controller gains:

<figure><img src="risetime.png" alt="Same controller design with … = 20, 10, 5 and 2.5 ms and the nominal …."><figcaption>Same controller design with \(t_r\) = 20, 10, 5 and 2.5 ms and the nominal \(L\).</figcaption></figure>

Faster designs ($$t_r$$ smaller) push the complex pair outward, so it gets closer to the real pole and the approximation fails sooner: at $$t_r = 2.5$$ ms the poles are $$-422\pm 1633j$$ and $$-1300$$.

## 4. Digital implementation

The Simulink diagram uses the two MATLAB Functions below, each with its own unit delay for the previous values $$u[k-1]$$, $$e[k-1]$$ and $$y[k-1]$$.

<p class="file"><span>discretePI.m</span><a href="discretePI.m">download</a></p>

```matlab
function y = preFiltro(u, ya, Kp, Ki, T)
% Discrete prefilter F(s) = a/(s+a), a = Ki/Kp (backward difference).
% u: current input u[k], ya: previous output y[k-1].
a = Ki / Kp;
y = 1 / (1 + a*T) * (ya + a*T*u);
end


function u = compensador(e, ea, ua, Kp, Ki, T, Vmax)
% Discrete PI (trapezoidal integral) with anti-windup by clamping u[k].
% e: error e[k], ea: previous error e[k-1], ua: previous command u[k-1].
u = ua + (Kp + Ki*T/2)*e + (-Kp + Ki*T/2)*ea;

% Anti-windup: the clamped value is what is stored as u[k-1]
if u < -Vmax
    u = -Vmax;
end
if u > Vmax
    u = Vmax;
end
end
```


<figure><img src="discrete.png" alt="Wheel speed for sampling frequencies of 1000, 500, 200 and 100 Hz."><figcaption>Wheel speed for sampling frequencies of 1000, 500, 200 and 100 Hz.</figcaption></figure>

Down to 200 Hz the response is hardly changed (overshoot about 4%), but at 100 Hz the period (10 ms) is half the rise time and the overshoot jumps to about 49% with a visible ringing, as expected from the extra delay of about $$T/2$$ introduced by sampling and holding.

## 5. Anti-windup

The motor voltage is limited to 12 V. Reference: 100 rad/s at the wheel (300 rad/s at the motor) to make the saturation last longer.

<figure><img src="windup.png" alt="Wheel speed and commanded voltage with and without clamping … in the compensator."><figcaption>Wheel speed and commanded voltage with and without clamping \(u[k]\) in the compensator.</figcaption></figure>

Without the clamp the integrator keeps accumulating while the voltage is at 12 V and the speed overshoots to 117 rad/s (17%). Clamping $$u[k]$$ to $$\pm V_{max}$$ before it is stored as $$u[k-1]$$ (the `compensador` function above) cuts the peak to 102 rad/s (2%): the windup problem is solved by this simple scheme.
