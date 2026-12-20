---
title: "Lab 1: Roomba behaviours"
description: "The same cleaning robot programmed as a finite state machine and as a behaviour tree."
order: 1
layout: code
kicker: "lab 01 / python + pygame"
tags: [finite state machine, behaviour tree, mobile robot]
---

## Problem

A cleaning robot (a roomba) must cover a room. The behaviour asked by the lab has four moves:

1. **move forward** in a straight line for 3 s;
2. **move in a spiral** for 20 s (the radius grows with time, $$r = r_0 + k\,t$$, and the angular speed is $$\omega = v/r$$);
3. if the **bumper** is pressed, **go back** for 0.5 s;
4. then **rotate** in place by a random angle (up to 180°), in a random sense, and start again.

The simulator calls `update(agent)` at 60 Hz; the agent exposes `set_velocity(linear, angular)` and `get_bumper_state()`. The theory is in [Behaviour models](../../theory/behavior-models/).

## Finite state machine

Each state is a class with a timer, a `check_transition` (who is next) and an `execute` (what to command).

<figure><img src="fsm.png" alt="The four states and their transitions. The bumper overrides the timers in the two moving states."><figcaption>The four states and their transitions. The bumper overrides the timers in the two moving states.</figcaption></figure>


<p class="file"><span>state_machine.py</span></p>

```python
class MoveForwardState(State):
    def __init__(self):
        super().__init__("MoveForward")
        self.t = 0

    def check_transition(self, agent, state_machine):
        if self.t > MOVE_FORWARD_TIME:
            state_machine.change_state(MoveInSpiralState())
        if agent.get_bumper_state():
            state_machine.change_state(GoBackState())

    def execute(self, agent):
        self.t = self.t + SAMPLE_TIME
        agent.set_velocity(FORWARD_SPEED, 0)


class MoveInSpiralState(State):
    def __init__(self):
        super().__init__("MoveInSpiral")
        self.t = 0

    def check_transition(self, agent, state_machine):
        if self.t > MOVE_IN_SPIRAL_TIME :
            state_machine.change_state(MoveForwardState())
        if agent.get_bumper_state():
            state_machine.change_state(GoBackState())

    def execute(self, agent):
        self.t = self.t + SAMPLE_TIME
        agent.set_velocity(FORWARD_SPEED, FORWARD_SPEED/(INITIAL_RADIUS_SPIRAL+(self.t * SPIRAL_FACTOR)))


class GoBackState(State):
    def __init__(self):
        super().__init__("GoBack")
        self.t = 0

    def check_transition(self, agent, state_machine):
        if self.t > GO_BACK_TIME:
            state_machine.change_state(RotateState())

    def execute(self, agent):
        self.t = self.t + SAMPLE_TIME
        agent.set_velocity(BACKWARD_SPEED, 0)


class RotateState(State):
    def __init__(self):
        super().__init__("Rotate")
        self.t = 0
        self.way = random.choice([-1, 1])  # clockwise or counter-clockwise
        self.rotatet = random.uniform(0, math.pi / ANGULAR_SPEED)  # up to half a turn

    def check_transition(self, agent, state_machine):
        if self.t > self.rotatet:
            state_machine.change_state(MoveForwardState())

    def execute(self, agent):
        self.t = self.t +SAMPLE_TIME
        agent.set_velocity(0, self.way * ANGULAR_SPEED)
```


Each trajectory in the figure below is a different run, so the random rotation changes the path.

<figure class="two"><img src="fsm_1.png" alt=""><img src="fsm_2.png" alt=""><img src="fsm_3.png" alt=""><img src="fsm_4.png" alt=""><figcaption>Four runs of the state machine. The spirals alternate with straight segments, and after each collision the robot leaves in a new direction.</figcaption></figure>


## Behaviour tree

The tree has a selector at the root and two sequences below. The leaves return `RUNNING` while they work, `SUCCESS` when their time is over, and (for the two moving leaves) `FAILURE` if the bumper is pressed.

<figure><img src="bt.png" alt="The tree. If the first sequence fails (bumper), the selector runs the second one."><figcaption>The tree. If the first sequence fails (bumper), the selector runs the second one.</figcaption></figure>


<p class="file"><span>behavior_tree.py</span></p>

```python
class RoombaBehaviorTree(BehaviorTree):
    def __init__(self):
        super().__init__()
        sel = SelectorNode(node_name="SelectorNode")
        seq0 = SequenceNode(node_name="SequenceNode0")
        seq1 = SequenceNode(node_name="SequenceNode1")

        sel.add_child(seq0)
        sel.add_child(seq1)

        seq0.add_child(MoveForwardNode())
        seq0.add_child(MoveInSpiralNode())
        seq1.add_child(GoBackNode())
        seq1.add_child(RotateNode())
        self.root = sel


class MoveForwardNode(LeafNode):
    def __init__(self):
        super().__init__("MoveForward")
        self.t = 0

    def enter(self, agent):
        self.t = 0

    def execute(self, agent):
        self.t += SAMPLE_TIME
        agent.set_velocity(FORWARD_SPEED, 0)

        if self.t > MOVE_FORWARD_TIME:
            return ExecutionStatus.SUCCESS
        elif agent.get_bumper_state():
            return ExecutionStatus.FAILURE
        else:
            return ExecutionStatus.RUNNING


class MoveInSpiralNode(LeafNode):
    def __init__(self):
        super().__init__("MoveInSpiral")
        self.t = 0
    def enter(self, agent):
        self.t = 0

    def execute(self, agent):
        self.t += SAMPLE_TIME
        agent.set_velocity(FORWARD_SPEED, FORWARD_SPEED/(INITIAL_RADIUS_SPIRAL+(self.t * SPIRAL_FACTOR)))

        if self.t > MOVE_IN_SPIRAL_TIME:
            return ExecutionStatus.SUCCESS
        elif agent.get_bumper_state():
            return ExecutionStatus.FAILURE
        else:
            return ExecutionStatus.RUNNING


class GoBackNode(LeafNode):
    def __init__(self):
        super().__init__("GoBack")
        self.t = 0

    def enter(self, agent):
        self.t = 0

    def execute(self, agent):
        self.t += SAMPLE_TIME
        agent.set_velocity(BACKWARD_SPEED, 0)

        if self.t > GO_BACK_TIME:
            return ExecutionStatus.SUCCESS
        else:
            return ExecutionStatus.RUNNING


class RotateNode(LeafNode):
    def __init__(self):
        super().__init__("Rotate")
        self.t = 0
    def enter(self, agent):
        self.t = 0
        self.way = random.choice([-1, 1])
        self.rotatet = random.uniform(0, math.pi / ANGULAR_SPEED)

    def execute(self, agent):
        self.t += SAMPLE_TIME
        agent.set_velocity(0, self.way * ANGULAR_SPEED)

        if self.t > self.rotatet:
            return ExecutionStatus.SUCCESS
        else:
            return ExecutionStatus.RUNNING
```


<figure class="two"><img src="bt_1.png" alt=""><img src="bt_2.png" alt=""><img src="bt_3.png" alt=""><img src="bt_4.png" alt=""><figcaption>Four runs of the behaviour tree. The behaviour is the same as before, as it should be, since both models describe the same plan.</figcaption></figure>


## Discussion

- Both models produce the same behaviour. The FSM is shorter here; the tree makes the priority between "normal work" and "recovery" visible, which would pay off with more behaviours.
- The two versions I handed in drew the sense of rotation with `(-1) ** random.randint(0, 2)`. Since `randint` includes both ends the values are 0, 1, 2, so the robot turned clockwise two times in three. The code above uses `random.choice([-1, 1])`.
- The excerpts keep only my classes. The base classes (`FiniteStateMachine`, `State`, `SequenceNode`, `SelectorNode`) were given by the course.
