---
id: c04-t056
title: "What are local vs global minima?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [mathematics, ai, what-are-local-vs-global-minima]
objectives:
  - Give an accurate, concise interview definition.
  - Explain the formula and solve a numerical example.
prerequisites: [c04-t055]
related: [c04-t057]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific mathematical draft awaiting independent review.
---

## Interview Question

**What are local vs global minima?**

## Technical Definition

A local minimum is no greater than nearby objective values; a global minimum is no greater than any feasible value in the domain.

## Detailed Explanation

A local minimum is no greater than nearby objective values; a global minimum is no greater than any feasible value in the domain.

Optimization chooses model parameters by minimizing loss and balancing complexity. This concept matters because the numerical operations or assumptions described in the definition affect how a model represents, measures or learns from data.

## Simple Explanation

**Start with the numbers.** A nonconvex loss may have several valleys; the deepest is a global minimum. Read the formula below, identify the input quantities and calculate the result step by step. Understanding the numbers is more useful than memorizing a symbol.

## Why It Matters

Optimization chooses model parameters by minimizing loss and balancing complexity. A local minimum is no greater than nearby objective values; a global minimum is no greater than any feasible value in the domain.

## Mathematical Explanation

**Formula or notation:** $f(x^*)\le f(x)\text{ for all feasible }x$

**Worked example:** A nonconvex loss may have several valleys; the deepest is a global minimum.

The result follows from substituting the stated input values into the formula. For topics involving statistical inference, interpretation also depends on the model assumptions.

## How It Works Internally

1. **Identify the input:** Use the values or objects in this example: A nonconvex loss may have several valleys; the deepest is a global minimum.
2. **Apply the mathematical rule:** $f(x^*)\le f(x)\text{ for all feasible }x$
3. **Interpret the result:** A local minimum is no greater than nearby objective values; a global minimum is no greater than any feasible value in the domain.
4. **Check assumptions:** Ensure compatible dimensions, valid probabilities, nonzero denominators and appropriate numerical precision wherever relevant.

## Visual Explanation

Concept map for **What are local vs global minima?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Mathematics for AI & Machine Learning<br/>module: Optimization"] --> T(["What are local vs global<br/>minima?"])
  T --> A["local"]
  T --> B["global minima"]
  T --> D["What it is<br/>A local minimum is no greater than<br/>nearby objective values, a global<br/>minimum is no greater than any<br/>feasible value in ..."]
  T --> W["Why it matters<br/>Optimization chooses model<br/>parameters by minimizing loss and<br/>balancing complexity."]
  D --> E["Real example<br/>A nonconvex loss may have several<br/>valleys, the deepest is a global<br/>minimum."]
  D --> M["Watch out<br/>Applying a formula without<br/>checking the units, dimensions or<br/>domain of its inputs."]
```

## Real-World Example

A nonconvex loss may have several valleys; the deepest is a global minimum.

In AI or Data Engineering, the same operation may be applied to vectors, features, model parameters or evaluation statistics, depending on the module.

## Common Mistakes

- Applying a formula without checking the units, dimensions or domain of its inputs.
- Treating an approximation as an exact value when numerical precision matters.
- Interpreting correlation or statistical evidence as proof of causation.

## Interview Questions

### Q: What are local vs global minima?
> level: Basic | type: Definition | exp: Fresher

A local minimum is no greater than nearby objective values; a global minimum is no greater than any feasible value in the domain.

### Q: Show a numerical example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

A nonconvex loss may have several valleys; the deepest is a global minimum. The relevant rule is $f(x^*)\le f(x)\text{ for all feasible }x$

## Practice

1. Recalculate the worked example using different input numbers.
2. Explain what each symbol represents and check any assumptions.
3. Describe where this concept appears in an AI model or data-analysis task.

## Summary

- A local minimum is no greater than nearby objective values; a global minimum is no greater than any feasible value in the domain.
- A nonconvex loss may have several valleys; the deepest is a global minimum.
