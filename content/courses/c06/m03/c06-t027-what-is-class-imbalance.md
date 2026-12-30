---
id: c06-t027
title: "What is class imbalance?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [machine-learning, what-is-class-imbalance]
objectives:
  - Give an accurate short interview definition.
  - Explain the main mechanism and relevant use case.
prerequisites: [c06-t026]
related: [c06-t028]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Initial topic-specific course draft pending detailed editorial review.
---

## Interview Question

**What is class imbalance?**

## Technical Definition

Class imbalance means one target category is much less frequent than others, making accuracy misleading and requiring suitable sampling, weighting or metrics.

## Simple Explanation

Consider this real engineering problem: Clean a customer dataset, fit preprocessing only on training rows, then transform unseen records. The concept in this lesson helps describe one specific part of that work. **Class imbalance means one target category is much less frequent than others, making accuracy misleading and requiring suitable sampling, weighting or metrics.**

## Why It Matters

Class imbalance means one target category is much less frequent than others, making accuracy misleading and requiring suitable sampling, weighting or metrics. Choosing a suitable method matters because model quality depends on data, evaluation and whether the technique fits the problem.

## How It Works Internally

1. **Define the input and objective.** Identify what is known, what must be predicted or discovered, and how success is measured.
2. **Apply the concept.** Class imbalance means one target category is much less frequent than others, making accuracy misleading and requiring suitable sampling, weighting or metrics.
3. **Evaluate the result.** Compare against a suitable baseline or independent evidence, and check failure cases.
4. **Avoid leakage and misuse.** Keep training and evaluation data separated and check the assumptions of the chosen technique.

## Visual Explanation

Concept map for **What is class imbalance?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Machine Learning<br/>module: Data Preparation"] --> T(["What is class imbalance?"])
  T --> D["What it is<br/>Class imbalance means one target<br/>category is much less frequent<br/>than others, making accuracy<br/>misleading and requiring ..."]
  T --> W["Why it matters<br/>Class imbalance means one target<br/>category is much less frequent<br/>than others, making accuracy ..."]
  D --> E["Real example<br/>Clean a customer dataset, fit<br/>preprocessing only on training<br/>rows, then transform unseen<br/>records."]
  D --> M["Watch out<br/>Applying a technique without<br/>checking its assumptions or the<br/>problem type."]
```

## Real-World Example

Clean a customer dataset, fit preprocessing only on training rows, then transform unseen records.

The relevant concept is: Class imbalance means one target category is much less frequent than others, making accuracy misleading and requiring suitable sampling, weighting or metrics.

## Common Mistakes

- Applying a technique without checking its assumptions or the problem type.
- Using training data to estimate final real-world performance.
- Treating one good demonstration as proof of generalization.

## Troubleshooting

If a model behaves unexpectedly, check the input schema, data distribution, labels or objective, preprocessing, split strategy and evaluation metric. Reproduce the failure on a small controlled dataset before changing parameters.

## Interview Questions

### Q: What is class imbalance?
> level: Basic | type: Definition | exp: Fresher

Class imbalance means one target category is much less frequent than others, making accuracy misleading and requiring suitable sampling, weighting or metrics.

### Q: When would this be useful?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Clean a customer dataset, fit preprocessing only on training rows, then transform unseen records. The choice must be validated against data and evaluation requirements.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is class imbalance?</summary>

**Answer:** Class imbalance means one target category is much less frequent than others, making accuracy misleading and requiring suitable sampling, weighting or metrics.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify how this concept applies to the real-world example.
3. Describe a failure case and a metric or check that would detect it.

## Summary

- Class imbalance means one target category is much less frequent than others, making accuracy misleading and requiring suitable sampling, weighting or metrics.
- Clean a customer dataset, fit preprocessing only on training rows, then transform unseen records.
