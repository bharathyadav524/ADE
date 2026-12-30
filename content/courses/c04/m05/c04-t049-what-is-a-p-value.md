---
id: c04-t049
title: "What is a p-value?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [mathematics, ai, what-is-a-p-value]
objectives:
  - Give an accurate, concise interview definition.
  - Explain the formula and solve a numerical example.
prerequisites: [c04-t048]
related: [c04-t050]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific mathematical draft awaiting independent review.
---

## Interview Question

**What is a p-value?**

## Technical Definition

A p-value is the probability, assuming the null hypothesis and test assumptions hold, of observing a test statistic at least as extreme as the one measured.

## Detailed Explanation

A p-value is the probability, assuming the null hypothesis and test assumptions hold, of observing a test statistic at least as extreme as the one measured.

Statistics summarizes data and quantifies uncertainty in estimates and experiments. This concept matters because the numerical operations or assumptions described in the definition affect how a model represents, measures or learns from data.

## Simple Explanation

**Start with the numbers.** p=0.03 means such an extreme result would occur about 3% of the time under H₀; it is not P(H₀ is true). Read the formula below, identify the input quantities and calculate the result step by step. Understanding the numbers is more useful than memorizing a symbol.

## Why It Matters

Statistics summarizes data and quantifies uncertainty in estimates and experiments. A p-value is the probability, assuming the null hypothesis and test assumptions hold, of observing a test statistic at least as extreme as the one measured.

## Mathematical Explanation

**Formula or notation:** $p=P(T\text{ at least as extreme}\mid H_0)$

**Worked example:** p=0.03 means such an extreme result would occur about 3% of the time under H₀; it is not P(H₀ is true).

The result follows from substituting the stated input values into the formula. For topics involving statistical inference, interpretation also depends on the model assumptions.

## How It Works Internally

1. **Identify the input:** Use the values or objects in this example: p=0.03 means such an extreme result would occur about 3% of the time under H₀; it is not P(H₀ is true).
2. **Apply the mathematical rule:** $p=P(T\text{ at least as extreme}\mid H_0)$
3. **Interpret the result:** A p-value is the probability, assuming the null hypothesis and test assumptions hold, of observing a test statistic at least as extreme as the one measured.
4. **Check assumptions:** Ensure compatible dimensions, valid probabilities, nonzero denominators and appropriate numerical precision wherever relevant.

## Visual Explanation

This diagram shows how **What is a p-value?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TD
  H0["H0: no difference"] --> T["collect sample, compute test statistic"]
  T --> P["p-value = P(result this extreme | H0 true)"]
  P --> Q{"p < 0.05?"}
  Q -->|"yes"| R["reject H0 (statistically significant)"]
  Q -->|"no"| K["fail to reject H0"]
```

## Real-World Example

p=0.03 means such an extreme result would occur about 3% of the time under H₀; it is not P(H₀ is true).

In AI or Data Engineering, the same operation may be applied to vectors, features, model parameters or evaluation statistics, depending on the module.

## Common Mistakes

- Applying a formula without checking the units, dimensions or domain of its inputs.
- Treating an approximation as an exact value when numerical precision matters.
- Interpreting correlation or statistical evidence as proof of causation.

## Interview Questions

### Q: What is a p-value?
> level: Basic | type: Definition | exp: Fresher

A p-value is the probability, assuming the null hypothesis and test assumptions hold, of observing a test statistic at least as extreme as the one measured.

### Q: Show a numerical example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

p=0.03 means such an extreme result would occur about 3% of the time under H₀; it is not P(H₀ is true). The relevant rule is $p=P(T\text{ at least as extreme}\mid H_0)$

## Practice

1. Recalculate the worked example using different input numbers.
2. Explain what each symbol represents and check any assumptions.
3. Describe where this concept appears in an AI model or data-analysis task.

## Summary

- A p-value is the probability, assuming the null hypothesis and test assumptions hold, of observing a test statistic at least as extreme as the one measured.
- p=0.03 means such an extreme result would occur about 3% of the time under H₀; it is not P(H₀ is true).
