---
id: c04-t018
title: "What is a tensor?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [mathematics, ai, what-is-a-tensor]
objectives:
  - Give an accurate, concise interview definition.
  - Explain the formula and solve a numerical example.
prerequisites: [c04-t017]
related: [c04-t019]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific mathematical draft awaiting independent review.
---

## Interview Question

**What is a tensor?**

## Technical Definition

A tensor is a multidimensional array used in machine learning; scalars have rank zero, vectors rank one and matrices rank two in array terminology.

## Detailed Explanation

A tensor is a multidimensional array used in machine learning; scalars have rank zero, vectors rank one and matrices rank two in array terminology.

Linear algebra describes data and neural-network transformations using vectors, matrices and tensors. This concept matters because the numerical operations or assumptions described in the definition affect how a model represents, measures or learns from data.

## Simple Explanation

**Start with the numbers.** A batch of 8 RGB images of size 32×32 has shape (8,32,32,3). Read the formula below, identify the input quantities and calculate the result step by step. Understanding the numbers is more useful than memorizing a symbol.

## Why It Matters

Linear algebra describes data and neural-network transformations using vectors, matrices and tensors. A tensor is a multidimensional array used in machine learning; scalars have rank zero, vectors rank one and matrices rank two in array terminology.

## Mathematical Explanation

**Formula or notation:** $X\in\mathbb R^{b\times h\times w\times c}$

**Worked example:** A batch of 8 RGB images of size 32×32 has shape (8,32,32,3).

The result follows from substituting the stated input values into the formula. For topics involving statistical inference, interpretation also depends on the model assumptions.

## How It Works Internally

1. **Identify the input:** Use the values or objects in this example: A batch of 8 RGB images of size 32×32 has shape (8,32,32,3).
2. **Apply the mathematical rule:** $X\in\mathbb R^{b\times h\times w\times c}$
3. **Interpret the result:** A tensor is a multidimensional array used in machine learning; scalars have rank zero, vectors rank one and matrices rank two in array terminology.
4. **Check assumptions:** Ensure compatible dimensions, valid probabilities, nonzero denominators and appropriate numerical precision wherever relevant.

## Visual Explanation

Concept map for **What is a tensor?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Mathematics for AI & Machine Learning<br/>module: Linear Algebra"] --> T(["What is a tensor?"])
  T --> D["What it is<br/>A tensor is a multidimensional<br/>array used in machine learning,<br/>scalars have rank zero, vectors<br/>rank one and matrices ..."]
  T --> W["Why it matters<br/>Linear algebra describes data and<br/>neural-network transformations<br/>using vectors, matrices and ..."]
  D --> E["Real example<br/>A batch of 8 RGB images of size<br/>32×32 has shape (8,32,32,3)."]
  D --> M["Watch out<br/>Applying a formula without<br/>checking the units, dimensions or<br/>domain of its inputs."]
```

## Real-World Example

A batch of 8 RGB images of size 32×32 has shape (8,32,32,3).

In AI or Data Engineering, the same operation may be applied to vectors, features, model parameters or evaluation statistics, depending on the module.

## Common Mistakes

- Applying a formula without checking the units, dimensions or domain of its inputs.
- Treating an approximation as an exact value when numerical precision matters.
- Interpreting correlation or statistical evidence as proof of causation.

## Interview Questions

### Q: What is a tensor?
> level: Basic | type: Definition | exp: Fresher

A tensor is a multidimensional array used in machine learning; scalars have rank zero, vectors rank one and matrices rank two in array terminology.

### Q: Show a numerical example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

A batch of 8 RGB images of size 32×32 has shape (8,32,32,3). The relevant rule is $X\in\mathbb R^{b\times h\times w\times c}$

## Practice

1. Recalculate the worked example using different input numbers.
2. Explain what each symbol represents and check any assumptions.
3. Describe where this concept appears in an AI model or data-analysis task.

## Summary

- A tensor is a multidimensional array used in machine learning; scalars have rank zero, vectors rank one and matrices rank two in array terminology.
- A batch of 8 RGB images of size 32×32 has shape (8,32,32,3).
