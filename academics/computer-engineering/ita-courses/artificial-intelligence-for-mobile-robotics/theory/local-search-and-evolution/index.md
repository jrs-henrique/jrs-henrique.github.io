---
title: "Local search and evolutionary optimisation"
description: "Gradient descent, hill climbing, simulated annealing, particle swarms, evolution strategies and CMA-ES."
order: 3
layout: theory
kicker: "Theory · 3"
---

The goal is to minimise (or maximise) a cost $$J(\theta)$$ over parameters $$\theta \in \mathbb{R}^n$$. The methods differ in what they need from $$J$$: a **gradient**, only **values**, and whether they keep one point or a population. Applied in [Lab 3](../../labs/lab-3-local-search/), [Lab 4](../../labs/lab-4-particle-swarm-optimisation/), [Lab 5](../../labs/lab-5-evolution-strategies/) and the [Flappy Bird project](../../projects/flappy-bird-cma-es/).

## Gradient descent

$$\theta_{k+1} = \theta_k - \alpha\,\nabla J(\theta_k).$$

It needs $$\nabla J$$ and a learning rate $$\alpha$$. If $$\alpha$$ is too large the iterates diverge or oscillate; if it is too small the descent is slow. For the least-squares cost $$J(\theta) = \dfrac{1}{2m}\sum_i (\theta_0 + \theta_1 t_i - v_i)^2$$ the gradient is

$$\nabla J = \frac{1}{m}\begin{bmatrix}\sum_i (\theta_0 + \theta_1 t_i - v_i) \\ \sum_i (\theta_0 + \theta_1 t_i - v_i)\,t_i\end{bmatrix}.$$

## Hill climbing

No gradient. At each step evaluate a set of neighbours of $$\theta$$ (here eight points on a circle of radius $$\Delta$$) and move to the best one, if it improves $$J$$. It stops at a **local minimum** of the neighbourhood. The precision of the answer is limited by $$\Delta$$, because the algorithm cannot land closer to the optimum than the grid of neighbours allows.

## Simulated annealing

Pick **one** random neighbour. If it is better, move. If it is worse by $$\Delta E = J(\theta') - J(\theta) > 0$$, move anyway with probability

$$P = e^{-\Delta E / T},$$

taken from the Boltzmann distribution of statistical physics. The temperature decreases with the iteration $$i$$, here as $$T = \dfrac{T_0}{1+\beta i^2}$$. At high $$T$$ the walk accepts almost anything and explores; at low $$T$$ it behaves like hill climbing.

<figure><img src="sa.png" alt="Left: the schedule used in the lab. Right: the probability of accepting a neighbour that is worse by …. With … the temperature is already tiny after a hundred iterations, so a worse step of … is hardly ever accepted afterwards."><figcaption>Left: the schedule used in the lab. Right: the probability of accepting a neighbour that is worse by \(\Delta E\). With \(T_0=\beta=1\) the temperature is already tiny after a hundred iterations, so a worse step of \(10^{-4}\) is hardly ever accepted afterwards.</figcaption></figure>


The price of escaping local minima is noise: the final point wanders around the optimum, which is why simulated annealing is the least precise of the three in the lab.

## Particle swarm optimisation (PSO)

A swarm of particles, each with a position $$x_i$$ and a velocity $$v_i$$, remembers its own best position $$p_i$$ and the best position of the whole swarm $$p_g$$. At every generation

$$v_i \leftarrow w\,v_i + \phi_p\,r_p\,(p_i - x_i) + \phi_g\,r_g\,(p_g - x_i), \qquad x_i \leftarrow x_i + v_i,$$

with $$r_p, r_g \sim U(0,1)$$. The three terms are inertia ($$w$$), memory of the particle ($$\phi_p$$, cognitive) and attraction to the swarm ($$\phi_g$$, social). The positions are clipped to the search box and the velocities to its size. PSO needs only function values and works well with noisy, simulated costs, which is why it was used to tune a robot controller.

## Evolution strategies

An evolution strategy keeps a **probability distribution** instead of points. The simple version used in the lab is the $$(\mu, \lambda)$$-SES with a Gaussian $$\mathcal{N}(m, C)$$:

1. **ask:** draw $$\lambda$$ samples $$x_i \sim \mathcal{N}(m, C)$$;
2. evaluate the fitness of each sample;
3. **tell:** keep the $$\mu$$ best and set

$$m' = \frac{1}{\mu}\sum_{i=1}^{\mu} x_{i:\lambda}, \qquad C' = \frac{1}{\mu}\sum_{i=1}^{\mu} (x_{i:\lambda} - m)(x_{i:\lambda} - m)^{\mathsf T}.$$

The covariance uses the *old* mean $$m$$. Then the next generation is drawn from $$\mathcal{N}(m', C')$$. If $$\mu$$ and $$\lambda$$ are small, the covariance shrinks too fast and the search stalls before it reaches the optimum (premature convergence); this is visible in the lab benchmark.

## CMA-ES

CMA-ES (covariance matrix adaptation) is an evolution strategy with the same *ask / tell* interface and three improvements that remove that weakness:

- the step size $$\sigma$$ is adapted separately from the shape of $$C$$, using the length of an *evolution path* (consecutive steps pointing the same way mean the step is too small);
- the covariance is updated with a learning rate and a weighted combination of the best samples, not replaced;
- the update also uses the path of the mean, which keeps the information of previous generations.

The result is an algorithm that is almost free of hyperparameters (only the initial $$m$$, $$\sigma$$ and the population size) and learns the local scale of the problem. It is the method of choice for low-dimensional, noisy, derivative-free problems such as tuning a controller.

## Choosing

| Method | Needs | Keeps | Good for |
|:---|:---|:---|:---|
| Gradient descent | $$\nabla J$$ | one point | smooth, convex costs |
| Hill climbing | $$J$$ | one point | cheap, tiny problems |
| Simulated annealing | $$J$$ | one point | many local minima, low precision is fine |
| PSO | $$J$$ | $$N$$ points | black-box simulation costs |
| CMA-ES | $$J$$ | a distribution | black-box, noisy costs with correlated parameters |
