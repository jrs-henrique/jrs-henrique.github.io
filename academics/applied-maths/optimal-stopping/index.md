---
title: Optimal stopping
description: "When to stop looking and pick: the secretary problem."
date: 2026-12-19
---

$$n$$ candidates arrive in random order. You see them one at a time, can compare each with the previous ones, and must accept or reject immediately. You want the best of all $$n$$.

## The strategy

Reject the first $$r-1$$ candidates, then take the first one who is better than all those seen so far. The probability of picking the best is

$$P(r) = \frac{r-1}{n}\sum_{i=r}^{n}\frac{1}{i-1}.$$

It is maximised for $$r \approx n/e$$, and then $$P \to 1/e \approx 0.368$$ as $$n \to \infty$$.
