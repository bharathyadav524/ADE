---
id: c06-t080
title: "What is underfitting?"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [machine-learning, what-is-underfitting]
objectives:
  - Give an accurate short interview definition.
  - Explain the main mechanism and relevant use case.
prerequisites: [c06-t079]
related: [c06-t081]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Initial topic-specific course draft pending detailed editorial review.
---

## Interview Question

**What is underfitting?**

## Technical Definition

Underfitting occurs when a model is too simple or insufficiently trained to capture meaningful patterns, producing high error on both training and test data.

## Simple Explanation

Consider this real engineering problem: Tune a model using cross-validation without looking at the final test set. The concept in this lesson helps describe one specific part of that work. **Underfitting occurs when a model is too simple or insufficiently trained to capture meaningful patterns, producing high error on both training and test data.**

## Why It Matters

Underfitting occurs when a model is too simple or insufficiently trained to capture meaningful patterns, producing high error on both training and test data. Choosing a suitable method matters because model quality depends on data, evaluation and whether the technique fits the problem.

## How It Works Internally

1. **Define the input and objective.** Identify what is known, what must be predicted or discovered, and how success is measured.
2. **Apply the concept.** Underfitting occurs when a model is too simple or insufficiently trained to capture meaningful patterns, producing high error on both training and test data.
3. **Evaluate the result.** Compare against a suitable baseline or independent evidence, and check failure cases.
4. **Avoid leakage and misuse.** Keep training and evaluation data separated and check the assumptions of the chosen technique.

## Visual Explanation

This diagram shows how **What is underfitting?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  U["Underfitting<br/>high bias<br/>train and test error high"] --> G["Good fit<br/>low train + test error"] --> O["Overfitting<br/>high variance<br/>train low, test high"]
  FIX1["more features / bigger model"] -.-> U
  FIX2["more data, regularization, dropout, early stopping"] -.-> O
```

## Real-World Example

Tune a model using cross-validation without looking at the final test set.

The relevant concept is: Underfitting occurs when a model is too simple or insufficiently trained to capture meaningful patterns, producing high error on both training and test data.

## Common Mistakes

- Applying a technique without checking its assumptions or the problem type.
- Using training data to estimate final real-world performance.
- Treating one good demonstration as proof of generalization.

## Troubleshooting

If a model behaves unexpectedly, check the input schema, data distribution, labels or objective, preprocessing, split strategy and evaluation metric. Reproduce the failure on a small controlled dataset before changing parameters.

## Interview Questions

### Q: What is underfitting?
> level: Basic | type: Definition | exp: Fresher

Underfitting occurs when a model is too simple or insufficiently trained to capture meaningful patterns, producing high error on both training and test data.

### Q: When would this be useful?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Tune a model using cross-validation without looking at the final test set. The choice must be validated against data and evaluation requirements.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is underfitting?</summary>

**Answer:** Underfitting occurs when a model is too simple or insufficiently trained to capture meaningful patterns, producing high error on both training and test data.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify how this concept applies to the real-world example.
3. Describe a failure case and a metric or check that would detect it.

## Summary

- Underfitting occurs when a model is too simple or insufficiently trained to capture meaningful patterns, producing high error on both training and test data.
- Tune a model using cross-validation without looking at the final test set.
