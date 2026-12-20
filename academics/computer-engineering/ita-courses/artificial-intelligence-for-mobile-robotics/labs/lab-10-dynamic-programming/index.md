---
title: "Lab 10: Dynamic programming"
description: "Policy evaluation, value iteration and policy iteration on a stochastic grid world."
order: 9
layout: code
kicker: "lab 10 / python + numpy"
tags: [MDP, Bellman equation, value iteration, policy iteration]
---

## Problem

A 6 × 6 grid world with 6 random obstacles and a goal in the corner (5, 5). The five actions are STOP, UP, RIGHT, DOWN and LEFT. STOP always works. The others go in the intended direction with probability $$p_c$$ and otherwise end in one of the other valid cells with equal probability. Every step costs $$-1$$ and the goal ends the episode. The model is known, so the problem is solved by **dynamic programming**; the equations are in [Reinforcement learning](../../theory/reinforcement-learning/).

I wrote three functions: `policy_evaluation`, `value_iteration` and `policy_iteration` (the grid world and the greedy policy were given). The stopping rule is $$\max_s\,\lvert v_{k+1}(s) - v_k(s)\rvert < \epsilon$$ with $$\epsilon = 10^{-5}$$ or the maximum number of sweeps.

## Implementation

<p class="file"><span>dynamic_programming.py</span></p>

```python
def policy_evaluation(grid_world, initial_value, policy, num_iterations=10000, epsilon=1.0e-5):
    dimensions = grid_world.dimensions
    value = np.copy(initial_value)
    old_value = np.copy(value)
    condition = True
    n = 0
    while (condition == True and n < num_iterations):
      max_value = -inf
      for i in range(dimensions[0]):
        for j in range(dimensions[1]):
          current_state = (i,j)
          value[i][j] = 0
          for action in range(NUM_ACTIONS):
            r = grid_world.reward(current_state, action)
            value[i][j] += r * policy[i, j, action]
            for next_state in grid_world.get_valid_sucessors((i, j), action):
              transition_prob = grid_world.transition_probability(current_state, action, next_state)
              value[i][j] += policy[i, j, action] * grid_world.gamma * transition_prob * old_value[next_state]
          difference = fabs(value[i][j]-old_value[current_state])
          if difference > max_value:
            max_value = difference
      n += 1
      if max_value < epsilon:
        condition = False
      old_value = np.copy(value)
    return value

def value_iteration(grid_world, initial_value, num_iterations=10000, epsilon=1.0e-5):
    dimensions = grid_world.dimensions
    value = np.copy(initial_value)
    old_value = np.copy(value)
    condition = True
    n = 0
    while (condition == True and n < num_iterations):
      max_value = -inf
      for i in range(dimensions[0]):
        for j in range(dimensions[1]):
          current_state = (i,j)
          optimal_value = -inf
          for action in range(NUM_ACTIONS):
            auxiliar = 0
            r = grid_world.reward(current_state, action)
            auxiliar += r
            for next_state in grid_world.get_valid_sucessors((i, j), action):
              transition_prob = grid_world.transition_probability(current_state, action, next_state)
              auxiliar += grid_world.gamma * transition_prob * old_value[next_state]
            if auxiliar > optimal_value:
              optimal_value = auxiliar
          difference = fabs(optimal_value - value[i][j])
          value[i][j] = optimal_value
          if difference > max_value:
            max_value = difference
      n += 1
      if max_value < epsilon:
        condition = False
      old_value = np.copy(value)
    return value

def policy_iteration(grid_world, initial_value, initial_policy, evaluations_per_policy=3, num_iterations=10000,
                     epsilon=1.0e-5):
    value = np.copy(initial_value)
    policy = np.copy(initial_policy)
    old_value = np.copy(value)
    condition = True
    n = 0
    while(condition == True and n < num_iterations):
      value = policy_evaluation(grid_world, value, policy, evaluations_per_policy, epsilon)
      policy = greedy_policy(grid_world, value, epsilon)
      if np.max(np.fabs(value-old_value)) < epsilon:
        condition = False
      n += 1
      old_value = np.copy(value)
    return value, policy
```


One implementation point: in the *synchronous* style the sweep reads only `old_value`, so the order in which the states are visited does not matter. (In value iteration, `value[i][j]` is written as soon as it is computed, but the sums use `old_value`.)

## Results

Two cases: a deterministic world with no discount ($$p_c = 1$$, $$\gamma = 1$$), and a stochastic one with discount ($$p_c = 0.8$$, $$\gamma = 0.98$$). For each, the value of the *random* policy (STOP at the goal), and the optimal value with its greedy policy, found by value iteration and by policy iteration. Dark squares are obstacles; arrows show the greedy actions.

<figure><img src="dp.png" alt="Top row: …, …. Bottom row: …, …. Left: policy evaluation of the random policy. Centre: value iteration. Right: policy iteration. This is a re-run of my code, in English, with the same seed as the lab."><figcaption>Top row: \(p_c = 1\), \(\gamma = 1\). Bottom row: \(p_c = 0.8\), \(\gamma = 0.98\). Left: policy evaluation of the random policy. Centre: value iteration. Right: policy iteration. This is a re-run of my code, in English, with the same seed as the lab.</figcaption></figure>


| Case | $$v_{\text{random}}$$ at (0, 0) | $$v_*$$ at (0, 0), value iteration | Largest difference between the two optimal methods |
|:---|---:|---:|---:|
| $$p_c = 1$$, $$\gamma = 1$$ | −384.1 | −10.0 | 0 |
| $$p_c = 0.8$$, $$\gamma = 0.98$$ | −47.2 | −11.6 | $$1.9\times 10^{-5}$$ |

## Discussion

- **Value iteration and policy iteration agree**, as they must: both converge to $$v_*$$, and the difference ($$< 2\times 10^{-5}$$) is of the order of the tolerance.
- With a deterministic world the value of a cell is minus the number of steps to the goal (the optimal value at the far corner is exactly −10, the length of the shortest path), and several actions are tied in the open cells, which is why some arrows are drawn in pairs.
- The **random policy is terrible**: −384 with $$\gamma = 1$$, since a random walk needs hundreds of steps to hit a corner. The discount $$\gamma = 0.98$$ caps the damage (−47), because distant steps weigh less; this is the usual reason for the discount besides the mathematics of convergence.
- With $$p_c = 0.8$$ the optimal values are a little worse (−11.6 against −10), because some moves go astray.
