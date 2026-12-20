---
title: "Set 9: Nyquist criterion"
description: "Marginal gain from a Nyquist curve, a hand-sketch with an unstable pole, and a plot with detours around imaginary-axis poles."
order: 9
layout: code
kicker: "set 09 / MATLAB"
tags: [Nyquist criterion, encirclements, indentations]
---

Criterion: [Nyquist](../../theory/root-locus-bode-nyquist/): $$Z = N + P$$, with $$N$$ the clockwise encirclements of $$-1$$ by $$KG(j\omega)$$ and $$P$$ the unstable open-loop poles.

## Question 1: marginal gain

$$G(s) = \dfrac{10(s-1)}{(s+2)(s+3)}$$ in negative feedback with gain $$K > 0$$. $$P = 0$$. The Nyquist curve starts at $$G(0) = -10/6 = -1.67$$ on the negative real axis, goes around and ends at $$G(\infty) = 0$$ without crossing the negative real axis again. The critical point is touched when $$K\cdot 10/6 = 1$$:

$$K = \frac{3}{5}.$$

For $$K < 3/5$$ there are no encirclements (stable); for $$K > 3/5$$ there is one clockwise encirclement, $$Z = 1$$ (unstable). Check: the closed-loop polynomial is $$s^2 + (5 + 10K)s + 6 - 10K$$, whose last coefficient changes sign at $$K = 0.6$$.

<p class="file"><span>questao1.m</span><a href="questao1.m">download</a></p>

```matlab
function K = questao1()
% G(s) = 10 (s - 1) / ((s+2)(s+3)),  negative feedback with gain K.
% The Nyquist curve of G crosses the negative real axis only at w = 0,
% where G(0) = -10/6.  It touches -1/K when K * 10/6 = 1.
K = 6/10;
end
```


<figure><img src="nyq_q1.png" alt="Nyquist curves of … for … = 0.3, 0.6 and 1.2. The orange one passes through the critical point (red cross)."><figcaption>Nyquist curves of \(KG\) for \(K\) = 0.3, 0.6 and 1.2. The orange one passes through the critical point (red cross).</figcaption></figure>


## Question 2: sketch of $$G(s) = \dfrac{10}{(s+5)(s-2)}$$

One open-loop pole in the right half-plane, $$P = 1$$. At $$\omega = 0$$, $$G(0) = 10/(5\cdot(-2)) = -1$$: the curve starts exactly on the critical point. For $$\omega\to\infty$$, $$G\to 0$$ from the side given by the phase going to $$-180^\circ$$. With unit gain the loop is marginally stable; closed loop $$s^2 + 3s - 10 + 10K$$ is stable if and only if $$K > 1$$, which is when the curve must encircle $$-1$$ once counter-clockwise ($$N = -1$$, $$Z = N + P = 0$$).

<figure><img src="nyq_q2.png" alt="Nyquist diagram of Question 2: solid for …, dashed for the mirror image."><figcaption>Nyquist diagram of Question 2: solid for \(\omega > 0\), dashed for the mirror image.</figcaption></figure>


## Question 3: poles on the imaginary axis

$$G(s) = \dfrac{1}{(s+1)(s^2+4)}$$ has poles at $$\pm 2j$$, so the contour must bypass them with small semicircles to the right of radius $$r = 1/32$$. The six pieces of the contour are drawn in the colours of the statement: $$C_1$$ blue ($$\omega$$ from $$2+r$$ to $$\infty$$), $$C_2$$ red (its mirror), $$C_3$$ green (the large arc, which maps to the origin), $$C_4$$ magenta and $$C_5$$ black (detours around $$+2j$$ and $$-2j$$, which map to large arcs because $$G$$ blows up), $$C_6$$ cyan (the imaginary axis between the poles).

<p class="file"><span>nyquistQ3.m</span><a href="nyquistQ3.m">download</a></p>

```matlab
function nyquistQ3()
% Nyquist plot of G(s) = 1 / ((s+1)(s^2+4)), poles on the imaginary axis at +-2j,
% bypassed with semicircles of radius r = 1/32.
G = @(s) 1 ./ ((s + 1) .* (s.^2 + 4));
r = 1/32;
th = -pi/2 : 1e-3 : pi/2;

figure; hold on;
w = 2 + r : 1e-3 : 1000;
plot(real(G(1j*w)),  imag(G(1j*w)),  'b', 'LineWidth', 2);   % C1
plot(real(G(1j*w)), -imag(G(1j*w)),  'r', 'LineWidth', 2);   % C2 (mirror)
plot(real(G(1000*exp(-1j*th))), imag(G(1000*exp(-1j*th))), 'g', 'LineWidth', 2);  % C3, big arc
s4 = 2j + r*exp(1j*th);                                       % C4, detour around +2j
plot(real(G(s4)), imag(G(s4)), 'm', 'LineWidth', 2);
s5 = -2j + r*exp(1j*th);                                      % C5, detour around -2j
plot(real(G(s5)), imag(G(s5)), 'k', 'LineWidth', 2);
w = -2 + r : 1e-3 : 2 - r;
plot(real(G(1j*w)), imag(G(1j*w)), 'c', 'LineWidth', 2);      % C6, between the poles

axis equal; grid on; xlim([-6 6]); ylim([-5 5]);
legend('C1', 'C2', 'C3', 'C4', 'C5', 'C6');
xlabel('Re'); ylabel('Im');
end
```


<figure><img src="nyq_q3.png" alt="Nyquist plot with the indentations. The detours around the poles produce the half-circles of radius about 3.6 (the magnitude of … there is …)."><figcaption>Nyquist plot with the indentations. The detours around the poles produce the half-circles of radius about 3.6 (the magnitude of \(G\) there is \(1/(r\cdot 4\sqrt 5)\)).</figcaption></figure>


The original script used axis limits of $$\pm 50$$ that made the interesting parts of the curve tiny; here they are $$[-6, 6]\times[-5, 5]$$.
