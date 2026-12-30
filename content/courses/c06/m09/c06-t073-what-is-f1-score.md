---
id: c06-t073
title: "What is F1 score?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [machine-learning, what-is-f1-score]
objectives:
  - Give an accurate short interview definition.
  - Explain the main mechanism and relevant use case.
prerequisites: [c06-t072]
related: [c06-t074]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Initial topic-specific course draft pending detailed editorial review.
---

## Interview Question

**What is F1 score?**

## Technical Definition

F1 score is the harmonic mean of precision and recall, 2PR/(P+R), balancing both when they are defined.

## Simple Explanation

Consider this real engineering problem: Evaluate a rare-fraud detector using precision, recall and confusion-matrix counts rather than accuracy alone. The concept in this lesson helps describe one specific part of that work. **F1 score is the harmonic mean of precision and recall, 2PR/(P+R), balancing both when they are defined.**

## Why It Matters

F1 score is the harmonic mean of precision and recall, 2PR/(P+R), balancing both when they are defined. Choosing a suitable method matters because model quality depends on data, evaluation and whether the technique fits the problem.

## How It Works Internally

1. **Define the input and objective.** Identify what is known, what must be predicted or discovered, and how success is measured.
2. **Apply the concept.** F1 score is the harmonic mean of precision and recall, 2PR/(P+R), balancing both when they are defined.
3. **Evaluate the result.** Compare against a suitable baseline or independent evidence, and check failure cases.
4. **Avoid leakage and misuse.** Keep training and evaluation data separated and check the assumptions of the chosen technique.

## Visual Explanation

This diagram shows how **What is F1 score?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

The relevant concept is: F1 score is the harmonic mean of precision and recall, 2PR/(P+R), balancing both when they are defined.

## Practical Implementation

The following is a **verified numerical illustration**, not a trained production model.

```python
p,r=0.8,0.5
print(round(2*p*r/(p+r),4))
```

## Expected Output

```text
0.6154
```

The output was produced by executing the Python example.

## Common Mistakes

- Applying a technique without checking its assumptions or the problem type.
- Using training data to estimate final real-world performance.
- Treating one good demonstration as proof of generalization.

## Troubleshooting

If a model behaves unexpectedly, check the input schema, data distribution, labels or objective, preprocessing, split strategy and evaluation metric. Reproduce the failure on a small controlled dataset before changing parameters.

## Interview Questions

### Q: What is F1 score?
> level: Basic | type: Definition | exp: Fresher

F1 score is the harmonic mean of precision and recall, 2PR/(P+R), balancing both when they are defined.

### Q: When would this be useful?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Evaluate a rare-fraud detector using precision, recall and confusion-matrix counts rather than accuracy alone. The choice must be validated against data and evaluation requirements.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is f1 score?</summary>

**Answer:** F1 score is the harmonic mean of precision and recall, 2PR/(P+R), balancing both when they are defined.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify how this concept applies to the real-world example.
3. Describe a failure case and a metric or check that would detect it.

## Summary

- F1 score is the harmonic mean of precision and recall, 2PR/(P+R), balancing both when they are defined.
- Evaluate a rare-fraud detector using precision, recall and confusion-matrix counts rather than accuracy alone.
