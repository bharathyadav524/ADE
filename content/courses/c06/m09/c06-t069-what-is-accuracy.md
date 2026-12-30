---
id: c06-t069
title: "What is accuracy?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [machine-learning, what-is-accuracy]
objectives:
  - Give an accurate short interview definition.
  - Explain the main mechanism and relevant use case.
prerequisites: [c06-t068]
related: [c06-t070]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Initial topic-specific course draft pending detailed editorial review.
---

## Interview Question

**What is accuracy?**

## Technical Definition

Accuracy is the fraction of correct predictions among all predictions, but can be misleading when classes are imbalanced.

## Simple Explanation

Consider this real engineering problem: Evaluate a rare-fraud detector using precision, recall and confusion-matrix counts rather than accuracy alone. The concept in this lesson helps describe one specific part of that work. **Accuracy is the fraction of correct predictions among all predictions, but can be misleading when classes are imbalanced.**

## Why It Matters

Accuracy is the fraction of correct predictions among all predictions, but can be misleading when classes are imbalanced. Choosing a suitable method matters because model quality depends on data, evaluation and whether the technique fits the problem.

## How It Works Internally

1. **Define the input and objective.** Identify what is known, what must be predicted or discovered, and how success is measured.
2. **Apply the concept.** Accuracy is the fraction of correct predictions among all predictions, but can be misleading when classes are imbalanced.
3. **Evaluate the result.** Compare against a suitable baseline or independent evidence, and check failure cases.
4. **Avoid leakage and misuse.** Keep training and evaluation data separated and check the assumptions of the chosen technique.

## Visual Explanation

This diagram shows how **What is accuracy?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  subgraph CM["Confusion matrix"]
    TP["TP: predicted fraud, is fraud"]
    FP["FP: predicted fraud, is normal"]
    FN["FN: predicted normal, is fraud"]
    TN["TN: predicted normal, is normal"]
  end
  TP --> P["Precision = TP / (TP + FP)"]
  FP --> P
  TP --> R["Recall = TP / (TP + FN)"]
  FN --> R
  P & R --> F1["F1 = 2PR / (P + R)"]
```

## Real-World Example

Evaluate a rare-fraud detector using precision, recall and confusion-matrix counts rather than accuracy alone.

The relevant concept is: Accuracy is the fraction of correct predictions among all predictions, but can be misleading when classes are imbalanced.

## Practical Implementation

The following is a **verified numerical illustration**, not a trained production model.

```python
actual=[1,0,1,1]; predicted=[1,0,0,1]
print(sum(a==p for a,p in zip(actual,predicted))/len(actual))
```

## Expected Output

```text
0.75
```

The output was produced by executing the Python example.

## Common Mistakes

- Applying a technique without checking its assumptions or the problem type.
- Using training data to estimate final real-world performance.
- Treating one good demonstration as proof of generalization.

## Troubleshooting

If a model behaves unexpectedly, check the input schema, data distribution, labels or objective, preprocessing, split strategy and evaluation metric. Reproduce the failure on a small controlled dataset before changing parameters.

## Interview Questions

### Q: What is accuracy?
> level: Basic | type: Definition | exp: Fresher

Accuracy is the fraction of correct predictions among all predictions, but can be misleading when classes are imbalanced.

### Q: When would this be useful?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Evaluate a rare-fraud detector using precision, recall and confusion-matrix counts rather than accuracy alone. The choice must be validated against data and evaluation requirements.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is accuracy?</summary>

**Answer:** Accuracy is the fraction of correct predictions among all predictions, but can be misleading when classes are imbalanced.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify how this concept applies to the real-world example.
3. Describe a failure case and a metric or check that would detect it.

## Summary

- Accuracy is the fraction of correct predictions among all predictions, but can be misleading when classes are imbalanced.
- Evaluate a rare-fraud detector using precision, recall and confusion-matrix counts rather than accuracy alone.
