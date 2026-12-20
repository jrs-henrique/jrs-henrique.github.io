---
title: "Lab 4: Multicopter controller"
description: "Pitch, vertical and horizontal loops of a 2D multicopter, analytic design plus grid-search refinement, and nonlinear flight experiments."
order: 4
layout: code
kicker: "lab 04 / MATLAB + Simulink R2022b"
tags: [cascaded loops, PID + prefilter, dominant poles, grid search, nonlinear simulation]
---

## Goal

Design the controller of a fictitious 2D multicopter (two rotors, 3 degrees of freedom: $$x$$, $$z$$ and pitch $$\theta$$), with $$m = 0.5$$ kg, $$J = 0.04$$ kg m², $$l = 0.2$$ m. A popular way to control real multicopters is to treat each axis as an independent SISO loop, and this is what is done here. Model, linearisation and loop structure are in [Cascaded loops and dominant-pole design](../../theory/multi-loop-design/).

Requirements: pitch loop $$t_r = 0.1$$ s, $$M_p = 5\%$$; horizontal and vertical loops $$t_r = 1$$ s, $$M_p = 10\%$$ (the pitch loop must be much faster than the horizontal one since it is inside it).

## 1. Pitch loop: P + V

<p class="file"><span>projetarControladorArfagem.m</span><a href="projetarControladorArfagem.m">download</a></p>

```matlab
function controlador = projetarControladorArfagem(requisitos, planta)
% Pitch loop: P + V controller.  G(s) = Kp*Kv / (J*s^2 + Kv*s + Kp*Kv)
% Matching with s^2 + 2*xi*wn*s + wn^2:  Kv = 2*xi*wn*J,  Kp = wn/(2*xi).

l  = log(requisitos.Mp);
xi = -l / sqrt(pi^2 + l^2);
wn = (pi - acos(xi)) / (requisitos.tr * sqrt(1 - xi^2));

controlador.Kv = 2*xi*wn*planta.J;
controlador.Kp = wn / (2*xi);

end
```


<p class="file"><span>obterMalhaArfagem.m</span><a href="obterMalhaArfagem.m">download</a></p>

```matlab
function dinamica = obterMalhaArfagem(controlador, planta)
% Closed-loop transfer function of the pitch loop, Theta/Theta_r.
Kp = controlador.Kp;  Kv = controlador.Kv;
dinamica = tf(Kp*Kv, [planta.J, Kv, Kp*Kv]);
end
```


$$\omega_n = 32.2$$ rad/s, $$\xi = 0.69$$: $$K_v = 1.78$$, $$K_p = 23.35$$.

<figure><img src="pitch.png" alt="Pitch step response: … s, … (requirement: 0.1 s and 5%)."><figcaption>Pitch step response: \(t_r = 0.101\) s, \(M_p = 5.0\%\) (requirement: 0.1 s and 5%).</figcaption></figure>


## 2. Vertical loop: PID with prefilter

<p class="file"><span>projetarControladorVerticalAnalitico.m</span><a href="projetarControladorVerticalAnalitico.m">download</a></p>

```matlab
function controlador = projetarControladorVerticalAnalitico(requisitos, planta)
% Vertical loop: PID on 1/(m s^2). Closed-loop polynomial m s^3 + Kd s^2 + Kp s + Ki
% matched with (s^2 + 2 xi wn s + wn^2)(s + 5 xi wn)  [dominant complex pair].

l  = log(requisitos.Mp);
xi = -l / sqrt(pi^2 + l^2);
wn = (pi - acos(xi)) / (requisitos.tr * sqrt(1 - xi^2));
m  = planta.m;

controlador.Kd = 7*xi*wn*m;
controlador.Kp = (10*xi^2*wn^2 + wn^2)*m;
controlador.Ki = 5*xi*wn^3*m;

end
```


<p class="file"><span>obterMalhaVertical.m</span><a href="obterMalhaVertical.m">download</a></p>

```matlab
function dinamica = obterMalhaVertical(controlador, planta)
% Closed-loop transfer function Z/Zr with the prefilter
% Fz = Ki / (Kd s^2 + Kp s + Ki), which cancels the PID zeros.
Kp = controlador.Kp;  Ki = controlador.Ki;  Kd = controlador.Kd;
dinamica = tf(Ki, [planta.m, Kd, Kp, Ki]);
end
```


<p class="file"><span>projetarControladorVerticalBusca.m</span><a href="projetarControladorVerticalBusca.m">download</a></p>

```matlab
function controlador = projetarControladorVerticalBusca(requisitos, planta)
% Analytic design refined by a brute-force search over the DESIGN requirements.
N = 20;
trs = linspace(0.8 * requisitos.tr, 1.2 * requisitos.tr, N);
Mps = linspace(0.8 * requisitos.Mp, 1.2 * requisitos.Mp, N);

minJ = inf;
for i = 1:N
    for j = 1:N
        req.tr = trs(i);
        req.Mp = Mps(j);
        c = projetarControladorVerticalAnalitico(req, planta);
        malha = obterMalhaVertical(c, planta);

        % Real rise time and overshoot of the simulated step response
        info = stepinfo(malha, 'RiseTimeLimits', [0, 1]);
        tr_ij = info.RiseTime;
        Mp_ij = info.Overshoot / 100;

        J_ij = abs(requisitos.tr - tr_ij) / requisitos.tr ...
             + abs(requisitos.Mp - Mp_ij) / requisitos.Mp;
        if J_ij < minJ
            minJ = J_ij;
            best = [i, j];
        end
    end
end

req.tr = trs(best(1));
req.Mp = Mps(best(2));
controlador = projetarControladorVerticalAnalitico(req, planta);

end
```


<figure><img src="vertical.png" alt="Vertical step responses. Without the prefilter the PID zeros give a fast rise and a 19.8% overshoot; with it the response is the designed one, and the grid search brings the real values to the requirement."><figcaption>Vertical step responses. Without the prefilter the PID zeros give a fast rise and a 19.8% overshoot; with it the response is the designed one, and the grid search brings the real values to the requirement.</figcaption></figure>


| Design | $$t_r$$ (s) | $$M_p$$ |
|---|---|---|
| PID without prefilter | 0.167 | 19.8% |
| Analytic + prefilter | 1.150 | 9.3% |
| Grid search + prefilter | 0.997 | 10.0% |

The prefilter removes the zeros, which are what make the response without it fast but too oscillatory to meet the requirement. The analytic design is slightly slow because of the third pole at $$s = -5\xi\omega_n$$, which was not infinitely far away. The grid search compensates by designing for $$t_r\approx 0.86$$ s, so the real response is 0.997 s.

## 3. Horizontal loop

<p class="file"><span>projetarControladorHorizontalAnalitico.m</span><a href="projetarControladorHorizontalAnalitico.m">download</a></p>

```matlab
function controlador = projetarControladorHorizontalAnalitico(requisitos, planta)
% Horizontal loop, ignoring the pitch loop (Gf_theta = 1): the plant is g/s^2,
% so the gains are those of the vertical loop with m replaced by 1/g.

l  = log(requisitos.Mp);
xi = -l / sqrt(pi^2 + l^2);
wn = (pi - acos(xi)) / (requisitos.tr * sqrt(1 - xi^2));
g  = planta.g;

controlador.Kd = 7*xi*wn / g;
controlador.Kp = (10*xi^2*wn^2 + wn^2) / g;
controlador.Ki = 5*xi*wn^3 / g;

end
```


<p class="file"><span>obterMalhaHorizontal.m</span><a href="obterMalhaHorizontal.m">download</a></p>

```matlab
function dinamica = obterMalhaHorizontal(controladorX, controladorTheta, planta)
% Closed-loop transfer function X/Xr INCLUDING the pitch loop (5th order).
s = tf('s');
Kdx = controladorX.Kd;  Kpx = controladorX.Kp;  Kix = controladorX.Ki;
Kpt = controladorTheta.Kp;  Kvt = controladorTheta.Kv;
J = planta.J;  g = planta.g;

dinamica = Kix*Kpt*Kvt*g / (J*s^5 + Kvt*s^4 + Kpt*Kvt*s^3 ...
         + Kdx*Kpt*Kvt*g*s^2 + Kpt*Kpx*Kvt*g*s + Kix*Kpt*Kvt*g);
end
```


<p class="file"><span>projetarControladorHorizontalBusca.m</span><a href="projetarControladorHorizontalBusca.m">download</a></p>

```matlab
function controlador = projetarControladorHorizontalBusca(requisitosX, requisitosTheta, planta)
% Same grid search as the vertical loop, but the real step response now
% includes the pitch loop dynamics.
N = 20;
trs = linspace(0.8 * requisitosX.tr, 1.2 * requisitosX.tr, N);
Mps = linspace(0.8 * requisitosX.Mp, 1.2 * requisitosX.Mp, N);
controladorTheta = projetarControladorArfagem(requisitosTheta, planta);

minJ = inf;
for i = 1:N
    for j = 1:N
        req.tr = trs(i);
        req.Mp = Mps(j);
        c = projetarControladorHorizontalAnalitico(req, planta);
        malha = obterMalhaHorizontal(c, controladorTheta, planta);
        info = stepinfo(malha, 'RiseTimeLimits', [0, 1]);
        J_ij = abs(requisitosX.tr - info.RiseTime) / requisitosX.tr ...
             + abs(requisitosX.Mp - info.Overshoot/100) / requisitosX.Mp;
        if J_ij < minJ
            minJ = J_ij;
            controlador = c;
        end
    end
end

end
```


<figure><img src="horizontal.png" alt="Horizontal step response (including the pitch loop dynamics)."><figcaption>Horizontal step response (including the pitch loop dynamics).</figcaption></figure>


| Design | $$t_r$$ (s) | $$M_p$$ |
|---|---|---|
| Analytic + prefilter | 1.148 | 8.6% |
| Grid search + prefilter | 0.997 | 9.9% |

Here the search compensates both for the third pole and for the lag introduced by the pitch loop, which the analytic design neglects.

## 4. Nonlinear flight experiments

The complete controller is run on the nonlinear Simulink model, with saturations on thrust and pitch. The figures below come from the course simulator; their axis labels are in Portuguese (*Altura* = height, *Posição Horizontal* = horizontal position, *Tempo* = time, *Inclinação* = tilt).

### (a) Height step

<figure><img src="experimento_a.png" alt=""><figcaption>Flight of 10 s with \(x_r = 0\), \(z_r = 1\) m. Height step response: rise in about 1 s and an overshoot of about 10%, as designed for the vertical loop.</figcaption></figure>

### (b) Horizontal step

<figure><img src="experimento_b.png" alt=""><figcaption>One second of preparation at \(x_r=0\), then a step to \(x_r = 1\) m. The horizontal step has the expected overshoot of about 10%; the height deviates by less than 10 cm during the manoeuvre because the nonlinear thrust depends on \(\cos\theta\) (coupling that the linear design ignores).</figcaption></figure>

### (c) Constant horizontal velocity

<figure><img src="experimento_c.png" alt=""><figcaption>Constant horizontal velocity reference \(\dot x_r = 1\) m/s after the preparation. Linear theory predicts zero ramp error (the loop has an integrator on a double integrator), but in this run the drone does not catch up: \(x\) reaches about 3.8 m at \(t = 10\) s while the reference is at 9 m. The lag comes from the nonlinear model, most likely the saturations on \(f\) and \(\theta\) added in Section 2.4.</figcaption></figure>

### (d) Payload dropped on the drone

<figure><img src="experimento_d.png" alt=""><figcaption>Same as (a), but a 0.2 kg payload lands on the drone at \(t = 3\) s. The height dips by about 6 cm and the integral term brings it back in about 2 s: no steady-state error.</figcaption></figure>

### (e) Wind

<figure><img src="experimento_e.png" alt=""><figcaption>Same as (c), with a wind force of −2 N on \(x\) from \(t = 3\) s. The pitch angle shows a short transient when the wind starts, and the height is barely disturbed.</figcaption></figure>

### (f) and (g) Lissajous curves

After a 1 s preparation at $$x_r = 0$$, $$z_r = 2$$ m the drone follows the Lissajous curve $$x_r = \cos\!\left(\tfrac{3}{8}(t-1) + \tfrac{\pi}{2}\right)$$, $$z_r = \sin\!\left(\tfrac{2}{8}(t-1)\right) + 2$$ for 8 s, then returns to $$x_r = 0$$, $$z_r = 2$$ m for 1 s. In (g) the curve has a period of 18 s.

<figure class="two"><img src="experimento_f.png" alt=""><img src="experimento_g.png" alt=""><figcaption>Left: experiment (f). Right: experiment (g). The vertical line at \(x = 0\) is the initial climb; after it the drone traces the Lissajous figure.</figcaption></figure>

The nonlinear plant also couples $$x$$ and $$z$$ (the vertical thrust is $$f\cos\theta$$), which the linear designs do not capture, so some mismatch with the design values is expected. The animations of (d), (e) and (f) generated by the course script are not reproduced here.
