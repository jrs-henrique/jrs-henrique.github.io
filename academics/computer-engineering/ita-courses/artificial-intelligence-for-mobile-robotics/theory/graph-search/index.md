---
title: "Graph search: BFS, Dijkstra, greedy and A*"
description: "Uninformed and informed search on a grid, with the optimality conditions."
order: 2
layout: theory
kicker: "Theory · 2"
---

Path planning on a grid is a shortest-path problem on a graph. The nodes are the cells, the edges join neighbouring cells, and an edge has a cost $$c(n, n')$$ (here it depends on the terrain). Applied in [Lab 2](../../labs/lab-2-informed-search/).

## Notation

- $$g(n)$$: cost of the best path found so far from the start to $$n$$.
- $$h(n)$$: heuristic, an estimate of the remaining cost from $$n$$ to the goal. The true value is $$h^*(n)$$.
- A **frontier** (open list) holds the nodes that were generated but not expanded; a **closed set** holds the nodes already expanded.

All four algorithms below share the same loop: remove a node from the frontier, stop if it is the goal, otherwise expand it. They differ only in **which node is removed first**.

| Algorithm | Frontier order | Optimal? | Complete? |
|:---|:---|:---|:---|
| BFS | first in, first out | only if all costs are equal | yes |
| Dijkstra | smallest $$g(n)$$ | yes (costs $$\ge 0$$) | yes |
| Greedy best-first | smallest $$h(n)$$ | no | yes (with a closed set) |
| A* | smallest $$f(n) = g(n) + h(n)$$ | yes if $$h$$ is admissible and consistent | yes |

## Breadth-first search

BFS uses a queue and expands the nodes by increasing number of edges. Because the goal test is done when a node is *generated*, the first time the goal appears the path is already shortest in number of steps. This is my draft from the course, with the typo fixed:

```python
def bfs(start, goal):
    queue = Queue()
    queue.enqueue(start)
    start.cost = 0
    start.visited = True
    while not queue.empty():
        node = queue.dequeue()
        for successor in node.successors():
            if not successor.visited:
                successor.cost = node.cost + 1
                successor.visited = True
                successor.parent = node
                if successor.content == goal:
                    return successor, successor.cost
                queue.enqueue(successor)
```

It is optimal only for unit costs, since "fewest edges" and "lowest cost" are different things as soon as the edges have different costs.

## Dijkstra

Replace the queue by a **priority queue** keyed by $$g$$. When a node is removed from the queue its $$g$$ is final: any other path to it would have to pass through a node with a larger $$g$$, and costs are non-negative. So Dijkstra is optimal, and it expands every node cheaper than the goal, in all directions (it has no idea where the goal is).

With a binary heap the cost is $$O\big((V+E)\log V\big)$$. A heap does not support decreasing a key easily, so the usual trick, and the one used in the lab, is **lazy deletion**: push the node again with the new cost, and skip nodes that are already closed when they are popped.

## Greedy best-first

Order the frontier by $$h(n)$$ alone. If the heuristic is good it runs straight to the goal and expands very few nodes, but it ignores the cost already paid, so the path can be much longer than the optimum. It is fast and **not** optimal.

## A*

Order the frontier by $$f(n) = g(n) + h(n)$$, the estimated cost of the best path *through* $$n$$.

> **Definition.** A heuristic is **admissible** if $$h(n) \le h^*(n)$$ for every node (it never overestimates), and **consistent** if $$h(n) \le c(n, n') + h(n')$$ for every edge (the triangle inequality). Consistency implies admissibility.
{: .def}

> **Result.** With a consistent heuristic, A* with a closed set returns an optimal path, never re-opens a closed node, and expands no more nodes than Dijkstra. With $$h \equiv 0$$ A* *is* Dijkstra; with $$g \equiv 0$$ it is greedy search.
{: .result}

On the grid of the lab an edge costs the distance between the cells times the mean cost of the two cells (cost 1 in free space, 2 near obstacles), so it is never smaller than the Euclidean distance. The straight-line distance to the goal is therefore a consistent heuristic, and A* finds the same cost as Dijkstra while expanding far fewer nodes.

## Which one to use

- Many goals, or no heuristic: Dijkstra.
- Very large maps where a good path is enough and time is critical: greedy.
- One goal and a consistent heuristic: A*. It is the default in robotics.
