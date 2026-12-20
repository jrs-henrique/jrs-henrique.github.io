---
title: "Lab 11: SARSA and Q-learning"
description: "Model-free reinforcement learning, first on a corridor and then on the line-following robot."
order: 10
layout: code
kicker: "lab 11 / python + pygame"
tags: [reinforcement learning, SARSA, Q-learning, epsilon-greedy]
---

## Problem

Two model-free algorithms with a table $$Q(s,a)$$, both with an $$\varepsilon$$-greedy behaviour (theory in [Reinforcement learning](../../theory/reinforcement-learning/)):

1. a **test MDP**, a corridor of 10 cells with three actions (left, right, stop) and a goal at the right end, to check the code;
2. the **line-following robot**: the state is the discretised error of the line sensor (9 values) plus one state for "line lost", and the action is one of 9 values of angular speed, from $$-\omega_{max}$$ upward in equal steps. The reward is $$-(e/e_{max})^2$$ when the line is seen and $$-5$$ when it is lost, so the best policy is to stay on the line. Hyperparameters: $$\varepsilon = 0.05$$, $$\alpha = 0.1$$, $$\gamma = 0.99$$.

## Implementation

<p class="file"><span>reinforcement_learning.py</span></p>

```python
def epsilon_greedy_action(q, state, epsilon):
    num_actions = q.shape[1]
    if np.random.random() < epsilon:
        action = np.random.randint(num_actions)
    else:
        action = greedy_action(q, state)
    return action

def greedy_action(q, state):
    action = np.argmax(q[state])
    return action

class Sarsa(RLAlgorithm):
    def __init__(self, num_states, num_actions, epsilon, alpha, gamma):
        super().__init__(num_states, num_actions, epsilon, alpha, gamma)
    def get_greedy_action(self, state):
        return greedy_action(self.q, state)
    def learn(self, state, action, reward, next_state, next_action):
        current_q_value = self.q[state, action]
        next_q_value = self.q[next_state, next_action]
        td_error = reward + self.gamma * next_q_value - current_q_value
        updated_q_value = current_q_value + self.alpha * td_error
        self.q[state, action] = updated_q_value

class QLearning(RLAlgorithm):
    def __init__(self, num_states, num_actions, epsilon, alpha, gamma):
        super().__init__(num_states, num_actions, epsilon, alpha, gamma)
    def get_greedy_action(self, state):
        return greedy_action(self.q, state)
    def learn(self, state, action, reward, next_state, next_action):
        current_q_value = self.q[state, action]
        next_q_value = np.max(self.q[next_state])
        td_error = reward + self.gamma * next_q_value - current_q_value
        updated_q_value = current_q_value + self.alpha * td_error
        self.q[state, action] = updated_q_value
```


The only difference between the two is the line that builds the target: SARSA uses the action `next_action` that the exploring policy has already chosen, Q-learning uses the best action in the next state. (In `compute_greedy_policy_as_table` I had typed a `1.07` where the value should be `1.0`; it only marks the greedy action in a plot, so it did no harm, but it is wrong.)

## Results on the corridor

Both algorithms learn the right policy: go left from the first four cells, right from the next five, and stop at the end (the corridor is circular, so going left from cell 0 reaches the goal in one step). In text, the greedy policy of both runs is `[L, L, L, L, R, R, R, R, R, S]`.

## Line follower

Left column: SARSA. Right column: Q-learning, always with the same parameters.

<figure class="two"><img src="sarsa_return.png" alt=""><img src="ql_return.png" alt=""><figcaption>Discounted return per episode. SARSA (left) takes about 200 episodes to stop falling off the line (the deep spikes); Q-learning (right) needs about 30.</figcaption></figure>


<figure class="two"><img src="sarsa_q.png" alt=""><img src="ql_q.png" alt=""><figcaption>The learnt action-value tables (rows are states, columns are actions). The last row, the "line lost" state, is the darkest in both: that state is bad whatever the action.</figcaption></figure>


<figure class="two"><img src="sarsa_policy.png" alt=""><img src="ql_policy.png" alt=""><figcaption>The greedy policy of each table. Q-learning gives a regular staircase (the stronger the error, the stronger the steering), while the table of SARSA is more irregular, which fits its slower convergence.</figcaption></figure>


<figure class="two"><img src="sarsa_path.png" alt=""><img src="ql_path.png" alt=""><figcaption>Best path of the robot over the track. Both follow the line with small oscillations.</figcaption></figure>


## Discussion

- **Q-learning converged much faster than SARSA**, which is typical: its target uses the greedy action, so it does not carry the cost of the exploratory moves. SARSA learns the value of the $$\varepsilon$$-greedy policy itself and is slower to settle.
- The tables are similar because both algorithms are guaranteed to converge to the same optimum when $$\varepsilon \to 0$$; with $$\varepsilon = 0.05$$ the difference is small.
- A discretisation with only 9 states is crude, which is why the path oscillates around the line. A finer state, or a function approximator as in the next lab, would give a smoother path.
