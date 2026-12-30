---
id: c06-t060
title: "What is stacking?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [machine-learning, what-is-stacking]
objectives:
  - Give an accurate short interview definition.
  - Explain the main mechanism and relevant use case.
prerequisites: [c06-t059]
related: [c06-t061]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Initial topic-specific course draft pending detailed editorial review.
---

## Interview Question

**What is stacking?**

## Technical Definition

Stacking trains a meta-model to combine base-model predictions, ideally using out-of-fold predictions to avoid training leakage.

## Simple Explanation

Consider this real engineering problem: Combine several decision trees to improve prediction stability on a structured business dataset. The concept in this lesson helps describe one specific part of that work. **Stacking trains a meta-model to combine base-model predictions, ideally using out-of-fold predictions to avoid training leakage.**

## Why It Matters

Stacking trains a meta-model to combine base-model predictions, ideally using out-of-fold predictions to avoid training leakage. Choosing a suitable method matters because model quality depends on data, evaluation and whether the technique fits the problem.

## How It Works Internally

1. **Define the input and objective.** Identify what is known, what must be predicted or discovered, and how success is measured.
2. **Apply the concept.** Stacking trains a meta-model to combine base-model predictions, ideally using out-of-fold predictions to avoid training leakage.
3. **Evaluate the result.** Compare against a suitable baseline or independent evidence, and check failure cases.
4. **Avoid leakage and misuse.** Keep training and evaluation data separated and check the assumptions of the chosen technique.

## Visual Explanation

Concept map for **What is stacking?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Machine Learning<br/>module: Ensemble Methods"] --> T(["What is stacking?"])
  T --> D["What it is<br/>Stacking trains a meta-model to<br/>combine base-model predictions,<br/>ideally using out-of-fold<br/>predictions to avoid training ..."]
  T --> W["Why it matters<br/>Stacking trains a meta-model to<br/>combine base-model predictions,<br/>ideally using out-of-fold ..."]
  D --> E["Real example<br/>Combine several decision trees to<br/>improve prediction stability on a<br/>structured business dataset."]
  D --> M["Watch out<br/>Applying a technique without<br/>checking its assumptions or the<br/>problem type."]
```

## Real-World Example

Combine several decision trees to improve prediction stability on a structured business dataset.

The relevant concept is: Stacking trains a meta-model to combine base-model predictions, ideally using out-of-fold predictions to avoid training leakage.

## Common Mistakes

- Applying a technique without checking its assumptions or the problem type.
- Using training data to estimate final real-world performance.
- Treating one good demonstration as proof of generalization.

## Troubleshooting

If a model behaves unexpectedly, check the input schema, data distribution, labels or objective, preprocessing, split strategy and evaluation metric. Reproduce the failure on a small controlled dataset before changing parameters.

## Interview Questions

### Q: What is stacking?
> level: Basic | type: Definition | exp: Fresher

Stacking trains a meta-model to combine base-model predictions, ideally using out-of-fold predictions to avoid training leakage.

### Q: When would this be useful?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Combine several decision trees to improve prediction stability on a structured business dataset. The choice must be validated against data and evaluation requirements.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is stacking?</summary>

**Answer:** Stacking trains a meta-model to combine base-model predictions, ideally using out-of-fold predictions to avoid training leakage.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify how this concept applies to the real-world example.
3. Describe a failure case and a metric or check that would detect it.

## Summary

- Stacking trains a meta-model to combine base-model predictions, ideally using out-of-fold predictions to avoid training leakage.
- Combine several decision trees to improve prediction stability on a structured business dataset.
