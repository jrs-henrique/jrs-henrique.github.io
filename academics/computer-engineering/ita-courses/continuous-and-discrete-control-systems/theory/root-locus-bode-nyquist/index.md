---
title: "Root locus, Bode and Nyquist"
description: "Rules and worked results for the three graphical tools of classical control."
order: 5
layout: theory
kicker: "Theory · 5"
---

Three ways to read a loop transfer function $$KG(s)$$. The worked results below are from [Problem sets 7, 8 and 9](../../problem-sets/).

## Root locus

The closed-loop poles satisfy $$1 + KG(s) = 0$$, i.e. $$\angle G(s) = 180^\circ + 360^\circ k$$ and $$K = 1/\lvert G(s)\rvert$$. The branches start at the open-loop poles ($$K=0$$) and end at the zeros ($$K\to\infty$$) or at infinity.

> **Rules used.**
> - **Departure angle** from a complex pole $$p$$: $$\phi = 180^\circ + \sum \angle(p - z_i) - \sum_{q\neq p}\angle(p - p_q)$$.
> - **Imaginary-axis crossing:** from the Routh array (or substituting $$s = j\omega$$); the gain there is the stability limit.
> - **Breakaway / arrival points** on the real axis: $$\dfrac{d}{ds}\left(\dfrac{1}{G(s)}\right) = 0$$.
> - **Damping from a point on the locus:** $$\xi = \cos\angle(\text{pole})$$, then $$M_p = e^{-\pi\xi/\sqrt{1-\xi^2}}$$.
{: .def}

**Worked results** ([Set 7](../../problem-sets/set-7-root-locus/)):

- $$G = \dfrac{10}{(s^2+2s+2)(s+10)}$$: departure angle from $$-1+j$$ is $$180^\circ - (90^\circ + 6.34^\circ) = 83.66^\circ$$; the branch crosses the imaginary axis at $$\omega = \sqrt{22} = 4.69$$ rad/s with $$K = 24.4$$.
- $$G = \dfrac{1}{10}\dfrac{s+10}{s^2+2s+2}$$: departure angle $$96.34^\circ$$ (the zero at $$-10$$ now adds $$+6.34^\circ$$); the branch arrives on the real axis at $$-10-\sqrt{82} = -19.06$$ with $$K = 361.1$$.
- $$G = \dfrac{5}{s(s+2)(s+10)}$$ with $$M_p = 4.32\%$$ ($$\xi = 0.707$$): $$K \approx 3.31$$.

## Bode diagram

For a factor $$(s/a + 1)$$ the magnitude is flat up to $$a$$ and then rises $$+20$$ dB/decade (a pole: falls); the phase goes from $$0^\circ$$ at $$a/10$$ to $$\pm 90^\circ$$ at $$10a$$ (straight line in $$\log\omega$$). The asymptotic sketch is the sum of these pieces. For a complex pair the slope is $$\mp 40$$ dB/decade after $$\omega_n$$, with a resonance peak $$M_r = 1/(2\xi\sqrt{1-\xi^2})$$.

Frequency-domain specifications for a second-order loop: bandwidth $$\omega_b = \omega_n\sqrt{1 - 2\xi^2 + \sqrt{4\xi^4 - 4\xi^2 + 2}}$$ and peak $$M_r$$. For $$M_r = 0.3546$$ dB, $$\xi = 0.6$$ and for $$\omega_b = 6$$ rad/s, $$\omega_n = 5.225$$ rad/s ([Set 8, Q5](../../problem-sets/set-8-frequency-response/)).

**Sinusoidal steady state.** If $$y = G(s)\,d$$ with $$d(t) = A\sin(\omega t + \varphi)$$, then $$y_{ss}(t) = A\lvert G(j\omega)\rvert\sin(\omega t + \varphi + \angle G(j\omega))$$. **Noise rejection requirement** on the cruise control with $$G_N(s) = K/(ms + b + K)$$: $$\lvert G_N(j10)\rvert \le 0.1$$ together with $$e_\infty \le 0.1$$ gives $$450 \le K \le 1005.6$$.

## Nyquist criterion

For the contour that encloses the right half-plane, $$Z = N + P$$, where $$Z$$ is the number of unstable closed-loop poles, $$P$$ the number of unstable open-loop poles and $$N$$ the number of clockwise encirclements of $$-1$$ by $$KG(j\omega)$$. Poles of $$G$$ on the imaginary axis are bypassed with small semicircles of radius $$r$$ that are traced as part of the diagram ([Set 9](../../problem-sets/set-9-nyquist/)).

**Marginal stability.** For $$G = \dfrac{10(s-1)}{(s+2)(s+3)}$$ the Nyquist curve meets the negative real axis only at $$\omega = 0$$, where $$G(0) = -\dfrac{10}{6}$$. The point $$-1$$ is touched when $$K\cdot\dfrac{10}{6} = 1$$, so $$K = 3/5$$. For $$K > 3/5$$ the curve encircles $$-1$$ once clockwise ($$P = 0$$, so $$Z = 1$$) and the loop is unstable; for $$K < 3/5$$ it is stable. The right-half-plane zero is what makes *high* gain destabilising. This agrees with the closed-loop polynomial $$s^2 + (5+10K)s + 6 - 10K$$, whose constant term changes sign at $$K = 0.6$$.
