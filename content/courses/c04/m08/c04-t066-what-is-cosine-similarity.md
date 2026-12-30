---
id: c04-t066
title: "What is cosine similarity?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [mathematics, ai, what-is-cosine-similarity]
objectives:
  - Give an accurate, concise interview definition.
  - Explain the formula and solve a numerical example.
prerequisites: [c04-t065]
related: [c04-t067]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific mathematical draft awaiting independent review.
---

## Interview Question

**What is cosine similarity?**

## Technical Definition

Cosine similarity compares vector directions using normalized dot product and is undefined for zero-length vectors.

## Detailed Explanation

Cosine similarity compares vector directions using normalized dot product and is undefined for zero-length vectors.

Distance and similarity measures compare numerical representations and embeddings. This concept matters because the numerical operations or assumptions described in the definition affect how a model represents, measures or learns from data.

## Simple Explanation

**Start with the numbers.** For x=[1,0], y=[0,1], similarity is 0; for y=[2,0], similarity is 1. Read the formula below, identify the input quantities and calculate the result step by step. Understanding the numbers is more useful than memorizing a symbol.

## Why It Matters

Distance and similarity measures compare numerical representations and embeddings. Cosine similarity compares vector directions using normalized dot product and is undefined for zero-length vectors.

## Mathematical Explanation

**Formula or notation:** $\cos\theta=\frac{x\cdot y}{\|x\|\|y\|}$

**Worked example:** For x=[1,0], y=[0,1], similarity is 0; for y=[2,0], similarity is 1.

The result follows from substituting the stated input values into the formula. For topics involving statistical inference, interpretation also depends on the model assumptions.

## How It Works Internally

1. **Identify the input:** Use the values or objects in this example: For x=[1,0], y=[0,1], similarity is 0; for y=[2,0], similarity is 1.
2. **Apply the mathematical rule:** $\cos\theta=\frac{x\cdot y}{\|x\|\|y\|}$
3. **Interpret the result:** Cosine similarity compares vector directions using normalized dot product and is undefined for zero-length vectors.
4. **Check assumptions:** Ensure compatible dimensions, valid probabilities, nonzero denominators and appropriate numerical precision wherever relevant.

## Visual Explanation

This diagram shows how **What is cosine similarity?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  A["a = [1, 2]"] --> DOT["a . b = 1x3 + 2x4 = 11"]
  B["b = [3, 4]"] --> DOT
  DOT --> COS["cosine = a.b / (|a| |b|)<br/>= 11 / (2.24 x 5) = 0.98"]
  COS --> MEAN["near 1 -> same direction / similar meaning"]
```

## Real-World Example

For x=[1,0], y=[0,1], similarity is 0; for y=[2,0], similarity is 1.

In AI or Data Engineering, the same operation may be applied to vectors, features, model parameters or evaluation statistics, depending on the module.

## Practical Implementation

```python
import math
a=[1,0];b=[0,1]
dot=sum(x*y for x,y in zip(a,b))
print(dot/(math.dist(a,[0,0])*math.dist(b,[0,0])))
```

## Expected Output

```text
0.0
```

The output was verified by executing the Python example. Numerical rounding is shown where applicable.

## Common Mistakes

- Applying a formula without checking the units, dimensions or domain of its inputs.
- Treating an approximation as an exact value when numerical precision matters.
- Interpreting correlation or statistical evidence as proof of causation.

## Interview Questions

### Q: What is cosine similarity?
> level: Basic | type: Definition | exp: Fresher

Cosine similarity compares vector directions using normalized dot product and is undefined for zero-length vectors.

### Q: Show a numerical example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

For x=[1,0], y=[0,1], similarity is 0; for y=[2,0], similarity is 1. The relevant rule is $\cos\theta=\frac{x\cdot y}{\|x\|\|y\|}$

## Practice

1. Recalculate the worked example using different input numbers.
2. Explain what each symbol represents and check any assumptions.
3. Describe where this concept appears in an AI model or data-analysis task.

## Summary

- Cosine similarity compares vector directions using normalized dot product and is undefined for zero-length vectors.
- For x=[1,0], y=[0,1], similarity is 0; for y=[2,0], similarity is 1.
