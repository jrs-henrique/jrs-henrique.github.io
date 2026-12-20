---
title: "Lab 2: Informed search"
description: "Dijkstra, greedy best-first and A* on a cost grid, compared by Monte Carlo."
order: 2
layout: code
kicker: "lab 02 / python + numpy"
tags: [path planning, Dijkstra, A*, heuristics]
---

## Problem

Plan a path on a 160 × 120 grid with 20 random rectangular obstacles. Free cells cost 1, cells in a one-cell ring around an obstacle cost 2, and the obstacle itself cannot be entered. A move to one of the 8 neighbours costs the mean cost of the two cells times $$1$$ (straight) or $$\sqrt 2$$ (diagonal). The lab asks for three planners and a comparison of their time and path cost over 100 random start-goal pairs. The theory is in [Graph search](../../theory/graph-search/).

## Implementation

The three methods share one structure: a binary heap (`heapq`) of `(f, node)` pairs, a `closed` flag on the nodes, and a parent pointer to rebuild the path. A node may be pushed several times; when it is popped a second time it is already closed and is skipped (lazy deletion).

- **Dijkstra:** $$f = g$$.
- **Greedy:** $$f = h$$, the straight-line distance to the goal.
- **A\*:** $$f = g + h$$ with the same $$h$$. A successor is updated and pushed only if its new $$f$$ is smaller than the stored one.

<p class="file"><span>path_planner.py</span><a href="path_planner.py">download</a></p>

```python
def dijkstra(self, start_position, goal_position):

        pq = []
        start = self.node_grid.get_node(start_position[0],start_position[1])
        goal = self.node_grid.get_node(goal_position[0],goal_position[1])
        start.g = 0
        start.f = 0

        heapq.heappush(pq, (start.f, start))
        while not len(pq) == 0:
            _, node = heapq.heappop(pq)

            if node.closed:
                continue

            node.closed = True

            if node == goal:
                path = self.construct_path(goal)
                aux = goal.g
                self.node_grid.reset()
                return path, aux

            for successor in self.node_grid.get_successors(node.get_position()[0], node.get_position()[1]):
                node_successor =self.node_grid.get_node(*successor)
                if node_successor.closed:
                    continue
                if node_successor.f > node.f + self.cost_map.get_edge_cost(node.get_position(), node_successor.get_position()):
                    node_successor.g = node.g + self.cost_map.get_edge_cost(node.get_position(), node_successor.get_position())
                    node_successor.f = node_successor.g
                    node_successor.parent = node
                    heapq.heappush(pq, (node_successor.f, node_successor))

    def greedy(self, start_position, goal_position):

        pq = []
        start = self.node_grid.get_node(start_position[0],start_position[1])
        goal = self.node_grid.get_node(goal_position[0],goal_position[1])
        start.h = start.distance_to(goal_position[0], goal_position[1])
        start.g = 0
        start.f = start.h + start.g

        heapq.heappush(pq, (start.f, start))

        while not len(pq) == 0:
            _, node = heapq.heappop(pq)

            if node.closed:
                continue
            node.closed = True

            if node == goal:
                path = self.construct_path(goal)
                aux = goal.g
                self.node_grid.reset()
                return path, aux

            for successor in self.node_grid.get_successors(node.get_position()[0], node.get_position()[1]):
                node_successor =self.node_grid.get_node(*successor)
                if node_successor.closed:
                    continue
                node_successor.parent = node
                node_successor.h = node_successor.distance_to(goal_position[0], goal_position[1])
                node_successor.g = node.g + self.cost_map.get_edge_cost(node.get_position(), node_successor.get_position())
                node_successor.f = node_successor.h
                heapq.heappush(pq, (node_successor.f, node_successor))

    def a_star(self, start_position, goal_position):

        pq = []
        self.node_grid.reset()
        start = self.node_grid.get_node(*start_position)
        goal = self.node_grid.get_node(*goal_position)
        start.g = 0
        start.h = start.distance_to(*goal_position)
        start.f = start.h + start.g

        heapq.heappush(pq, (start.f, start))

        while not len(pq) == 0:
            _, node = heapq.heappop(pq)

            if node.closed:
                continue
            node.closed = True

            if node.get_position() == goal.get_position():
                path = self.construct_path(node)
                aux = node.g
                return path, aux

            for successor in self.node_grid.get_successors(node.get_position()[0], node.get_position()[1]):
                node_successor =self.node_grid.get_node(*successor)
                if node_successor.closed:
                    continue
                if node_successor.f > node.g + node_successor.distance_to(*goal_position) + self.cost_map.get_edge_cost(node.get_position(), node_successor.get_position()):
                    node_successor.g = node.g + self.cost_map.get_edge_cost(node.get_position(), node_successor.get_position())
                    node_successor.h = node_successor.distance_to(*goal_position)
                    node_successor.f = node_successor.g + node_successor.h
                    node_successor.parent = node
                    heapq.heappush(pq, (node_successor.f, node_successor))
```


## Results

One planning on the map of seed 15, with the same start and goal for the three methods:

<figure class="two"><img src="dijkstra.png" alt=""><img src="greedy.png" alt=""><figcaption>Dijkstra (left) and greedy best-first (right). The yellow star is the start and the red cross is the goal; the bright rectangles are obstacles with their inflation ring. Greedy goes almost straight and pays a longer path around the obstacles.</figcaption></figure>


<figure><img src="a_star.png" alt="A* returns the same path cost as Dijkstra."><figcaption>A* returns the same path cost as Dijkstra.</figcaption></figure>


### Monte Carlo (100 planning problems)

| Algorithm | Time, mean (s) | Time, std (s) | Path cost, mean | Path cost, std |
|:---|---:|---:|---:|---:|
| Dijkstra | 0.105 | 0.058 | 79.83 | 38.57 |
| Greedy best-first | 0.0136 | 0.0051 | 105.06 | 63.61 |
| A* | 0.0252 | 0.0215 | 79.83 | 38.57 |

The times are from the run on my laptop for the report; the costs are deterministic. I ran the 100 problems again for this page and got the same costs to the last digit (same seed, same problems).

## Discussion

- **Dijkstra and A* have exactly the same cost**, as the theory says: the Euclidean distance is a consistent heuristic here because every edge costs at least as much as the distance it covers.
- **A* is about four times faster than Dijkstra** in this test, because the heuristic points the search toward the goal while Dijkstra expands a disc.
- **Greedy is the fastest, about 8 times faster than Dijkstra, but its paths are 32% longer on average** (105.06 against 79.83) and the spread is larger, since it walks into dead ends formed by obstacles before the cost it has already paid can warn it.
- The standard deviations of the cost are large because the start and the goal are random; some problems are trivial and some need a long detour.
