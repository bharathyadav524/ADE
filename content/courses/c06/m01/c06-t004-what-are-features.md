---
id: c06-t004
title: "What are features?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [machine-learning, what-are-features]
objectives:
  - Give an accurate short interview definition.
  - Explain the main mechanism and relevant use case.
prerequisites: [c06-t003]
related: [c06-t005]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Initial topic-specific course draft pending detailed editorial review.
---

## Interview Question

**What are features?**

## Technical Definition

Features are the measurable input variables supplied to a model, such as age, transaction amount or encoded text; their quality and representation affect predictions.

## Simple Explanation

Consider this real engineering problem: Predict whether a support ticket needs the network team from its description and historical category. The concept in this lesson helps describe one specific part of that work. **Features are the measurable input variables supplied to a model, such as age, transaction amount or encoded text; their quality and representation affect predictions.**

## Why It Matters

Features are the measurable input variables supplied to a model, such as age, transaction amount or encoded text; their quality and representation affect predictions. Choosing a suitable method matters because model quality depends on data, evaluation and whether the technique fits the problem.

## How It Works Internally

1. **Define the input and objective.** Identify what is known, what must be predicted or discovered, and how success is measured.
2. **Apply the concept.** Features are the measurable input variables supplied to a model, such as age, transaction amount or encoded text; their quality and representation affect predictions.
3. **Evaluate the result.** Compare against a suitable baseline or independent evidence, and check failure cases.
4. **Avoid leakage and misuse.** Keep training and evaluation data separated and check the assumptions of the chosen technique.

## Visual Explanation

Concept map for **What are features?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Machine Learning<br/>module: ML Fundamentals"] --> T(["What are features?"])
  T --> D["What it is<br/>Features are the measurable input<br/>variables supplied to a model,<br/>such as age, transaction amount or<br/>encoded text, their ..."]
  T --> W["Why it matters<br/>Features are the measurable input<br/>variables supplied to a model,<br/>such as age, transaction amount or<br/>..."]
  D --> E["Real example<br/>Predict whether a support ticket<br/>needs the network team from its<br/>description and historical<br/>category."]
  D --> M["Watch out<br/>Applying a technique without<br/>checking its assumptions or the<br/>problem type."]
```

## Real-World Example

Predict whether a support ticket needs the network team from its description and historical category.

The relevant concept is: Features are the measurable input variables supplied to a model, such as age, transaction amount or encoded text; their quality and representation affect predictions.

## Practical Implementation

The following is a **verified numerical illustration**, not a trained production model.

```python
features = {"age": 28, "transactions": 3}
print(list(features.values()))
```

## Expected Output

```text
[28, 3]
```

The output was produced by executing the Python example.

## Common Mistakes

- Applying a technique without checking its assumptions or the problem type.
- Using training data to estimate final real-world performance.
- Treating one good demonstration as proof of generalization.

## Troubleshooting

If a model behaves unexpectedly, check the input schema, data distribution, labels or objective, preprocessing, split strategy and evaluation metric. Reproduce the failure on a small controlled dataset before changing parameters.

## Interview Questions

### Q: What are features?
> level: Basic | type: Definition | exp: Fresher

Features are the measurable input variables supplied to a model, such as age, transaction amount or encoded text; their quality and representation affect predictions.

### Q: When would this be useful?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Predict whether a support ticket needs the network team from its description and historical category. The choice must be validated against data and evaluation requirements.

## Check Your Understanding

<details>
<summary>What is the main idea behind what are features?</summary>

**Answer:** Features are the measurable input variables supplied to a model, such as age, transaction amount or encoded text; their quality and representation affect predictions.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify how this concept applies to the real-world example.
3. Describe a failure case and a metric or check that would detect it.

## Summary

- Features are the measurable input variables supplied to a model, such as age, transaction amount or encoded text; their quality and representation affect predictions.
- Predict whether a support ticket needs the network team from its description and historical category.
