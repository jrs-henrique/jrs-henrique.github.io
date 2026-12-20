---
title: "Lab 5: Evolution strategies"
description: "A simple (mu, lambda) evolution strategy compared with CMA-ES on four benchmark functions."
order: 5
layout: code
kicker: "lab 05 / python + numpy + cma"
tags: [evolution strategy, CMA-ES, benchmark functions, Monte Carlo]
---

## Problem

Implement the `tell()` method of a simple evolution strategy (SES) and compare it with the official CMA-ES on four 2D test functions: the **translated sphere** (one minimum, at $$(1, 2)$$), **Ackley**, **Rastrigin** and **Schaffer N.2** (many local minima). The theory is in [Local search and evolution](../../theory/local-search-and-evolution/).

The class draws $$\lambda$$ samples from a Gaussian $$\mathcal N(m, C)$$ in `ask()`. In `tell(fitnesses)` I sort the samples, keep the best $$\mu$$, set the new mean to their average and the new covariance to their scatter around the *previous* mean.

## Implementation

<p class="file"><span>simple_evolution_strategy.py</span></p>

```python
# method of class SimpleEvolutionStrategy (the rest of the class was given)
def tell(self, fitnesses):
indices = np.argsort(fitnesses)
best_samples = self.samples[indices[0: self.mu], :]

m = np.zeros(np.shape(self.m))

for i in range(self.mu):
  m += best_samples[i,:]
m = (1/self.mu) * m

C = np.zeros(np.shape(self.C))

for j in range(self.mu):
  vector = best_samples[j,:] - self.m
  vector2D = vector[np.newaxis]
  C += np.matmul(vector2D.T, vector2D)
C = (1/self.mu) * C
self.C = C
self.m = m

self.samples = np.random.multivariate_normal(self.m, self.C, self.population_size)
```


## Benchmark

The lab compares four algorithms: $$(3,6)$$-SES, $$(6,12)$$-SES, $$(12,24)$$-SES and CMA-ES with its default population (also 6). The metric is the mean fitness of the samples at each generation, averaged over Monte Carlo runs whose initial mean is drawn uniformly in $$[-3, 3]^2$$.

I re-ran the benchmark for this page, with my `tell()` and the `cma` package, in English (80 runs of 100 generations; 150 runs of 150 generations for Schaffer, which is very noisy):

<figure><img src="benchmark.png" alt="Mean fitness of the population along the generations. The vertical axes of the first three plots are logarithmic."><figcaption>Mean fitness of the population along the generations. The vertical axes of the first three plots are logarithmic.</figcaption></figure>


Mean fitness of the last generation:

| Function | (3,6)-SES | (6,12)-SES | (12,24)-SES | CMA-ES |
|:---|---:|---:|---:|---:|
| Translated sphere | 2.32 | 0.579 | 0.191 | 1.38e-17 |
| Ackley | 3.47 | 1.5 | 0.33 | 0.0322 |
| Rastrigin | 8.45 | 4.04 | 2.27 | 2.9 |
| Schaffer N.2 | 0.0165 | 0.0111 | 0.0131 | 0.0478 |

## Discussion

- **Translated sphere.** It has a single minimum, and CMA-ES goes to machine precision (the fitness falls below $$10^{-16}$$) while every SES stalls at a positive value: the small SES covariance shrinks faster than the mean approaches the optimum. The larger the population, the better the SES gets, because more samples give a better estimate of the direction.
- **Ackley.** The same ranking, with CMA-ES at $$0.03$$ and the large SES at $$0.33$$. The surface is smooth at large scale, so the search is not trapped.
- **Rastrigin.** This is the hard case: a grid of local minima. CMA-ES, whose step size shrinks, settles in one of them, while the $$(12,24)$$-SES, with its big population and larger covariance, ends *better* than CMA-ES on average. A larger population is the standard remedy against multimodality.
- **Schaffer N.2.** The fitness oscillates quickly, and all methods are noisy. The default CMA-ES is the worst of the four here, which suggests that its default settings are not tuned for this landscape.
- In short: for a smooth problem the adaptive step of CMA-ES is unbeatable; for a rugged one the population size matters more than the sophistication of the update.
