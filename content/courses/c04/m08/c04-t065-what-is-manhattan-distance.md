---
id: c04-t065
title: "What is Manhattan distance?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [mathematics, ai, what-is-manhattan-distance]
objectives:
  - Give an accurate, concise interview definition.
  - Explain the formula and solve a numerical example.
prerequisites: [c04-t064]
related: [c04-t066]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific mathematical draft awaiting independent review.
---

## Interview Question

**What is Manhattan distance?**

## Technical Definition

Manhattan distance is the sum of absolute coordinate differences, also called L1 distance.

## Detailed Explanation

Manhattan distance is the sum of absolute coordinate differences, also called L1 distance.

Distance and similarity measures compare numerical representations and embeddings. This concept matters because the numerical operations or assumptions described in the definition affect how a model represents, measures or learns from data.

## Simple Explanation

**Start with the numbers.** Distance between [0,0] and [3,4] is 7. Read the formula below, identify the input quantities and calculate the result step by step. Understanding the numbers is more useful than memorizing a symbol.

## Why It Matters

Distance and similarity measures compare numerical representations and embeddings. Manhattan distance is the sum of absolute coordinate differences, also called L1 distance.

## Mathematical Explanation

**Formula or notation:** $d_1(x,y)=\sum_i|x_i-y_i|$

**Worked example:** Distance between [0,0] and [3,4] is 7.

The result follows from substituting the stated input values into the formula. For topics involving statistical inference, interpretation also depends on the model assumptions.

## How It Works Internally

1. **Identify the input:** Use the values or objects in this example: Distance between [0,0] and [3,4] is 7.
2. **Apply the mathematical rule:** $d_1(x,y)=\sum_i|x_i-y_i|$
3. **Interpret the result:** Manhattan distance is the sum of absolute coordinate differences, also called L1 distance.
4. **Check assumptions:** Ensure compatible dimensions, valid probabilities, nonzero denominators and appropriate numerical precision wherever relevant.

## Visual Explanation

Concept map for **What is Manhattan distance?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Mathematics for AI & Machine Learning<br/>module: Distance & Similarity"] --> T(["What is Manhattan distance?"])
  T --> D["What it is<br/>Manhattan distance is the sum of<br/>absolute coordinate differences,<br/>also called L1 distance."]
  T --> W["Why it matters<br/>Distance and similarity measures<br/>compare numerical representations<br/>and embeddings."]
  D --> E["Real example<br/>Distance between 0,0 and 3,4 is 7."]
  D --> M["Watch out<br/>Applying a formula without<br/>checking the units, dimensions or<br/>domain of its inputs."]
```

## Real-World Example

Distance between [0,0] and [3,4] is 7.

In AI or Data Engineering, the same operation may be applied to vectors, features, model parameters or evaluation statistics, depending on the module.

## Practical Implementation

```python
print(sum(abs(a-b) for a,b in zip([0,0],[3,4])))
```

## Expected Output

```text
7
```

The output was verified by executing the Python example. Numerical rounding is shown where applicable.

## Common Mistakes

- Applying a formula without checking the units, dimensions or domain of its inputs.
- Treating an approximation as an exact value when numerical precision matters.
- Interpreting correlation or statistical evidence as proof of causation.

## Interview Questions

### Q: What is Manhattan distance?
> level: Basic | type: Definition | exp: Fresher

Manhattan distance is the sum of absolute coordinate differences, also called L1 distance.

### Q: Show a numerical example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

Distance between [0,0] and [3,4] is 7. The relevant rule is $d_1(x,y)=\sum_i|x_i-y_i|$

## Practice

1. Recalculate the worked example using different input numbers.
2. Explain what each symbol represents and check any assumptions.
3. Describe where this concept appears in an AI model or data-analysis task.

## Summary

- Manhattan distance is the sum of absolute coordinate differences, also called L1 distance.
- Distance between [0,0] and [3,4] is 7.
