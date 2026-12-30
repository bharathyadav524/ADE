---
id: c06-t070
title: "What is a confusion matrix?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [machine-learning, what-is-a-confusion-matrix]
objectives:
  - Give an accurate short interview definition.
  - Explain the main mechanism and relevant use case.
prerequisites: [c06-t069]
related: [c06-t071]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Initial topic-specific course draft pending detailed editorial review.
---

## Interview Question

**What is a confusion matrix?**

## Technical Definition

A confusion matrix counts true positives, false positives, true negatives and false negatives to describe classification outcomes.

## Simple Explanation

Consider this real engineering problem: Evaluate a rare-fraud detector using precision, recall and confusion-matrix counts rather than accuracy alone. The concept in this lesson helps describe one specific part of that work. **A confusion matrix counts true positives, false positives, true negatives and false negatives to describe classification outcomes.**

## Why It Matters

A confusion matrix counts true positives, false positives, true negatives and false negatives to describe classification outcomes. Choosing a suitable method matters because model quality depends on data, evaluation and whether the technique fits the problem.

## How It Works Internally

1. **Define the input and objective.** Identify what is known, what must be predicted or discovered, and how success is measured.
2. **Apply the concept.** A confusion matrix counts true positives, false positives, true negatives and false negatives to describe classification outcomes.
3. **Evaluate the result.** Compare against a suitable baseline or independent evidence, and check failure cases.
4. **Avoid leakage and misuse.** Keep training and evaluation data separated and check the assumptions of the chosen technique.

## Visual Explanation

This diagram shows how **What is a confusion matrix?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

The relevant concept is: A confusion matrix counts true positives, false positives, true negatives and false negatives to describe classification outcomes.

## Practical Implementation

The following is a **verified numerical illustration**, not a trained production model.

```python
actual=[1,0,1,1]; predicted=[1,0,0,1]
tp=sum(a==1 and p==1 for a,p in zip(actual,predicted))
fp=sum(a==0 and p==1 for a,p in zip(actual,predicted))
fn=sum(a==1 and p==0 for a,p in zip(actual,predicted))
tn=sum(a==0 and p==0 for a,p in zip(actual,predicted))
print(tp,fp,fn,tn)
```

## Expected Output

```text
2 0 1 1
```

The output was produced by executing the Python example.

## Common Mistakes

- Applying a technique without checking its assumptions or the problem type.
- Using training data to estimate final real-world performance.
- Treating one good demonstration as proof of generalization.

## Troubleshooting

If a model behaves unexpectedly, check the input schema, data distribution, labels or objective, preprocessing, split strategy and evaluation metric. Reproduce the failure on a small controlled dataset before changing parameters.

## Interview Questions

### Q: What is a confusion matrix?
> level: Basic | type: Definition | exp: Fresher

A confusion matrix counts true positives, false positives, true negatives and false negatives to describe classification outcomes.

### Q: When would this be useful?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Evaluate a rare-fraud detector using precision, recall and confusion-matrix counts rather than accuracy alone. The choice must be validated against data and evaluation requirements.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is a confusion matrix?</summary>

**Answer:** A confusion matrix counts true positives, false positives, true negatives and false negatives to describe classification outcomes.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify how this concept applies to the real-world example.
3. Describe a failure case and a metric or check that would detect it.

## Summary

- A confusion matrix counts true positives, false positives, true negatives and false negatives to describe classification outcomes.
- Evaluate a rare-fraud detector using precision, recall and confusion-matrix counts rather than accuracy alone.
