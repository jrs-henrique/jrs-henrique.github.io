---
title: "Lab 4: Particle swarm optimisation"
description: "Tuning the speed and the PID gains of a line-following robot with a particle swarm."
order: 4
layout: code
kicker: "lab 04 / python + pygame"
tags: [PSO, population-based optimisation, PID, line follower]
---

## Problem

A differential-drive robot follows a line with a sensor array. A PID controller turns the line error into an angular speed, and the robot goes forward at a constant speed. Four numbers decide how well it works: the **forward speed** and the three PID gains $$K_p, K_i, K_d$$. The lab asks for a particle swarm optimiser that finds them by trial and error in simulation. The theory is in [Local search and evolution](../../theory/local-search-and-evolution/).

The swarm works as an *ask / tell* object: `get_position_to_evaluate()` returns the next particle to try, the simulator runs an episode with it, and `notify_evaluation(quality)` reports the result. When all the particles of a generation have been evaluated the swarm moves them.

## Implementation

<p class="file"><span>particle_swarm_optimization.py</span><a href="particle_swarm_optimization.py">download</a></p>

```python
class Particle:
    def __init__(self, lower_bound, upper_bound):
        self.lower_bound = lower_bound
        self.upper_bound = upper_bound
        self.position = np.zeros(np.size(lower_bound))
        self.velocity = np.zeros(np.size(lower_bound))
        self.best = None
        self.best_value = -inf

class ParticleSwarmOptimization:
    def __init__(self, hyperparams, lower_bound, upper_bound):
        self.lower_bound = lower_bound
        self.upper_bound = upper_bound
        self.hyperparams = hyperparams
        self.best_global = None
        self.best_global_value = -inf
        self.i = 0
        self.particles = []
        for j in range(self.hyperparams.num_particles):
            self.particles.append(Particle(lower_bound, upper_bound))

        self.delta = upper_bound - lower_bound
        for i in range(len(self.particles)):
            self.particles[i].position = np.random.uniform(lower_bound, upper_bound)
            self.particles[i].velocity = np.random.uniform(-self.delta, self.delta)

    def get_best_position(self):
        return self.best_global

    def get_best_value(self):
        return self.best_global_value

    def get_position_to_evaluate(self):
        return self.particles[self.i].position

    def advance_generation(self):
        self.i = 0
        w = self.hyperparams.inertia_weight
        phip = self.hyperparams.cognitive_parameter
        phig = self.hyperparams.social_parameter
        for particle in self.particles:
            rp = random.uniform(0.0, 1.0)
            rg = random.uniform(0.0,1.0)
            particle.velocity =  w * particle.velocity + phip * rp * (particle.best - particle.position) + phig * rg * (self.best_global - particle.position)
            particle.position = particle.position + particle.velocity
            particle.position = np.minimum(np.maximum(particle.position, self.lower_bound), self.upper_bound)
            particle.velocity = np.minimum(np.maximum(particle.velocity, -self.delta), self.delta)

    def notify_evaluation(self, value):
        if value > self.particles[self.i].best_value:
            self.particles[self.i].best_value = value
            self.particles[self.i].best = self.particles[self.i].position
            if value > self.best_global_value:
                self.best_global_value = value
                self.best_global = self.particles[self.i].position
        self.i = self.i + 1
        if self.i == self.hyperparams.num_particles:
            self.advance_generation()
```


Two details matter. The best positions are stored when a particle improves, and **positions are clipped to the search box and velocities to its size**, so that no particle leaves the allowed range of the gains. At the first generation `particle.best` is still `None`, but `advance_generation` only runs after every particle has been evaluated, so it is always set by then.

## Test on a quadratic

Before the robot, the swarm is tested on $$-\big((x_0-1)^2 + (x_1-2)^2 + (x_2-3)^2\big)$$, whose maximum is at $$(1, 2, 3)$$. With 40 particles, $$w = 0.7$$, $$\phi_p = 0.6$$, $$\phi_g = 0.8$$ and 1000 generations:

<figure class="two"><img src="test_parameters_converge.png" alt=""><img src="test_best_convergence.png" alt=""><figcaption>The three coordinates converge to 1, 2 and 3 within a few hundred evaluations (left), and the best quality goes to zero (right).</figcaption></figure>


## The line follower

The search box and the quality of an episode are:

| Parameter | Range |
|:---|:---|
| forward speed command (m/s) | 0 to 0.9 |
| $$K_p$$ | 10 to 200 |
| $$K_i$$ | 0 to 1300 |
| $$K_d$$ | 0 to 30 |

An episode lasts 15 s. At each step the simulator adds the reward below, so the robot is paid for advancing *along the line* (the dot product of its heading with the tangent of the track) and charged for the distance to the line. I changed the reward of the base code so that losing the line costs a fixed error of 10, which is large enough to make leaving the line a bad idea but does not make the cost infinite.

<p class="file"><span>simulation.py</span></p>

```python
# method of class Simulation
def evaluate(self):
    linear, angular = self.line_follower.get_velocity()  # v_k, omega_k
    error, detection = self.line_follower.line_sensor.get_error()  # e_k
    track_tangent = self.track.get_tangent(self.line_follower.pose.position)  # t_k
    robot_direction = Vector2(cos(self.line_follower.pose.rotation), sin(self.line_follower.pose.rotation))  # r_k
    dot_product = track_tangent.dot(robot_direction)  # dot(r_k, t_k)
    if detection == False:
        error = 10
    reward = linear * dot_product - 1 * fabs(error)
    return reward
```


<figure class="two"><img src="line_best_convergence.png" alt=""><img src="line_parameters_convergence.png" alt=""><figcaption>Left: the best quality found so far, against the number of episodes (3000 episodes are 75 generations of 40 particles). Right: the four parameters of every particle, on a log scale. After roughly 1000 episodes the swarm has collapsed on a speed near 0.6 m/s, \(K_p \approx 140\), \(K_i \approx 400\) and \(K_d \approx 14\) (read from the plot).</figcaption></figure>


<figure><img src="line_follower_solution.jpeg" alt="The track (black) and the path of the robot with the best parameters (red). It stays on the line through the hairpin and the curves."><figcaption>The track (black) and the path of the robot with the best parameters (red). It stays on the line through the hairpin and the curves.</figcaption></figure>


## Discussion

- The quality grows in steps, because the best position changes only when some particle finds a better one. Most of the gain happens in the first 500 episodes; afterwards the swarm only refines.
- The weights of the reward mattered. With a small penalty for the error the robot left the line often, since the speed term paid more than the penalty cost. A large penalty makes the robot slow, because the safest way to avoid error is to go slowly. The same balance appears in the inertia weight $$w$$: too large and the swarm does not settle, too small and it converges early.
- Population methods need many simulations (here 3000 episodes of 15 s of simulated time), but they need no model and no gradient.
