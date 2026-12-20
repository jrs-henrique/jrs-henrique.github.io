---
title: "Behaviour models: state machines and behaviour trees"
description: "Two ways of organising the decisions of a robot, and when each one is easier to grow."
order: 1
layout: theory
kicker: "Theory · 1"
---

An agent that does only one thing at a time but must change what it does when something happens needs a **behaviour model**. The first lab compares the two classical ones on a cleaning robot. Applied in [Lab 1](../../labs/lab-1-roomba-behaviors/).

## Finite state machines

A finite state machine (FSM) is a set of states, one of which is active, and transitions between them. Each state has two jobs, executed in this order at every sample time:

1. **check_transition:** look at the time spent in the state and at the sensors and, if a condition holds, ask the machine to switch to another state;
2. **execute:** produce the command of the state (here, a linear and an angular speed).

> **Definition.** At sample $$k$$ the machine computes $$s_{k+1} = \delta(s_k, \text{sensors}_k)$$ and the command $$u_k = \lambda(s_k)$$. The transition function $$\delta$$ is spread over the states: each state knows where it can go.
{: .def}

The strength of an FSM is that the whole behaviour is visible in one diagram. The weakness is that every new situation (a new sensor event, for instance) adds transitions from many states, so the diagram grows quickly.

## Behaviour trees

A behaviour tree (BT) is evaluated from the root at every tick. Each node returns one of three statuses: `SUCCESS`, `FAILURE` or `RUNNING`. There are two kinds of nodes:

- **Leaf nodes** do something (move forward, rotate) or check something (is the bumper pressed?). They have an `enter` method, called when the node starts, and an `execute` method, called at each tick.
- **Composite nodes** decide which child runs.
  - A **sequence** runs its children in order. It succeeds when all of them succeed and fails as soon as one fails.
  - A **selector** (also called fallback) tries its children in order. It succeeds as soon as one succeeds and fails only when all fail.

A composite keeps a pointer to its *running child*, so a long action is not restarted at every tick.

> **Result.** The tree of the roomba lab is a selector with two sequences below it: *(move forward, then spiral)* and *(go back, then rotate)*. When the bumper is pressed the first sequence fails, and the selector falls back to the second one.
{: .result}

## Comparison

| | Finite state machine | Behaviour tree |
|:---|:---|:---|
| Where is the flow decided? | In the transitions of each state | In the structure of the tree |
| Adding a behaviour | Add the state and its transitions from every state that can reach it | Add a leaf under the right composite |
| Reusing a piece | Hard, since states point to each other | Easy, since a subtree is self-contained |
| Reacting to an event | Every state must test it | Only the leaves under the composite that cares |
| Small problems | Shorter and clearer | More structure than needed |

In the lab, the bumper test appears in *both* leaves of the first sequence (they return `FAILURE`) and in *both* states in the FSM (they switch to `GoBack`). The tree does not remove this duplication in such a small example, but it makes the priority explicit: the left branch is the normal behaviour, the right branch is the recovery.

## Pitfalls

- Reset the timer of a node when it is entered (`enter`), not only when it is created, otherwise a node that runs a second time ends immediately.
- With a random choice (the sense of rotation) draw the random numbers in the constructor of the state or in `enter`, never in `execute`, or the robot would change its mind at every tick.
- `random.randint(a, b)` is **inclusive** in Python, so `(-1) ** random.randint(0, 2)` gives $$+1$$ twice as often as $$-1$$. Use `random.choice([-1, 1])`.
