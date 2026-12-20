---
title: "Flappy Bird controller tuned with CMA-ES"
description: "A four-gain discrete controller for Flappy Bird, tuned by CMA-ES, and a look at noisy fitness and overfitting to random seeds."
order: 1
layout: code
kicker: "python / pygame / cma"
tags: [CMA-ES, control, noisy fitness, overfitting]
---

A tiny controller for the **Flappy Bird** clone of the control course ([CMC-12](../../../continuous-and-discrete-control-systems/)): the bird has a single, *discrete* command (flap or not), and the four gains of a PD-like law are found by **CMA-ES** ([Lab 5](../../labs/lab-5-evolution-strategies/)) which plays the game in a loop. The cost is the survival time, a number that changes from game to game because the pipes are random, and that makes this a good small lesson about noisy fitness.

## The controller

The game integrates the bird as a point mass under gravity $$g = 700$$, and a flap sets the vertical speed by a fixed amount. Seen as a control problem, the force that the bird "should" apply is a law with the height error $$H_r - H$$, the vertical speed $$\dot H$$, a gravity compensation, and a term in the distance $$x$$ to the next pipe:

$$u = K_v(0 - \dot H) - m g + K_x x + \operatorname{sat}\big(K_p (H_r - H)\big)$$

The proportional part is **saturated** at $$+7000$$, and when it asks to go down by more than $$3000$$ the command is pushed far below the threshold (the bird must not flap). As the command is binary, the bird flaps when $$u$$ is above a threshold $$1300 + 400\tanh(0.5 K_t)$$, which keeps the threshold in $$(900, 1700)$$ whatever the optimiser tries. The four numbers $$K_p, K_v, K_x, K_t$$ are all that CMA-ES has to find.

<p class="file"><span>PVDiscreteControlCMAES.py</span><a href="PVDiscreteControlCMAES.py">download</a></p>

```python
import numpy as np
from World import *   # game world and constants (GRAVITY, ...), from the course code


def PV_Discrete_Control_CMAES(world, params):
    """Flap / do not flap, from four gains found by CMA-ES."""
    g = GRAVITY
    m = world.getBirdMass()

    Kp = params[0]                                   # height error
    Kv = params[1]                                   # vertical speed
    Kx = params[2]                                   # distance to the next pipe
    F_threshold = 1300 + 400 * np.tanh(0.5 * params[3])

    Hr = world.getNextGapPosition()                  # reference height: centre of the gap
    H = world.getBirdHeight()
    x = world.getNextPipeDistance()
    Hdot_r = 0
    Hdot = world.getBirdSpeed()

    # PD-like part without the proportional term
    u = Kv * (Hdot_r - Hdot) - m * g + Kx * x

    # Proportional term with saturation and amplification
    if Kp * (Hr - H) > 7000:
        u += 7000                                    # saturated
    elif Kp * (Hr - H) < -3000:
        u -= 20000                                   # far above the gap: never flap
    else:
        u += Kp * (Hr - H)

    # The bird only has a discrete command: flap if the force passes a threshold
    if u > F_threshold:
        world.getMyBird().fly(True)
```


## The optimisation loop

<figure><img src="cmaes.png" alt="One generation of the loop: sample candidates, play the game, average the survival time, update the distribution."><figcaption>One generation of the loop: sample candidates, play the game, average the survival time, update the distribution.</figcaption></figure>


Each candidate is evaluated by copying the game to a private folder, running it headless **five times**, and averaging minus the survival time. `SequentialOPT` is a thin wrapper around `cma.CMAEvolutionStrategy` with a population of 6 and an initial step of 30; it writes the best sample and a plot of the fitness at every generation.

<p class="file"><span>cost_functions.py</span></p>

```python
def flappy_bird(root_dir, path):
    parallelnumber = int(path.split('_')[1])
    shutil.copytree(root_dir + 'flappy_bird/', root_dir + path + '/flappy_bird/')

    reward = 0
    for i in range(5):                                   # five games per candidate
        subprocess.run(['python3', 'CMAES.py'], cwd=root_dir + 'simulation_%d/flappy_bird/' % parallelnumber,
                       stdout=subprocess.PIPE, stderr=subprocess.PIPE)
        interface = open(root_dir + 'simulation_%d/flappy_bird/interface.txt' % parallelnumber, 'r')
        reward += float(interface.readline())            # minus the survival time
    reward /= 5

    shutil.rmtree(root_dir + 'simulation_%d' % parallelnumber, ignore_errors=True)
    return reward
```


<p class="file"><span>SequentialOPT.py (core loop)</span></p>

```python
es = cma.CMAEvolutionStrategy(initial_guess, initial_sigma, {'popsize': 6})
while True:
    samples = es.ask()
    fitness = np.array([cost_function(s) for s in samples])   # lower is better
    es.tell(samples, fitness)
    if check_stop():                                          # the file stop.txt says "true"
        break
```


## What the repository really contains

I want to be accurate here, because it is easy to oversell an optimiser. The folder with the project holds only a **short test run** of this loop (the log starts on 11 May 2023, the fitness plot spans a few generations and goes from $$-0.4$$ to $$-3.9$$ s). The best vector stored there, $$(K_p, K_v, K_x, K_t) = (-58.4, -29.6, -29.6, -38.2)$$, survives between 1.4 s and 6.4 s on five games that I replayed with a headless copy of the game. So that run was the **set-up** of the experiment, not a converged result.

## A converged run, and a trap

To see what the method gives, I re-ran the same CMA-ES (population 8, $$\sigma_0 = 30$$, start at zero) in a headless copy of the game, with the survival time capped at 100 s so that each evaluation stays short.

**First attempt: five fixed worlds.** If the five games always use the same random seeds, the cost is deterministic, and CMA-ES solves it quickly: after only 5 generations all five worlds survive the 100 s cap. But on 16 worlds that it had never seen, the same vector survived between 3 s and 300 s, with a mean of about 120 s. The optimiser had learned *those five games*, not how to play.

**Second attempt: fresh worlds every generation.** Now every generation draws five new seeds, so a candidate cannot memorise anything, and the fitness is noisy.

<figure><img src="conv.png" alt="Survival time of the best candidate and the mean of the population, against the generation. The mean of the population lags the best candidate, and both are noisy because every generation has new worlds."><figcaption>Survival time of the best candidate and the mean of the population, against the generation. The mean of the population lags the best candidate, and both are noisy because every generation has new worlds.</figcaption></figure>


The final mean of the search distribution was $$(K_p, K_v, K_x, K_t) = (-84.8, -26.9, -12.1, 43.1)$$. On 16 unseen worlds (cap 300 s) it survived:

<figure><img src="held.png" alt="Survival time on 16 worlds that were never used for training."><figcaption>Survival time on 16 worlds that were never used for training.</figcaption></figure>


The mean is about **97 s**, from 5 s to the 300 s cap, so it is not better than the fixed-seed vector on this test (about 120 s): with 80 generations of five games, the noise is still large, and the honest conclusion is that this controller family reaches *tens of seconds to minutes* of flight but not a reliable one. More games per candidate, or a longer run, would be the next step.

## Discussion

- The fitness here is a **random variable**: with five games per candidate, a good score may be luck. Averaging more games, or using common random numbers for the whole population in a generation, makes the comparison between candidates fair.
- **Fixed seeds** make the search fast and are the right choice to debug, but the result must always be tested on unseen worlds, which is the same idea as the validation set of the neural-network labs.
- The cap on the survival time is a practical choice: without it, a good controller makes a single evaluation as long as the game itself (the game ends at 1200 s).
- In control terms, the optimiser is tuning a PD law with feed-forward through a *non-differentiable* system (binary command, random disturbances). That is exactly the situation where a derivative-free method is the easy option.
