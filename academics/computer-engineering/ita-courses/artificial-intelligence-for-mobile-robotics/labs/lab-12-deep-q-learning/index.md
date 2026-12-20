---
title: "Lab 12: Deep Q-learning"
description: "A DQN agent with experience replay and reward engineering solving the mountain car."
order: 11
layout: code
kicker: "lab 12 / python + keras + gym"
tags: [deep Q-network, experience replay, reward engineering, mountain car]
---

## Problem

In the **mountain car** the car sits in a valley and its engine is too weak to climb the right slope directly; it has to swing back and forth to gain speed. The state is the position and the velocity (continuous), and there are three actions: push left, do nothing, push right. The reward of the environment is $$-1$$ per step, so a random agent almost never sees a difference between episodes. The lab asks for a **deep Q-network** (theory in [Reinforcement learning](../../theory/reinforcement-learning/)) and for a *reward engineering* function that makes learning feasible.

## Implementation

The network has two hidden layers of 24 ReLU units and three linear outputs, one per action (747 parameters), trained with the mean squared error and Adam. The agent follows an $$\varepsilon$$-greedy policy. Parameters: $$\gamma = 0.95$$, $$\varepsilon$$ from 0.5 decaying by 0.98 per episode down to 0.01, learning rate $$10^{-3}$$, replay buffer of 4098 transitions, mini-batch of 32, 300 training episodes.

<p class="file"><span>dqn_agent.py</span></p>

```python
# methods of class DQNAgent (the rest of the class was given)
def make_model(self):

model = models.Sequential()

model.add(layers.Dense(24, activation=activations.relu, input_dim=self.state_size))
model.add(layers.Dense(24, activation=activations.relu))
model.add(layers.Dense(self.action_size, activation=activations.linear))

model.compile(loss=losses.mse, optimizer=optimizers.legacy.Adam(lr=self.learning_rate))
model.summary()
return model

def act(self, state):

if np.random.random() <= self.epsilon:
    action = np.random.randint(self.action_size)
else:
    action = np.argmax(self.model.predict(state))
return action
```


### Reward engineering

The original reward gives no hint of progress. The new one adds the squared distance from the start position and the squared speed, which pays the agent for gaining energy by swinging, and a bonus of 50 when the car passes $$x = 0.5$$ (the flag):

<p class="file"><span>utils.py</span></p>

```python
START_POSITION_CAR = -0.5

def reward_engineering_mountain_car(state, action, reward, next_state, done):
    r_modified = reward + (state[0]-START_POSITION_CAR)**2 + state[1]**2
    conditional_one = 0
    if next_state[0] >= 0.5:
        conditional_one = 1
    reward = r_modified + 50 * conditional_one
    return reward
```


## Results

<figure class="two"><img src="dqn_training.png" alt=""><img src="dqn_policy.png" alt=""><figcaption>Left: return of each training episode. For about 150 episodes the agent flounders near the bottom, and then it finds the solution and stays on it (with some relapses caused by exploration). Right: the policy learnt by the network over the whole state space: blue is left, green is right, red is no push. The spiral boundary is the classic swing-up strategy: push in the direction of the velocity.</figcaption></figure>


<figure><img src="dqn_eval.png" alt="Return of 30 test episodes with the trained network (no exploration). 27 of the 30 reach the best return, about 37.5; three episodes end near −19, the failures."><figcaption>Return of 30 test episodes with the trained network (no exploration). 27 of the 30 reach the best return, about 37.5; three episodes end near −19, the failures.</figcaption></figure>


## Discussion

- The training curve is noisy and the solution appears late (after about 150 episodes). This is the nature of DQN: the target moves with the network, and the first successful episodes are rare events.
- The learnt policy has the expected structure: when the car moves left it pushes left, and when it moves right it pushes right, which pumps energy into the oscillation.
- The reward engineering is the key. Without a hint of progress the agent has no gradient to follow. The price is that the engineered reward is not the true objective, so the *returns* in the plots are in the units of the modified reward, not in steps.
- Three failures in 30 test episodes show that the network is good but not perfect; more training episodes or a larger replay buffer would probably remove them.
