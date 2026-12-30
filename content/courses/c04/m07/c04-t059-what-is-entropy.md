---
id: c04-t059
title: "What is entropy?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [mathematics, ai, what-is-entropy]
objectives:
  - Give an accurate, concise interview definition.
  - Explain the formula and solve a numerical example.
prerequisites: [c04-t058]
related: [c04-t060]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific mathematical draft awaiting independent review.
---

## Interview Question

**What is entropy?**

## Technical Definition

Shannon entropy measures average uncertainty of a discrete probability distribution in bits when logarithms use base two.

## Detailed Explanation

Shannon entropy measures average uncertainty of a discrete probability distribution in bits when logarithms use base two.

Information theory quantifies uncertainty and prediction quality. This concept matters because the numerical operations or assumptions described in the definition affect how a model represents, measures or learns from data.

## Simple Explanation

**Start with the numbers.** A fair binary variable has entropy −2×0.5log₂0.5=1 bit. Read the formula below, identify the input quantities and calculate the result step by step. Understanding the numbers is more useful than memorizing a symbol.

## Why It Matters

Information theory quantifies uncertainty and prediction quality. Shannon entropy measures average uncertainty of a discrete probability distribution in bits when logarithms use base two.

## Mathematical Explanation

**Formula or notation:** $H(X)=-\sum_i p_i\log_2 p_i$

**Worked example:** A fair binary variable has entropy −2×0.5log₂0.5=1 bit.

The result follows from substituting the stated input values into the formula. For topics involving statistical inference, interpretation also depends on the model assumptions.

## How It Works Internally

1. **Identify the input:** Use the values or objects in this example: A fair binary variable has entropy −2×0.5log₂0.5=1 bit.
2. **Apply the mathematical rule:** $H(X)=-\sum_i p_i\log_2 p_i$
3. **Interpret the result:** Shannon entropy measures average uncertainty of a discrete probability distribution in bits when logarithms use base two.
4. **Check assumptions:** Ensure compatible dimensions, valid probabilities, nonzero denominators and appropriate numerical precision wherever relevant.

## Visual Explanation

This diagram shows how **What is entropy?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  Pt["true distribution P<br/>[1, 0, 0]"] --> CE["cross-entropy = -sum P log Q"]
  Qp["predicted Q<br/>[0.7, 0.2, 0.1]"] --> CE
  CE --> V["= -log 0.7 = 0.36"]
  CE --> KL["KL(P||Q) = cross-entropy - entropy(P)"]
```

## Real-World Example

A fair binary variable has entropy −2×0.5log₂0.5=1 bit.

In AI or Data Engineering, the same operation may be applied to vectors, features, model parameters or evaluation statistics, depending on the module.

## Practical Implementation

```python
import math
p=[.5,.5]
print(-sum(x*math.log2(x) for x in p))
```

## Expected Output

```text
1.0
```

The output was verified by executing the Python example. Numerical rounding is shown where applicable.

## Common Mistakes

- Applying a formula without checking the units, dimensions or domain of its inputs.
- Treating an approximation as an exact value when numerical precision matters.
- Interpreting correlation or statistical evidence as proof of causation.

## Interview Questions

### Q: What is entropy?
> level: Basic | type: Definition | exp: Fresher

Shannon entropy measures average uncertainty of a discrete probability distribution in bits when logarithms use base two.

### Q: Show a numerical example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

A fair binary variable has entropy −2×0.5log₂0.5=1 bit. The relevant rule is $H(X)=-\sum_i p_i\log_2 p_i$

## Practice

1. Recalculate the worked example using different input numbers.
2. Explain what each symbol represents and check any assumptions.
3. Describe where this concept appears in an AI model or data-analysis task.

## Summary

- Shannon entropy measures average uncertainty of a discrete probability distribution in bits when logarithms use base two.
- A fair binary variable has entropy −2×0.5log₂0.5=1 bit.
