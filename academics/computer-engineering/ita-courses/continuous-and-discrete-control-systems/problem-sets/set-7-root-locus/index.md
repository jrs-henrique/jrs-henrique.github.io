---
title: "Set 7: Root locus"
description: "Departure angles, axis crossings and arrival points, gain from the overshoot, and a locus in the parameter a."
order: 7
layout: code
kicker: "set 07 / MATLAB"
tags: [root locus, departure angle, Routh crossing, PI design]
---

Rules: [Root locus](../../theory/root-locus-bode-nyquist/). All answers below were derived by hand and then checked in MATLAB.

## Question 1

$$G(s) = \dfrac{10}{(s^2 + 2s + 2)(s + 10)}$$. Poles: $$-1\pm j$$ and $$-10$$. Departure angle from $$-1 + j$$:

$$\phi = 180^\circ - 90^\circ - \arctan\tfrac{1}{9} = 83.66^\circ.$$

(The other pole $$-1 - j$$ is straight below, at $$90^\circ$$; the pole at $$-10$$ is seen at $$\arctan(1/9) = 6.34^\circ$$.) Imaginary-axis crossing: the characteristic polynomial is $$s^3 + 12s^2 + 22s + 20 + 10K$$; the Routh condition $$12\cdot 22 = 20 + 10K$$ gives $$K = 24.4$$, and the crossing is at $$\omega = \sqrt{22} = 4.69$$ rad/s.

<p class="file"><span>questao1.m</span><a href="questao1.m">download</a></p>

```matlab
function [phi, im, K] = questao1()
% G(s) = 10 / ((s^2 + 2s + 2)(s + 10)).  Departure from the pole -1 + j:
%   phi = 180 - (angle from -1-j: 90) - (angle from -10: atan(1/9) = 6.34)
phi = 180 - 90 - atand(1/9);          % 83.66 deg
% Characteristic polynomial: s^3 + 12 s^2 + 22 s + (20 + 10K)
% Routh: 12*22 = 20 + 10K  ->  K = 24.4,  crossing at w = sqrt(22)
K  = (12*22 - 20) / 10;
im = sqrt(22);                        % 4.69
end
```


<figure><img src="rl_q1.png" alt="Root locus of Question 1. The orange squares are the closed-loop poles at …, on the imaginary axis at …."><figcaption>Root locus of Question 1. The orange squares are the closed-loop poles at \(K = 24.4\), on the imaginary axis at \(\pm 4.69j\).</figcaption></figure>


## Question 2

$$G(s) = \dfrac{1}{10}\dfrac{s + 10}{s^2 + 2s + 2}$$. Now the zero at $$-10$$ contributes $$+\arctan(1/9)$$ at the departure point: $$\phi = 180^\circ + 6.34^\circ - 90^\circ = 96.34^\circ$$. The branch goes around and arrives on the real axis to the left of the zero. Arrival points satisfy $$\dfrac{d}{ds}\dfrac{s^2 + 2s + 2}{s + 10} = 0 \Rightarrow s^2 + 20s + 18 = 0$$, so $$s = -10\pm\sqrt{82}$$; only $$-10 - \sqrt{82} = -19.06$$ is on the locus. Gain there: $$K = -10\,\dfrac{s^2 + 2s + 2}{s + 10}\Big\vert _{s=-19.06} = 361.1$$.

<p class="file"><span>questao2.m</span><a href="questao2.m">download</a></p>

```matlab
function [phi, sAst, K] = questao2()
% G(s) = (1/10) (s + 10) / (s^2 + 2s + 2).  Departure from -1 + j:
%   phi = 180 + (angle from the zero at -10: 6.34) - (angle from -1-j: 90)
phi = 180 + atand(1/9) - 90;          % 96.34 deg
% Arrival point on the real axis: d/ds [ (s^2+2s+2)/(s+10) ] = 0
%   s^2 + 20 s + 18 = 0  ->  s = -10 - sqrt(82)  (the one left of the zero)
sAst = -10 - sqrt(82);                % -19.06
K = -10 * (sAst^2 + 2*sAst + 2) / (sAst + 10);   % 361.1
end
```


<figure><img src="rl_q2.png" alt="Root locus of Question 2: the complex branches leave upward and downward, curve left and meet on the real axis at … (square)."><figcaption>Root locus of Question 2: the complex branches leave upward and downward, curve left and meet on the real axis at \(-19.06\) (square).</figcaption></figure>


## Question 3

$$G(s) = \dfrac{5}{s(s+2)(s+10)}$$, find $$K$$ for $$M_p = 4.32\%$$. That overshoot corresponds to $$\xi = 1/\sqrt 2$$: dominant poles at $$-a \pm ja$$ (45° lines). With a real third pole $$-r$$: $$s^3 + 12s^2 + 20s + 5K = (s^2 + 2as + 2a^2)(s + r)$$ gives $$r + 2a = 12$$ and $$2a^2 + 2ar = 20$$, so $$a^2 - 12a + 10 = 0$$, $$a = 6 - \sqrt{26} = 0.901$$, $$r = 10.2$$ and $$K = 2a^2r/5 = 3.311$$.

<p class="file"><span>questao3.m</span><a href="questao3.m">download</a></p>

```matlab
function K = questao3()
% G(s) = 5 / (s (s+2)(s+10)),  Mp = 4.32%  ->  xi = 0.7071  (poles at +-45 deg).
% Characteristic polynomial: s^3 + 12 s^2 + 20 s + 5K = (s^2 + 2a s + 2a^2)(s + r)
%   r + 2a = 12,   2a^2 + 2 a r = 20,   2 a^2 r = 5K
% Eliminating r:  a^2 - 12 a + 10 = 0  ->  a = 6 - sqrt(26)  (the root with r > 0)
a = 6 - sqrt(26);
r = 12 - 2*a;
K = 2*a^2*r / 5;        % 3.311
end
```


<figure><img src="rl_q3.png" alt="Root locus of Question 3 with the closed-loop poles for … (squares)."><figcaption>Root locus of Question 3 with the closed-loop poles for \(K = 3.31\) (squares).</figcaption></figure>


## Question 4: PI placement on the cruise control

$$G = 1/(ms+b)$$, $$m = 1000$$ kg, $$b = 50$$ N s/m; place the closed-loop poles at $$\omega_n = 6$$ rad/s, $$\xi = 0.7$$. The polynomial is $$ms^2 + (b + K_p)s + K_i$$, so $$K_p = 2\xi\omega_n m - b = 8350$$ and $$K_i = m\omega_n^2 = 36\,000$$.

<p class="file"><span>questao4.m</span><a href="questao4.m">download</a></p>

```matlab
function [Kp, Ki] = questao4()
% PI on the cruise control G = 1/(m s + b): m s^2 + (b + Kp) s + Ki
m = 1000;  b = 50;
wn = 6;  xi = 0.7;
Kp = 2*xi*wn*m - b;     % 8350
Ki = m * wn^2;          % 36000
end
```


## Question 5: how a zero position changes the poles

For $$G(s) = \dfrac{10(s+a)}{s(s+1)(s+2)}$$ the closed-loop poles solve $$s(s+1)(s+2) + 10s + 10a = 0$$, i.e. $$1 + a\,\dfrac{10}{s(s^2 + 3s + 12)} = 0$$: a root locus in the parameter $$a$$ for the loop function $$10/(s(s^2+3s+12))$$.

<p class="file"><span>questao5.m</span><a href="questao5.m">download</a></p>

```matlab
% Root locus with respect to the parameter a of G(s) = 10 (s + a) / (s (s+1)(s+2)).
% 1 + G = 0  <=>  s(s+1)(s+2) + 10 s + 10 a = 0  <=>  1 + a * 10 / (s (s^2 + 3s + 12)) = 0
s = tf('s');
L = 10 / (s * (s^2 + 3*s + 12));
rlocus(L);
grid on;
saveas(gcf, 'questao5.png');
```


<figure><img src="rl_q5.png" alt="Locus as … grows from 0: one pole leaves the origin to the left, and the complex pair starting at … moves to the right."><figcaption>Locus as \(a\) grows from 0: one pole leaves the origin to the left, and the complex pair starting at \(-1.5\pm 3.12j\) moves to the right.</figcaption></figure>

The pair crosses the imaginary axis at $$\omega = \sqrt{12}$$ when $$a = 3.6$$ (Routh: $$3\cdot 12 = 10a$$), so the loop is stable only for $$0 < a < 3.6$$.
