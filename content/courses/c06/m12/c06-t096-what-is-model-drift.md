---
id: c06-t096
title: "What is model drift?"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [machine-learning, what-is-model-drift]
objectives:
  - Give an accurate short interview definition.
  - Explain the main mechanism and relevant use case.
prerequisites: [c06-t095]
related: [c06-t097]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Initial topic-specific course draft pending detailed editorial review.
---

## Interview Question

**What is model drift?**

## Technical Definition

Model drift describes changes in predictive behavior or performance over time, often caused by evolving relationships between features and targets.

## Simple Explanation

Consider this real engineering problem: Deploy a model behind an API and monitor input distributions, latency and eventual label-based accuracy. The concept in this lesson helps describe one specific part of that work. **Model drift describes changes in predictive behavior or performance over time, often caused by evolving relationships between features and targets.**

## Why It Matters

Model drift describes changes in predictive behavior or performance over time, often caused by evolving relationships between features and targets. Choosing a suitable method matters because model quality depends on data, evaluation and whether the technique fits the problem.

## How It Works Internally

1. **Define the input and objective.** Identify what is known, what must be predicted or discovered, and how success is measured.
2. **Apply the concept.** Model drift describes changes in predictive behavior or performance over time, often caused by evolving relationships between features and targets.
3. **Evaluate the result.** Compare against a suitable baseline or independent evidence, and check failure cases.
4. **Avoid leakage and misuse.** Keep training and evaluation data separated and check the assumptions of the chosen technique.

## Visual Explanation

This diagram shows how **What is model drift?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  TRAIN["training data distribution"] --> CMP["compare (PSI, KS test)"]
  PROD["production data distribution"] --> CMP
  CMP --> Q{"drift above threshold?"}
  Q -->|"yes"| A["alert + retrain"]
  Q -->|"no"| OK["keep serving"]
```

## Real-World Example

Deploy a model behind an API and monitor input distributions, latency and eventual label-based accuracy.

The relevant concept is: Model drift describes changes in predictive behavior or performance over time, often caused by evolving relationships between features and targets.

## Common Mistakes

- Applying a technique without checking its assumptions or the problem type.
- Using training data to estimate final real-world performance.
- Treating one good demonstration as proof of generalization.

## Troubleshooting

If a model behaves unexpectedly, check the input schema, data distribution, labels or objective, preprocessing, split strategy and evaluation metric. Reproduce the failure on a small controlled dataset before changing parameters.

## Interview Questions

### Q: What is model drift?
> level: Basic | type: Definition | exp: Fresher

Model drift describes changes in predictive behavior or performance over time, often caused by evolving relationships between features and targets.

### Q: When would this be useful?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Deploy a model behind an API and monitor input distributions, latency and eventual label-based accuracy. The choice must be validated against data and evaluation requirements.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is model drift?</summary>

**Answer:** Model drift describes changes in predictive behavior or performance over time, often caused by evolving relationships between features and targets.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify how this concept applies to the real-world example.
3. Describe a failure case and a metric or check that would detect it.

## Summary

- Model drift describes changes in predictive behavior or performance over time, often caused by evolving relationships between features and targets.
- Deploy a model behind an API and monitor input distributions, latency and eventual label-based accuracy.
