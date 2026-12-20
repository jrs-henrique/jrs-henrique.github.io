---
title: "Lab 3: Local search optimisation"
description: "Gradient descent, hill climbing and simulated annealing fitting the rolling friction of a ball."
order: 3
layout: code
kicker: "lab 03 / python + numpy"
tags: [optimisation, gradient descent, hill climbing, simulated annealing]
---

## Problem

A ball rolls on the robot-soccer field and slows down because of rolling friction. Positions measured by the vision system of the team give the speed $$v_k$$ at each sample $$t_k$$, and the model is a line, $$v = v_0 + f\,t$$. The two parameters $$\theta = (v_0, f)$$ minimise the least-squares cost

$$J(\theta) = \frac{1}{2m}\sum_{k=1}^{m}\big(\theta_0 + \theta_1 t_k - v_k\big)^2.$$

The problem has an analytic answer (the normal equations, "MMQ" in Portuguese), which makes it a good test bed: the lab asks for three *generic* optimisers that know nothing about the ball, and their result is compared with the exact one. The theory is in [Local search and evolution](../../theory/local-search-and-evolution/).

## Implementation

All functions take the cost (and gradient or neighbourhood) as arguments, so they work on any problem. The stopping rule is the same for the three: $$J(\theta) < \epsilon$$ or a maximum number of iterations. Each one returns the point and the history of visited points, which is plotted over the level curves of $$J$$.

<p class="file"><span>lab3_optimisers.py</span></p>

```python
# Hyperparameters used by the lab
delta = 2.0e-3          # neighbourhood radius (hill climbing and annealing)
num_neighbors = 8       # hill climbing: 8-connected neighbours
temperature0, beta = 1.0, 1.0   # annealing schedule

def gradient_descent(cost_function, gradient_function, theta0, alpha, epsilon, max_iterations):
    theta = theta0
    history = [theta0]
    n = 0

    while cost_function(theta) > epsilon and n < max_iterations:
        theta = theta - alpha * gradient_function(theta)
        n = n + 1
        history.append(theta)

    return theta, history


def neighbors(theta):
    neighbors_list = []
    i = 0
    while i < num_neighbors:
        neighbors_list.append(np.array([theta[0] + delta*cos(i*pi/4), theta[1] +  delta*sin(i*pi/4)]))
        i = i + 1
    return neighbors_list


def hill_climbing(cost_function, neighbors, theta0, epsilon, max_iterations):
    theta = theta0
    history = [theta0]
    n = 0

    while cost_function(theta) > epsilon and n < max_iterations:
        best = None
        best_cost = inf
        for neighbor in neighbors(theta):
            if cost_function(neighbor) < best_cost:
                best = neighbor
                best_cost = cost_function(neighbor)
        if best_cost > cost_function(theta):
            return theta, history
        theta = best
        history.append(theta)
        n = n + 1

    return theta, history


def random_neighbor(theta):
    r_angle = random.uniform(-pi,pi)
    r_neighbor = np.array([theta[0]+delta*cos(r_angle), theta[1]+delta*sin(r_angle)])
    return r_neighbor


def schedule(i):
    T = temperature0/(1+beta * i**2)

    return T


def simulated_annealing(cost_function, random_neighbor, schedule, theta0, epsilon, max_iterations):
    theta = theta0
    history = [theta0]
    n = 0
    deltaE = 0

    while cost_function(theta) > epsilon and n < max_iterations:
        T = schedule(n)

        neighbor = random_neighbor(theta)
        deltaE = cost_function(neighbor)-cost_function(theta)
        if deltaE < 0:
            theta = neighbor
            history.append(theta)
        else:
            r = random.uniform(0.0, 1.0)
            if r <= exp(-deltaE/T):
                theta = neighbor
                history.append(theta)
        n = n+1

    return theta, history
```


## Results

Hyperparameters: $$\alpha = 0.1$$, $$\epsilon = 10^{-10}$$ and 1000 iterations for gradient descent and hill climbing; 5000 iterations for annealing; start at $$\theta = (0, 0)$$.

<figure class="two"><img src="gradient_descent.png" alt=""><img src="hill_climbing.png" alt=""><figcaption>Left: gradient descent follows the gradient straight to the valley floor and then crawls along it. Right: hill climbing makes steps of fixed length (the neighbourhood radius).</figcaption></figure>


<figure class="two"><img src="simulated_annealing.png" alt=""><img src="optimization_comparison.png" alt=""><figcaption>Left: simulated annealing, a noisy walk. Right: the three paths together over the cost contours.</figcaption></figure>


| Method | $$v_0$$ (m/s) | $$f$$ (m/s²) |
|:---|---:|---:|
| Least squares (exact) | 0.433373 | −0.101021 |
| Gradient descent | 0.433371 | −0.101018 |
| Hill climbing | 0.433411 | −0.101196 |
| Simulated annealing | 0.433977 | −0.101345 |

<figure><img src="fit_comparison.png" alt="The four fitted lines on the data. They cannot be told apart by eye."><figcaption>The four fitted lines on the data. They cannot be told apart by eye.</figcaption></figure>


## Discussion

- **Gradient descent** is the best: it uses the gradient and the cost is convex, so it agrees with the exact solution to five digits.
- **Hill climbing** is limited by the radius of the neighbourhood: its error ($$1.8\times 10^{-4}$$ in $$f$$) is smaller than $$\Delta = 2\times 10^{-3}$$, but it cannot do better without a smaller radius or a shrinking step.
- **Simulated annealing** is the least precise ($$6\times 10^{-4}$$ in $$v_0$$): it accepts worse points while the temperature is high, and with the schedule $$T = T_0/(1 + \beta i^2)$$ it is already cold after about a hundred iterations, so it ends as a random hill climb with a fixed step.
- For a convex, smooth cost like this one the gradient method wins easily. The other two matter when the cost has no gradient or many local minima, as in the next labs.
