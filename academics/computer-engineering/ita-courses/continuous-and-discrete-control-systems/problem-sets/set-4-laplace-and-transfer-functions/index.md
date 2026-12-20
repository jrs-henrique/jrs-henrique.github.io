---
title: "Set 4: Laplace transform and transfer functions"
description: "Inverse transforms, an initial value problem, the transfer function of a DC motor and a ramp simulation."
order: 4
layout: code
kicker: "set 04 / MATLAB"
tags: [Laplace transform, transfer function, lsim]
---

## Question 1: inverse Laplace transform

Find $$f(t)$$ for $$F(s) = \dfrac{3s+5}{s^3 + 4s^2 + 5s + 2}$$.

The denominator factors as $$(s+1)^2(s+2)$$, so $$F(s) = \dfrac{A}{s+2} + \dfrac{B}{s+1} + \dfrac{C}{(s+1)^2}$$ with $$A = \dfrac{3(-2)+5}{(-1)^2} = -1$$, $$C = \dfrac{3(-1)+5}{1} = 2$$ and $$A + B = 0$$ (no $$s^2$$ term in the numerator), so $$B = 1$$:

$$f(t) = -e^{-2t} + e^{-t} + 2te^{-t}.$$

<p class="file"><span>questao1.m</span><a href="questao1.m">download</a></p>

```matlab
function f = questao1()
% F(s) = (3s + 5) / (s^3 + 4s^2 + 5s + 2) = (3s + 5) / ((s+1)^2 (s+2))
% Partial fractions:  F = -1/(s+2) + 1/(s+1) + 2/(s+1)^2
f = @(t) -exp(-2*t) + exp(-t) + 2*t.*exp(-t);
end
```


## Question 2: initial value problem

$$\ddot x + 6\dot x + 18 x = 18\cdot 1(t)$$ with $$x(0) = 1$$, $$\dot x(0) = 3$$ ($$m = 1$$ kg, $$b = 6$$ N s/m, $$k = 18$$ N/m, input a 18 N step).

Transforming with the initial conditions: $$s^2X - s - 3 + 6(sX - 1) + 18X = \dfrac{18}{s}$$, so

$$X(s) = \frac{s^2 + 9s + 18}{s(s^2 + 6s + 18)} = \frac{1}{s} + \frac{3}{(s+3)^2 + 9} \;\Rightarrow\; x(t) = 1 + e^{-3t}\sin 3t.$$

<p class="file"><span>questao2.m</span><a href="questao2.m">download</a></p>

```matlab
function x = questao2()
% x'' + 6x' + 18x = 18,  x(0) = 1, x'(0) = 3
% X(s) = (s^2 + 9s + 18) / (s (s^2 + 6s + 18)) = 1/s + 3 / ((s+3)^2 + 9)
x = @(t) 1 + exp(-3*t) .* sin(3*t);
end
```


## Question 3: DC motor, position transfer function

From $$J\ddot\theta + b\dot\theta = K_t i$$ and $$V = L\dot i + Ri + K_t\dot\theta$$:

$$G(s) = \frac{\Theta(s)}{V(s)} = \frac{K_t}{s\left[(Js + b)(Ls + R) + K_t^2\right]} = \frac{K_t}{JL\,s^3 + (JR + bL)s^2 + (bR + K_t^2)s}.$$

<p class="file"><span>questao3.m</span><a href="questao3.m">download</a></p>

```matlab
function G = questao3(J, b, R, L, Kt)
% Motor:  J*th'' + b*th' = Kt*i,   V = L*i' + R*i + Kt*th'
% G(s) = Theta/V = Kt / ( s * ((J s + b)(L s + R) + Kt^2) )
G = tf(Kt, [J*L, J*R + b*L, b*R + Kt^2, 0]);
end
```


## Question 4: ramp response of the nested P + V loop

Closed loop of the position controller of an autonomous car: $$m\ddot x + (b + K_v)\dot x + K_pK_v x = K_pK_v x_r$$. Simulate the response to $$x_r(t) = t$$ from rest with `lsim`.

<p class="file"><span>questao4.m</span><a href="questao4.m">download</a></p>

```matlab
function x = questao4(m, b, Kp, Kv, t)
% Response of the nested P + V position loop to a unit ramp xr(t) = t.
% m x'' + (b + Kv) x' + Kp Kv x = Kp Kv xr
sys = tf(Kp*Kv, [m, b + Kv, Kp*Kv]);
x = lsim(sys, t, t);     % input = ramp, time vector = t
end
```
