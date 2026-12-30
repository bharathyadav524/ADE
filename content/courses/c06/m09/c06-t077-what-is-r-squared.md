---
id: c06-t077
title: "What is R-squared?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [machine-learning, what-is-r-squared]
objectives:
  - Give an accurate short interview definition.
  - Explain the main mechanism and relevant use case.
prerequisites: [c06-t076]
related: [c06-t078]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Initial topic-specific course draft pending detailed editorial review.
---

## Interview Question

**What is R-squared?**

## Technical Definition

R-squared compares residual squared error with a mean-prediction baseline, 1-SSE/SST, and can be negative on test data.

## Simple Explanation

Consider this real engineering problem: Evaluate a rare-fraud detector using precision, recall and confusion-matrix counts rather than accuracy alone. The concept in this lesson helps describe one specific part of that work. **R-squared compares residual squared error with a mean-prediction baseline, 1-SSE/SST, and can be negative on test data.**

## Why It Matters

R-squared compares residual squared error with a mean-prediction baseline, 1-SSE/SST, and can be negative on test data. Choosing a suitable method matters because model quality depends on data, evaluation and whether the technique fits the problem.

## How It Works Internally

1. **Define the input and objective.** Identify what is known, what must be predicted or discovered, and how success is measured.
2. **Apply the concept.** R-squared compares residual squared error with a mean-prediction baseline, 1-SSE/SST, and can be negative on test data.
3. **Evaluate the result.** Compare against a suitable baseline or independent evidence, and check failure cases.
4. **Avoid leakage and misuse.** Keep training and evaluation data separated and check the assumptions of the chosen technique.

## Visual Explanation

Concept map for **What is R-squared?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Machine Learning<br/>module: Model Evaluation"] --> T(["What is R-squared?"])
  T --> D["What it is<br/>R-squared compares residual<br/>squared error with a<br/>mean-prediction baseline,<br/>1-SSE/SST, and can be negative on<br/>test data."]
  T --> W["Why it matters<br/>R-squared compares residual<br/>squared error with a<br/>mean-prediction baseline,<br/>1-SSE/SST, and can be ..."]
  D --> E["Real example<br/>Evaluate a rare-fraud detector<br/>using precision, recall and<br/>confusion-matrix counts rather<br/>than accuracy alone."]
  D --> M["Watch out<br/>Applying a technique without<br/>checking its assumptions or the<br/>problem type."]
```

## Real-World Example

Evaluate a rare-fraud detector using precision, recall and confusion-matrix counts rather than accuracy alone.

The relevant concept is: R-squared compares residual squared error with a mean-prediction baseline, 1-SSE/SST, and can be negative on test data.

## Practical Implementation

The following is a **verified numerical illustration**, not a trained production model.

```python
actual=[1,2,3]; pred=[1,2,2]
mean=sum(actual)/len(actual)
print(round(1-sum((a-p)**2 for a,p in zip(actual,pred))/sum((a-mean)**2 for a in actual),4))
```

## Expected Output

```text
0.5
```

The output was produced by executing the Python example.

## Common Mistakes

- Applying a technique without checking its assumptions or the problem type.
- Using training data to estimate final real-world performance.
- Treating one good demonstration as proof of generalization.

## Troubleshooting

If a model behaves unexpectedly, check the input schema, data distribution, labels or objective, preprocessing, split strategy and evaluation metric. Reproduce the failure on a small controlled dataset before changing parameters.

## Interview Questions

### Q: What is R-squared?
> level: Basic | type: Definition | exp: Fresher

R-squared compares residual squared error with a mean-prediction baseline, 1-SSE/SST, and can be negative on test data.

### Q: When would this be useful?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Evaluate a rare-fraud detector using precision, recall and confusion-matrix counts rather than accuracy alone. The choice must be validated against data and evaluation requirements.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is r-squared?</summary>

**Answer:** R-squared compares residual squared error with a mean-prediction baseline, 1-SSE/SST, and can be negative on test data.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify how this concept applies to the real-world example.
3. Describe a failure case and a metric or check that would detect it.

## Summary

- R-squared compares residual squared error with a mean-prediction baseline, 1-SSE/SST, and can be negative on test data.
- Evaluate a rare-fraud detector using precision, recall and confusion-matrix counts rather than accuracy alone.
