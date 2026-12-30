---
id: c04-t060
title: "What is cross-entropy?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [mathematics, ai, what-is-cross-entropy]
objectives:
  - Give an accurate, concise interview definition.
  - Explain the formula and solve a numerical example.
prerequisites: [c04-t059]
related: [c04-t061]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific mathematical draft awaiting independent review.
---

## Interview Question

**What is cross-entropy?**

## Technical Definition

Cross-entropy measures the expected negative log probability assigned by a predicted distribution to outcomes drawn from a target distribution.

## Detailed Explanation

Cross-entropy measures the expected negative log probability assigned by a predicted distribution to outcomes drawn from a target distribution.

Information theory quantifies uncertainty and prediction quality. This concept matters because the numerical operations or assumptions described in the definition affect how a model represents, measures or learns from data.

## Simple Explanation

**Start with the numbers.** For one-hot target class 1 with predicted probability 0.8, loss is −ln(0.8)≈0.2231. Read the formula below, identify the input quantities and calculate the result step by step. Understanding the numbers is more useful than memorizing a symbol.

## Why It Matters

Information theory quantifies uncertainty and prediction quality. Cross-entropy measures the expected negative log probability assigned by a predicted distribution to outcomes drawn from a target distribution.

## Mathematical Explanation

**Formula or notation:** $H(p,q)=-\sum_i p_i\log q_i$

**Worked example:** For one-hot target class 1 with predicted probability 0.8, loss is −ln(0.8)≈0.2231.

The result follows from substituting the stated input values into the formula. For topics involving statistical inference, interpretation also depends on the model assumptions.

## How It Works Internally

1. **Identify the input:** Use the values or objects in this example: For one-hot target class 1 with predicted probability 0.8, loss is −ln(0.8)≈0.2231.
2. **Apply the mathematical rule:** $H(p,q)=-\sum_i p_i\log q_i$
3. **Interpret the result:** Cross-entropy measures the expected negative log probability assigned by a predicted distribution to outcomes drawn from a target distribution.
4. **Check assumptions:** Ensure compatible dimensions, valid probabilities, nonzero denominators and appropriate numerical precision wherever relevant.

## Visual Explanation

This diagram shows how **What is cross-entropy?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  Pt["true distribution P<br/>[1, 0, 0]"] --> CE["cross-entropy = -sum P log Q"]
  Qp["predicted Q<br/>[0.7, 0.2, 0.1]"] --> CE
  CE --> V["= -log 0.7 = 0.36"]
  CE --> KL["KL(P||Q) = cross-entropy - entropy(P)"]
```

## Real-World Example

For one-hot target class 1 with predicted probability 0.8, loss is −ln(0.8)≈0.2231.

In AI or Data Engineering, the same operation may be applied to vectors, features, model parameters or evaluation statistics, depending on the module.

## Practical Implementation

```python
import math
print(round(-math.log(.8),4))
```

## Expected Output

```text
0.2231
```

The output was verified by executing the Python example. Numerical rounding is shown where applicable.

## Common Mistakes

- Applying a formula without checking the units, dimensions or domain of its inputs.
- Treating an approximation as an exact value when numerical precision matters.
- Interpreting correlation or statistical evidence as proof of causation.

## Interview Questions

### Q: What is cross-entropy?
> level: Basic | type: Definition | exp: Fresher

Cross-entropy measures the expected negative log probability assigned by a predicted distribution to outcomes drawn from a target distribution.

### Q: Show a numerical example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

For one-hot target class 1 with predicted probability 0.8, loss is −ln(0.8)≈0.2231. The relevant rule is $H(p,q)=-\sum_i p_i\log q_i$

## Practice

1. Recalculate the worked example using different input numbers.
2. Explain what each symbol represents and check any assumptions.
3. Describe where this concept appears in an AI model or data-analysis task.

## Summary

- Cross-entropy measures the expected negative log probability assigned by a predicted distribution to outcomes drawn from a target distribution.
- For one-hot target class 1 with predicted probability 0.8, loss is −ln(0.8)≈0.2231.
