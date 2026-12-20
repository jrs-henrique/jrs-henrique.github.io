---
title: "Set 8: Bode diagrams and frequency response"
description: "Sinusoidal steady state, a hand-sketch Bode function, noise and error requirements, and a bandwidth/resonance design."
order: 8
layout: code
kicker: "set 08 / MATLAB"
tags: [Bode diagram, sinusoidal steady state, bandwidth, resonance peak]
---

Theory: [Bode diagram](../../theory/root-locus-bode-nyquist/).

## Question 1: sinusoidal disturbance on a PD position loop

PD controller $$K_p + K_ds$$ around the plant $$\dfrac{1}{s(ms+b)}$$, disturbance $$d(t) = A_d\sin(\omega t + \varphi_d)$$ entering at the plant input, zero reference. The transfer function from $$d$$ to $$y$$ is $$H(s) = \dfrac{1}{ms^2 + (b+K_d)s + K_p}$$. In sinusoidal steady state

$$y_{ss}(t) = A_d\,\lvert H(j\omega)\rvert\,\sin\big(\omega t + \varphi_d + \angle H(j\omega)\big), \quad \lvert H(j\omega)\rvert = \frac{1}{\sqrt{(K_p - m\omega^2)^2 + ((b+K_d)\omega)^2}}.$$

The phase is $$-\operatorname{atan2}\big((b+K_d)\omega,\, K_p - m\omega^2\big)$$. (A plain `atan` is wrong once $$K_p - m\omega^2 < 0$$, i.e. above the natural frequency, because it ignores the quadrant: the phase there must go beyond $$-90^\circ$$.) Using the complex number $$H(j\omega)$$ directly avoids the issue.

<p class="file"><span>questao1.m</span><a href="questao1.m">download</a></p>

```matlab
function y = questao1(w, Ad, phid, Kp, Kd, m, b)
% PD loop on the plant 1/(s (m s + b)), input disturbance d(t) = Ad sin(w t + phid),
% zero reference:  Y/D = 1 / (m s^2 + (b + Kd) s + Kp).
% Sinusoidal steady state: amplitude * |H(jw)|, phase + angle(H(jw)).
re = Kp - m*w^2;
im = (b + Kd)*w;
H = 1 / (re + 1j*im);                         % H(jw)
y = @(t) Ad * abs(H) * sin(w*t + phid + angle(H));
end
```


## Question 2: hand-sketched Bode of $$G(s) = \dfrac{2(s+10)}{s^2 + 2s + 2}$$

- DC gain: $$2\cdot 10/2 = 10$$, i.e. 20 dB.
- Complex poles: $$\omega_n = \sqrt 2 = 1.41$$ rad/s, $$\xi = 0.707$$ (no resonance peak): the magnitude falls 40 dB/decade after 1.41.
- Real zero at 10 rad/s: the slope changes by $$+20$$ dB/decade, to $$-20$$ dB/decade.
- Phase: $$0^\circ$$ at low frequency, the pair takes it down to $$-180^\circ$$ and the zero brings it back up by $$+90^\circ$$, reaching a minimum near $$-130^\circ$$ and ending at $$-90^\circ$$.

<figure><img src="bode_q2.png" alt="Exact Bode plot (blue) with the asymptotic sketch of the magnitude (dashed)."><figcaption>Exact Bode plot (blue) with the asymptotic sketch of the magnitude (dashed).</figcaption></figure>


## Question 3: Bode approximation as a function

A function that returns the straight-line approximation for systems with only real, left-half-plane zeros and poles: each corner at $$a$$ changes the magnitude slope by $$\pm 20$$ dB/decade, and the phase changes linearly (in $$\log\omega$$) by $$\pm 90^\circ$$ between $$0.1a$$ and $$10a$$.

<p class="file"><span>questao3.m</span><a href="questao3.m">download</a></p>

```matlab
function [magnitude, fase] = questao3(sys, w)
% Asymptotic ("hand sketch") Bode approximation for a system with only real
% zeros and poles in the left half-plane.
% magnitude in dB: corner at |a|, slope +-20 dB/dec afterwards
% phase in degrees: straight line from 0.1|a| to 10|a| (+-45 deg/dec)
[z, p, k] = zpkdata(sys, 'v');

g0 = k * prod(z) / prod(p);                   % DC gain (real)
dc = 20 * log10(abs(g0));
ph0 = 180 * (g0 < 0);                         % a negative gain adds 180 deg

magnitude = zeros(size(w));
fase = zeros(size(w));
for i = 1:length(w)
    wi = w(i);
    mag = dc;
    ph = ph0;
    for a = abs(real(z))'
        if wi >= a, mag = mag + 20*log10(wi/a); end
        ph = ph + 90 * min(max(log10(wi/(0.1*a)) / 2, 0), 1);
    end
    for a = abs(real(p))'
        if wi >= a, mag = mag - 20*log10(wi/a); end
        ph = ph - 90 * min(max(log10(wi/(0.1*a)) / 2, 0), 1);
    end
    magnitude(i) = mag;
    fase(i) = ph;
end
end
```


Two fixes compared with my first version: the DC gain is now computed as `abs(k*prod(z)/prod(p))` (before, an odd number of poles made the argument of `log10` negative and the result complex), and a negative gain adds $$180^\circ$$ to the phase.

## Question 4: gain range for error and noise

$$P$$ control $$K$$ of $$G = 1/(ms + b)$$ ($$m = 1000$$, $$b = 50$$), with measurement noise $$N(s)$$ added at the output. Requirements:

- $$e_\infty \le 0.1$$ for a unit step: $$e_\infty = \dfrac{1}{1 + K/b} \le 0.1 \Rightarrow K \ge 9b = 450$$.
- $$\lvert G_N(j10)\rvert \le -20$$ dB, with $$G_N = -\dfrac{K}{ms + b + K}$$: $$K^2 \le 0.01\big((b+K)^2 + (10m)^2\big)$$, so $$0.99K^2 - K - 1\,000\,025 \le 0$$ and $$K \le 1005.56$$.

So $$450 \le K \le 1005.6$$ (exactly $$9050/9$$).

<p class="file"><span>questao4.m</span><a href="questao4.m">download</a></p>

```matlab
function [Kmin, Kmax] = questao4()
% P control of G = 1/(m s + b), measurement noise at the output.
m = 1000;  b = 50;
% e_inf = 1/(1 + K/b) <= 0.1   ->   K >= 9 b
Kmin = 9 * b;                          % 450
% |GN(jw)| = K / |j m w + b + K| <= 0.1 at w = 10 rad/s
%   K^2 <= 0.01 ((b+K)^2 + (m w)^2)  ->  0.99 K^2 - 0.02 b K - 0.01 (b^2 + (m w)^2) <= 0
w = 10;
a2 = 0.99;  a1 = -0.02*b;  a0 = -0.01*(b^2 + (m*w)^2);
Kmax = (-a1 + sqrt(a1^2 - 4*a2*a0)) / (2*a2);   % 1005.6
end
```


## Question 5: line follower from frequency-domain specifications

With $$v = 1$$ m/s the closed loop of the line follower is $$G(s) = \dfrac{K_yK_\psi}{s^2 + K_\psi s + K_yK_\psi}$$. The peak $$M_r = 0.3546$$ dB corresponds to $$1/(2\xi\sqrt{1-\xi^2}) = 1.0417$$, so $$\xi = 0.6$$. The bandwidth (−3 dB) of a standard second-order system is $$\omega_b = \omega_n\sqrt{1 - 2\xi^2 + \sqrt{4\xi^4 - 4\xi^2 + 2}}$$; for $$\omega_b = 6$$ this gives $$\omega_n = 5.2254$$ rad/s, and then

$$K_y = \frac{\omega_n}{2\xi} = 4.354, \qquad K_\psi = 2\xi\omega_n = 6.270.$$

(I checked numerically: the resulting $$\lvert G(j\omega)\rvert$$ has a peak of 0.3546 dB and falls to $$-3$$ dB at 6.00 rad/s.)

<p class="file"><span>questao5.m</span><a href="questao5.m">download</a></p>

```matlab
function [Kp, Kpsi] = questao5()
% Line follower with v = 1 m/s:  G(s) = Kp Kpsi / (s^2 + Kpsi s + Kp Kpsi)
% Mr = 1 / (2 xi sqrt(1 - xi^2)) = 0.3546 dB  ->  xi = 0.6
% wb = wn sqrt(1 - 2 xi^2 + sqrt(4 xi^4 - 4 xi^2 + 2)) = 6 rad/s
xi = 0.6;
wn = 6 / sqrt(1 - 2*xi^2 + sqrt(4*xi^4 - 4*xi^2 + 2));    % 5.2254
Kp = wn / (2*xi);        % 4.354
Kpsi = 2*xi*wn;          % 6.270
end
```
