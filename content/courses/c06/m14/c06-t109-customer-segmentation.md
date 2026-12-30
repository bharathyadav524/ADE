---
id: c06-t109
title: "Customer segmentation"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [machine-learning, customer-segmentation]
objectives:
  - Give an accurate short interview definition.
  - Explain the main mechanism and relevant use case.
prerequisites: [c06-t108]
related: [c06-t001]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Initial topic-specific course draft pending detailed editorial review.
---

## Interview Question

**Customer segmentation**

## Technical Definition

Customer segmentation groups customers by behavior or characteristics using clustering, with segments evaluated for stability and business usefulness.

## Simple Explanation

Consider this real engineering problem: Build a portfolio project with a business question, a valid train/test split, baseline, evaluation and deployment plan. The concept in this lesson helps describe one specific part of that work. **Customer segmentation groups customers by behavior or characteristics using clustering, with segments evaluated for stability and business usefulness.**

## Why It Matters

Customer segmentation groups customers by behavior or characteristics using clustering, with segments evaluated for stability and business usefulness. Choosing a suitable method matters because model quality depends on data, evaluation and whether the technique fits the problem.

## How It Works Internally

1. **Define the input and objective.** Identify what is known, what must be predicted or discovered, and how success is measured.
2. **Apply the concept.** Customer segmentation groups customers by behavior or characteristics using clustering, with segments evaluated for stability and business usefulness.
3. **Evaluate the result.** Compare against a suitable baseline or independent evidence, and check failure cases.
4. **Avoid leakage and misuse.** Keep training and evaluation data separated and check the assumptions of the chosen technique.

## Visual Explanation

This diagram shows how **Customer segmentation** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  I["choose k = 3<br/>random centroids"] --> A["assign each point to nearest centroid"]
  A --> U["move centroid to mean of its points"]
  U --> Q{"centroids stable?"}
  Q -->|"no"| A
  Q -->|"yes"| C["3 clusters"]
```

## Real-World Example

Build a portfolio project with a business question, a valid train/test split, baseline, evaluation and deployment plan.

The relevant concept is: Customer segmentation groups customers by behavior or characteristics using clustering, with segments evaluated for stability and business usefulness.

## Common Mistakes

- Applying a technique without checking its assumptions or the problem type.
- Using training data to estimate final real-world performance.
- Treating one good demonstration as proof of generalization.

## Troubleshooting

If a model behaves unexpectedly, check the input schema, data distribution, labels or objective, preprocessing, split strategy and evaluation metric. Reproduce the failure on a small controlled dataset before changing parameters.

## Interview Questions

### Q: Customer segmentation
> level: Basic | type: Definition | exp: Fresher

Customer segmentation groups customers by behavior or characteristics using clustering, with segments evaluated for stability and business usefulness.

### Q: When would this be useful?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Build a portfolio project with a business question, a valid train/test split, baseline, evaluation and deployment plan. The choice must be validated against data and evaluation requirements.

## Check Your Understanding

<details>
<summary>What is the main idea behind customer segmentation?</summary>

**Answer:** Customer segmentation groups customers by behavior or characteristics using clustering, with segments evaluated for stability and business usefulness.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify how this concept applies to the real-world example.
3. Describe a failure case and a metric or check that would detect it.

## Summary

- Customer segmentation groups customers by behavior or characteristics using clustering, with segments evaluated for stability and business usefulness.
- Build a portfolio project with a business question, a valid train/test split, baseline, evaluation and deployment plan.
