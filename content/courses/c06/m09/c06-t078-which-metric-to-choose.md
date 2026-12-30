---
id: c06-t078
title: "Which metric to choose?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [machine-learning, which-metric-to-choose]
objectives:
  - Give an accurate short interview definition.
  - Explain the main mechanism and relevant use case.
prerequisites: [c06-t077]
related: [c06-t079]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Initial topic-specific course draft pending detailed editorial review.
---

## Interview Question

**Which metric to choose?**

## Technical Definition

Choose metrics based on business error costs, class imbalance, prediction type and decision thresholds, not a universal ranking of metrics.

## Simple Explanation

Consider this real engineering problem: Evaluate a rare-fraud detector using precision, recall and confusion-matrix counts rather than accuracy alone. The concept in this lesson helps describe one specific part of that work. **Choose metrics based on business error costs, class imbalance, prediction type and decision thresholds, not a universal ranking of metrics.**

## Why It Matters

Choose metrics based on business error costs, class imbalance, prediction type and decision thresholds, not a universal ranking of metrics. Choosing a suitable method matters because model quality depends on data, evaluation and whether the technique fits the problem.

## How It Works Internally

1. **Define the input and objective.** Identify what is known, what must be predicted or discovered, and how success is measured.
2. **Apply the concept.** Choose metrics based on business error costs, class imbalance, prediction type and decision thresholds, not a universal ranking of metrics.
3. **Evaluate the result.** Compare against a suitable baseline or independent evidence, and check failure cases.
4. **Avoid leakage and misuse.** Keep training and evaluation data separated and check the assumptions of the chosen technique.

## Visual Explanation

Concept map for **Which metric to choose?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Machine Learning<br/>module: Model Evaluation"] --> T(["Which metric to choose?"])
  T --> D["What it is<br/>Choose metrics based on business<br/>error costs, class imbalance,<br/>prediction type and decision<br/>thresholds, not a universal ..."]
  T --> W["Why it matters<br/>Choose metrics based on business<br/>error costs, class imbalance,<br/>prediction type and decision ..."]
  D --> E["Real example<br/>Evaluate a rare-fraud detector<br/>using precision, recall and<br/>confusion-matrix counts rather<br/>than accuracy alone."]
  D --> M["Watch out<br/>Applying a technique without<br/>checking its assumptions or the<br/>problem type."]
```

## Real-World Example

Evaluate a rare-fraud detector using precision, recall and confusion-matrix counts rather than accuracy alone.

The relevant concept is: Choose metrics based on business error costs, class imbalance, prediction type and decision thresholds, not a universal ranking of metrics.

## Common Mistakes

- Applying a technique without checking its assumptions or the problem type.
- Using training data to estimate final real-world performance.
- Treating one good demonstration as proof of generalization.

## Troubleshooting

If a model behaves unexpectedly, check the input schema, data distribution, labels or objective, preprocessing, split strategy and evaluation metric. Reproduce the failure on a small controlled dataset before changing parameters.

## Interview Questions

### Q: Which metric to choose?
> level: Basic | type: Definition | exp: Fresher

Choose metrics based on business error costs, class imbalance, prediction type and decision thresholds, not a universal ranking of metrics.

### Q: When would this be useful?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Evaluate a rare-fraud detector using precision, recall and confusion-matrix counts rather than accuracy alone. The choice must be validated against data and evaluation requirements.

## Check Your Understanding

<details>
<summary>What is the main idea behind which metric to choose?</summary>

**Answer:** Choose metrics based on business error costs, class imbalance, prediction type and decision thresholds, not a universal ranking of metrics.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify how this concept applies to the real-world example.
3. Describe a failure case and a metric or check that would detect it.

## Summary

- Choose metrics based on business error costs, class imbalance, prediction type and decision thresholds, not a universal ranking of metrics.
- Evaluate a rare-fraud detector using precision, recall and confusion-matrix counts rather than accuracy alone.
