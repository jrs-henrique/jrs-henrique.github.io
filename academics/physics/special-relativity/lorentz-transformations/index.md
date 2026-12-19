---
title: Lorentz transformations
description: "How coordinates change between two inertial frames in relative motion."
date: 2026-12-19
---

Take two inertial frames, $$S$$ and $$S'$$. $$S'$$ moves at speed $$v$$ along the $$x$$ axis of $$S$$, and their origins coincide at $$t = t' = 0$$. Write

$$\beta = \frac{v}{c}, \qquad \gamma = \frac{1}{\sqrt{1-\beta^2}}.$$

An event with coordinates $$(t, x, y, z)$$ in $$S$$ has coordinates in $$S'$$

$$t' = \gamma\left(t - \frac{vx}{c^2}\right), \qquad x' = \gamma\,(x - vt), \qquad y' = y, \qquad z' = z.$$

In matrix form, with coordinates $$(ct, x)$$:

$$\begin{pmatrix} ct' \\ x' \end{pmatrix} = \begin{pmatrix} \gamma & -\gamma\beta \\ -\gamma\beta & \gamma \end{pmatrix} \begin{pmatrix} ct \\ x \end{pmatrix}.$$

## What stays the same

The interval is invariant:

$$s^2 = c^2t^2 - x^2 - y^2 - z^2 = c^2t'^2 - x'^2 - y'^2 - z'^2.$$

## Two consequences

- Time dilation: a clock at rest in $$S'$$ ticks slower in $$S$$, with $$\Delta t = \gamma\,\Delta\tau$$, where $$\Delta\tau$$ is the proper time.
- Length contraction: a rod of rest length $$L_0$$ has length $$L = L_0/\gamma$$ along the direction of motion.
