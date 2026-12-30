---
id: c06-t035
title: "What is linear regression?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [machine-learning, what-is-linear-regression]
objectives:
  - Give an accurate short interview definition.
  - Explain the main mechanism and relevant use case.
prerequisites: [c06-t034]
related: [c06-t036]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Initial topic-specific course draft pending detailed editorial review.
---

## Interview Question

**What is linear regression?**

## Technical Definition

Linear regression models a continuous target as a weighted sum of input features plus an intercept, with parameters commonly estimated by minimizing squared error.

## Simple Explanation

Consider this real engineering problem: Estimate a house price from floor area, location and age, then compare predictions with actual prices. The concept in this lesson helps describe one specific part of that work. **Linear regression models a continuous target as a weighted sum of input features plus an intercept, with parameters commonly estimated by minimizing squared error.**

## Why It Matters

Linear regression models a continuous target as a weighted sum of input features plus an intercept, with parameters commonly estimated by minimizing squared error. Choosing a suitable method matters because model quality depends on data, evaluation and whether the technique fits the problem.

## How It Works Internally

1. **Define the input and objective.** Identify what is known, what must be predicted or discovered, and how success is measured.
2. **Apply the concept.** Linear regression models a continuous target as a weighted sum of input features plus an intercept, with parameters commonly estimated by minimizing squared error.
3. **Evaluate the result.** Compare against a suitable baseline or independent evidence, and check failure cases.
4. **Avoid leakage and misuse.** Keep training and evaluation data separated and check the assumptions of the chosen technique.

## Visual Explanation

This diagram shows how **What is linear regression?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  P["points (x, y)"] --> FIT["fit line y = w x + b"]
  FIT --> ERR["errors = y - y_pred"]
  ERR --> MSE["MSE = mean(error^2)"]
  MSE --> GD["gradient descent adjusts w, b"]
  GD --> FIT
```

## Real-World Example

Estimate a house price from floor area, location and age, then compare predictions with actual prices.

The relevant concept is: Linear regression models a continuous target as a weighted sum of input features plus an intercept, with parameters commonly estimated by minimizing squared error.

## Practical Implementation

The following is a **verified numerical illustration**, not a trained production model.

```python
weight, area, intercept = 2, 50, 10
print(weight * area + intercept)
```

## Expected Output

```text
110
```

The output was produced by executing the Python example.

## Common Mistakes

- Applying a technique without checking its assumptions or the problem type.
- Using training data to estimate final real-world performance.
- Treating one good demonstration as proof of generalization.

## Troubleshooting

If a model behaves unexpectedly, check the input schema, data distribution, labels or objective, preprocessing, split strategy and evaluation metric. Reproduce the failure on a small controlled dataset before changing parameters.

## Interview Questions

### Q: What is linear regression?
> level: Basic | type: Definition | exp: Fresher

Linear regression models a continuous target as a weighted sum of input features plus an intercept, with parameters commonly estimated by minimizing squared error.

### Q: When would this be useful?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Estimate a house price from floor area, location and age, then compare predictions with actual prices. The choice must be validated against data and evaluation requirements.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is linear regression?</summary>

**Answer:** Linear regression models a continuous target as a weighted sum of input features plus an intercept, with parameters commonly estimated by minimizing squared error.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify how this concept applies to the real-world example.
3. Describe a failure case and a metric or check that would detect it.

## Summary

- Linear regression models a continuous target as a weighted sum of input features plus an intercept, with parameters commonly estimated by minimizing squared error.
- Estimate a house price from floor area, location and age, then compare predictions with actual prices.
