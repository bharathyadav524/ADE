---
id: c06-t043
title: "What is logistic regression?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [machine-learning, what-is-logistic-regression]
objectives:
  - Give an accurate short interview definition.
  - Explain the main mechanism and relevant use case.
prerequisites: [c06-t042]
related: [c06-t044]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Initial topic-specific course draft pending detailed editorial review.
---

## Interview Question

**What is logistic regression?**

## Technical Definition

Logistic regression is a probabilistic linear classifier that maps a weighted feature sum through a sigmoid function to estimate binary class probability.

## Simple Explanation

Consider this real engineering problem: Classify a transaction as suspicious and choose a threshold using false-positive and false-negative costs. The concept in this lesson helps describe one specific part of that work. **Logistic regression is a probabilistic linear classifier that maps a weighted feature sum through a sigmoid function to estimate binary class probability.**

## Why It Matters

Logistic regression is a probabilistic linear classifier that maps a weighted feature sum through a sigmoid function to estimate binary class probability. Choosing a suitable method matters because model quality depends on data, evaluation and whether the technique fits the problem.

## How It Works Internally

1. **Define the input and objective.** Identify what is known, what must be predicted or discovered, and how success is measured.
2. **Apply the concept.** Logistic regression is a probabilistic linear classifier that maps a weighted feature sum through a sigmoid function to estimate binary class probability.
3. **Evaluate the result.** Compare against a suitable baseline or independent evidence, and check failure cases.
4. **Avoid leakage and misuse.** Keep training and evaluation data separated and check the assumptions of the chosen technique.

## Visual Explanation

This diagram shows how **What is logistic regression?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  X["features x"] --> Z["z = w.x + b"] --> S["sigmoid(z) = 1 / (1 + e^-z)"] --> P["probability 0.83"]
  P --> T{"p >= 0.5?"}
  T -->|"yes"| C1["class 1"]
  T -->|"no"| C0["class 0"]
```

## Real-World Example

Classify a transaction as suspicious and choose a threshold using false-positive and false-negative costs.

The relevant concept is: Logistic regression is a probabilistic linear classifier that maps a weighted feature sum through a sigmoid function to estimate binary class probability.

## Common Mistakes

- Applying a technique without checking its assumptions or the problem type.
- Using training data to estimate final real-world performance.
- Treating one good demonstration as proof of generalization.

## Troubleshooting

If a model behaves unexpectedly, check the input schema, data distribution, labels or objective, preprocessing, split strategy and evaluation metric. Reproduce the failure on a small controlled dataset before changing parameters.

## Interview Questions

### Q: What is logistic regression?
> level: Basic | type: Definition | exp: Fresher

Logistic regression is a probabilistic linear classifier that maps a weighted feature sum through a sigmoid function to estimate binary class probability.

### Q: When would this be useful?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Classify a transaction as suspicious and choose a threshold using false-positive and false-negative costs. The choice must be validated against data and evaluation requirements.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is logistic regression?</summary>

**Answer:** Logistic regression is a probabilistic linear classifier that maps a weighted feature sum through a sigmoid function to estimate binary class probability.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify how this concept applies to the real-world example.
3. Describe a failure case and a metric or check that would detect it.

## Summary

- Logistic regression is a probabilistic linear classifier that maps a weighted feature sum through a sigmoid function to estimate binary class probability.
- Classify a transaction as suspicious and choose a threshold using false-positive and false-negative costs.
