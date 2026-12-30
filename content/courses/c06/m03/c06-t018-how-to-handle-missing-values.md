---
id: c06-t018
title: "How to handle missing values?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [machine-learning, how-to-handle-missing-values]
objectives:
  - Give an accurate short interview definition.
  - Explain the main mechanism and relevant use case.
prerequisites: [c06-t017]
related: [c06-t019]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Initial topic-specific course draft pending detailed editorial review.
---

## Interview Question

**How to handle missing values?**

## Technical Definition

Missing values can be dropped, imputed with statistics or models, or represented with missingness indicators; imputation must be fitted on training data only.

## Simple Explanation

Consider this real engineering problem: Clean a customer dataset, fit preprocessing only on training rows, then transform unseen records. The concept in this lesson helps describe one specific part of that work. **Missing values can be dropped, imputed with statistics or models, or represented with missingness indicators; imputation must be fitted on training data only.**

## Why It Matters

Missing values can be dropped, imputed with statistics or models, or represented with missingness indicators; imputation must be fitted on training data only. Choosing a suitable method matters because model quality depends on data, evaluation and whether the technique fits the problem.

## How It Works Internally

1. **Define the input and objective.** Identify what is known, what must be predicted or discovered, and how success is measured.
2. **Apply the concept.** Missing values can be dropped, imputed with statistics or models, or represented with missingness indicators; imputation must be fitted on training data only.
3. **Evaluate the result.** Compare against a suitable baseline or independent evidence, and check failure cases.
4. **Avoid leakage and misuse.** Keep training and evaluation data separated and check the assumptions of the chosen technique.

## Visual Explanation

This diagram shows how **How to handle missing values?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  RAW["raw data"] --> MV["missing values<br/>drop / impute median"]
  MV --> OUT["outliers<br/>IQR or z-score check"]
  OUT --> DUP["duplicates removed"]
  DUP --> CLEAN["clean training data"]
```

## Real-World Example

Clean a customer dataset, fit preprocessing only on training rows, then transform unseen records.

The relevant concept is: Missing values can be dropped, imputed with statistics or models, or represented with missingness indicators; imputation must be fitted on training data only.

## Common Mistakes

- Applying a technique without checking its assumptions or the problem type.
- Using training data to estimate final real-world performance.
- Treating one good demonstration as proof of generalization.

## Troubleshooting

If a model behaves unexpectedly, check the input schema, data distribution, labels or objective, preprocessing, split strategy and evaluation metric. Reproduce the failure on a small controlled dataset before changing parameters.

## Interview Questions

### Q: How to handle missing values?
> level: Basic | type: Definition | exp: Fresher

Missing values can be dropped, imputed with statistics or models, or represented with missingness indicators; imputation must be fitted on training data only.

### Q: When would this be useful?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Clean a customer dataset, fit preprocessing only on training rows, then transform unseen records. The choice must be validated against data and evaluation requirements.

## Check Your Understanding

<details>
<summary>What is the main idea behind how to handle missing values?</summary>

**Answer:** Missing values can be dropped, imputed with statistics or models, or represented with missingness indicators; imputation must be fitted on training data only.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify how this concept applies to the real-world example.
3. Describe a failure case and a metric or check that would detect it.

## Summary

- Missing values can be dropped, imputed with statistics or models, or represented with missingness indicators; imputation must be fitted on training data only.
- Clean a customer dataset, fit preprocessing only on training rows, then transform unseen records.
