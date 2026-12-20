---
title: "Reward engineering for univector-field parameters with CMA-ES"
description: "A short paper on optimising the navigation parameters of a robot-soccer team with a control-based reward."
order: 2
layout: code
kicker: "exam project / python + c++ / paper"
tags: [CMA-ES, reward engineering, univector field, robot soccer]
---

The exam of the course was a short paper, written with a colleague, *Reward engineering applied to an optimization of Univector Field Parameters Using CMA-ES*. It builds on the work of Baldão, Maximo and Yoneyama (SBR/LARS 2021) on optimising the navigation parameters of the ITAndroids team, which plays in the IEEE Very Small Size Soccer league (3 against 3, cubic robots with 7.5 cm sides). The team simulator and the agent code belong to the team, so this page describes the idea and shows only the optimiser driver.

## Background

**Univector field navigation.** The path planner assigns to every point of the field a *direction*, and the robot just turns to it. The field is the combination of two others:

- a **move-to-goal** field, made of two hyperbolic spirals that lead the robot to the target with the desired final heading; its shape is set by the radius $$d_e$$ and a constant $$K_r$$;
- an **avoid-obstacle** field, a repulsive field around a *virtual* obstacle that is shifted by the relative velocity (gain $$K_0$$), so the robot avoids where the obstacle will be.

They are blended by a Gaussian weight $$G(R' , \sigma)=e^{-R'^2/2\sigma^2}$$ of the distance to the obstacle, and the avoid field alone takes over below a distance $$d_{min}$$. Ten parameters decide the final behaviour ($$d_e$$, $$K_r$$, $$\sigma$$, $$d_{min}$$, $$K_e$$, $$K_0$$, and the same kind of values for the lines, the opponent and the ball).

**CMA-ES** (see [Local search and evolution](../../theory/local-search-and-evolution/)) searches these ten numbers. Each evaluation is a set of simulated matches of two attackers against defenders, and the cost is the **time the attackers take to score**.

## The idea: reward engineering

A cost that only counts the time to score is *sparse*: a match is a long sequence of decisions, and the final time says little about which parameter made the path bad. The paper adds a **dense** term that comes from the control of the robot: at every control step, the angle that the univector field asked for is compared with the angle that the robot really has, and the difference is accumulated over the trajectory.

> **Cost.** $$f = t_{score} + \sum_k (\text{number of remaining steps}) \cdot \lvert\Delta\theta_k\rvert$$, in effect: errors at the beginning of a trajectory are added more times, so the optimiser is pushed to avoid early deviations, which would propagate to the rest of the path.
{: .def}

Two helper functions do the work: one computes the smaller absolute difference between two angles (an angle $$\theta$$ and $$2\pi - \theta$$ are the same direction), and the other sums the differences of a whole trajectory. Three experiments were compared: **(i)** no engineering (the time alone), **(ii)** the deviation term for one attacker, **(iii)** for both attackers.

## The optimiser driver

A script writes the ten parameters to the configuration file of the team, starts the simulator with the three processes (the attacker under optimisation and two defenders), waits for the attacker's process to finish, and reads the cost back.

<p class="file"><span>run_extreme_optimization.py (cost function)</span></p>

```python
def cost_function(x):
    wr = open("../configs/trajectory_planner/univector/univector_shoot.conf", 'w')
    parameters = "de:" + str(round(x[0], 4)) + "\nKr:" + str(round(x[1], 4)) + "\nsigma:" + str(
        round(x[2], 4)) + "\ndmin:" + str(round(x[3], 4)) + "\nKe:" + str(round(x[4], 4)) + "\nK0:" + str(
        round(x[5], 4)) + "\nsigmaLine:" + str(round(x[6], 4)) + "\ndminLine:" + str(
        round(x[7], 4)) + "\nsigmaOpponent:" + str(round(x[8], 4)) + "\nsigmaBall:" + str(round(x[9], 4)) + "\n"
    wr.write(parameters)
    wr.close()
    run_simulator()
    output = open("../source/tools/optimization/univector/cost_extreme_optimization.conf", "r")
    val = float(output.readline().split(' ')[0])
    return val
```


`cma.fmin` runs for 50 iterations from a hand-made initial guess with $$\sigma_0 = 0.1$$ and non-negative bounds:

<p class="file"><span>run_extreme_optimization.py (main)</span></p>

```python
def main():
    options = {
        'maxiter': 50,  # maximum number of iterations
        'bounds': [[0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], None]
        # bounds: [lower bounds, upper bounds]
    }
    sigma_start = 0.1
    x_start = [0.20, 0.32, 0.00, 0.05, 2.87, 0.04, 0.00, 0.00, 0.00, 0.55]

    res = cma.fmin(cost_function, x_start, sigma_start, options, callback=callback)

    print(res[0])
```


## Results

Optimised parameters of the three experiments (3 significant digits):

| Parameter | (i) no engineering | (ii) one attacker | (iii) both attackers |
|:---|---:|---:|---:|
| $$d_e$$ | 0.107 | 0.155 | 0.125 |
| $$K_r$$ | 0.335 | 0.28 | 0.449 |
| $$\sigma$$ | 0.0739 | 0.0335 | 0.000104 |
| $$d_{min}$$ | 0.114 | 0.0266 | 0.0317 |
| $$K_e$$ | 2.88 | 2.82 | 2.92 |
| $$K_0$$ | 0.0513 | 0.0369 | 0.15 |
| $$\sigma'$$ | 0.0422 | 0.0386 | 0.000375 |
| $$d'_{min}$$ | 0.0053 | 0.0938 | 0.0444 |
| $$\sigma_{Opponent}$$ | 0.000924 | 0.035 | 0.00626 |
| $$\sigma_{Ball}$$ | 0.399 | 0.564 | 0.576 |

The parameters change a lot from one experiment to the other, which shows that the extra term does steer the search toward different, control-aware solutions.

<figure class="two"><img src="f_none.png" alt=""><img src="f_one.png" alt=""><figcaption>Best value of the cost against the CMA-ES iteration. Left: no reward engineering (the best cost goes from 11 s to about 9.5 s). Right: deviation term on one attacker.</figcaption></figure>


<figure><img src="f_two.png" alt="Deviation term on both attackers."><figcaption>Deviation term on both attackers.</figcaption></figure>


## Discussion

- The three curves are **not directly comparable**: with the new term the cost includes the accumulated deviation, so its values are larger, which is why the paper observes that the best cost "increases" when the engineering is added.
- None of the runs approached zero. The 50 iterations took about 2 hours each in the accelerated simulator, and the paper suggests 200 iterations for better results.
- Whether the engineered cost produces *better play* (more goals, a shorter real time to score) needs a fair test of the parameters on the same cost; the paper does not include one, and I would do it before claiming an improvement.
- The practical lesson is the one of the reinforcement-learning labs: shaping the reward gives the optimiser more information per simulation, but the shaped cost must be checked against the true objective.
