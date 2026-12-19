---
title: WalkSAT
description: "Example project page: a random-walk algorithm for k-SAT."
date: 2026-12-19
---

WalkSAT looks for a satisfying assignment of a boolean formula in conjunctive normal form.

1. Start from a random assignment.
2. While some clause is unsatisfied, pick one of them at random.
3. Flip a random variable of that clause.
4. Stop when every clause is satisfied, or after a step limit.

For 2-SAT, this random walk finds a solution in $$O(n^2)$$ expected steps when one exists.

Add code, results and plots on this page, or sub-pages for each experiment.
