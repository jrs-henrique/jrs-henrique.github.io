---
title: "Reinforcement learning: DP, SARSA, Q-learning and DQN"
description: "From the Bellman equations with a known model to learning from experience with function approximation."
order: 5
layout: theory
kicker: "Theory · 5"
---

Applied in [Lab 10](../../labs/lab-10-dynamic-programming/), [Lab 11](../../labs/lab-11-sarsa-and-q-learning/) and [Lab 12](../../labs/lab-12-deep-q-learning/).

## Markov decision processes

An MDP is a tuple $$(\mathcal S, \mathcal A, p, r, \gamma)$$: states, actions, transition probabilities $$p(s'\vert s,a)$$, rewards $$r(s,a)$$ and a discount factor $$\gamma \in [0,1]$$. A **policy** $$\pi(a\vert s)$$ gives the probability of each action. The **return** is the discounted sum of rewards, $$G_t = \sum_{k\ge 0}\gamma^k R_{t+k+1}$$, and the goal is a policy that maximises its expectation.

The **value functions** satisfy the Bellman equations:

$$v_\pi(s) = \sum_a \pi(a\vert s)\Big[r(s,a) + \gamma\sum_{s'} p(s'\vert s,a)\,v_\pi(s')\Big],$$

$$v_*(s) = \max_a\Big[r(s,a) + \gamma\sum_{s'} p(s'\vert s,a)\,v_*(s')\Big], \qquad q_*(s,a) = r(s,a) + \gamma\sum_{s'}p(s'\vert s,a)\max_{a'}q_*(s',a').$$

## Dynamic programming (the model is known)

All three algorithms turn a Bellman equation into an update rule, applied to every state until the largest change is below a tolerance $$\epsilon$$. In the *synchronous* style the new values are computed only from the old ones.

- **Policy evaluation:** iterate the first equation for a fixed $$\pi$$. It converges to $$v_\pi$$ for $$\gamma < 1$$, or for $$\gamma = 1$$ if the goal is reached with probability one.
- **Value iteration:** iterate the *optimality* equation. It converges to $$v_*$$, and the optimal policy is greedy with respect to it.
- **Policy iteration:** alternate a few sweeps of evaluation with the greedy improvement $$\pi \leftarrow \text{greedy}(v)$$. It converges in few iterations because each improvement is a big step.

Both optimal methods must give the same $$v_*$$, which is a good test of an implementation. They need the model $$p$$ and the cost grows with the number of states, so they do not scale to large problems.

## Learning from experience (no model)

When $$p$$ and $$r$$ are unknown the agent must **act and learn**. To balance exploration and exploitation it uses an $$\varepsilon$$-greedy policy: with probability $$\varepsilon$$ a random action, otherwise the greedy one, $$\arg\max_a Q(s,a)$$.

After each step $$(s, a, r, s', a')$$ the table $$Q$$ is moved toward a *target* by a learning rate $$\alpha$$ (temporal-difference learning):

$$\text{SARSA:}\quad Q(s,a) \leftarrow Q(s,a) + \alpha\big[r + \gamma\,Q(s',a') - Q(s,a)\big]$$

$$\text{Q-learning:}\quad Q(s,a) \leftarrow Q(s,a) + \alpha\big[r + \gamma\,\max_{a'}Q(s',a') - Q(s,a)\big]$$

SARSA is **on-policy**: the target uses the action $$a'$$ that the exploring policy will really take, so it learns the value of the $$\varepsilon$$-greedy policy itself and is more careful near dangerous states. Q-learning is **off-policy**: the target uses the best action, so it learns $$q_*$$ while following any exploratory behaviour, and it usually converges faster.

## Deep Q-learning

For continuous states a table is impossible, so $$Q(s,a;\theta)$$ is a neural network with one output per action. It is trained by regression toward the Q-learning target,

$$y = r + \gamma\max_{a'}Q(s',a';\theta) \;\;(\text{just } r \text{ at the end of an episode}), \qquad \min_\theta\ \big(y - Q(s,a;\theta)\big)^2.$$

Two ideas make this stable. **Experience replay** stores the transitions in a buffer and trains on random mini-batches, which breaks the correlation between consecutive samples and reuses data. A decaying $$\varepsilon$$ moves the agent from exploration to exploitation as the network improves.

## Reward engineering

If the only reward is a prize at the goal, a random agent may never see it. A **shaped reward** adds hints that are available at every step. For the mountain-car task the lab adds a term that grows with the distance to the starting position and with the speed, so that the agent is rewarded for gathering energy by swinging, and a bonus of 50 when the car reaches the flag. Shaping speeds up learning but changes the problem, so the terms must be chosen so that the best behaviour under the new reward is still the behaviour wanted.
