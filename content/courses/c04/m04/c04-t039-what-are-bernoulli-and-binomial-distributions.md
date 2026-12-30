---
id: c04-t039
title: "What are Bernoulli and binomial distributions?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [mathematics, ai, what-are-bernoulli-and-binomial-distributions]
objectives:
  - Give an accurate, concise interview definition.
  - Explain the formula and solve a numerical example.
prerequisites: [c04-t038]
related: [c04-t040]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific mathematical draft awaiting independent review.
---

## Interview Question

**What are Bernoulli and binomial distributions?**

## Technical Definition

A Bernoulli distribution models one binary trial with success probability p; a binomial distribution models the number of successes in n independent Bernoulli trials with common p.

## Detailed Explanation

A Bernoulli distribution models one binary trial with success probability p; a binomial distribution models the number of successes in n independent Bernoulli trials with common p.

Probability describes uncertain outcomes and probabilistic predictions. This concept matters because the numerical operations or assumptions described in the definition affect how a model represents, measures or learns from data.

## Simple Explanation

**Start with the numbers.** For 3 fair flips, P(exactly 2 heads)=3×(0.5)³=0.375. Read the formula below, identify the input quantities and calculate the result step by step. Understanding the numbers is more useful than memorizing a symbol.

## Why It Matters

Probability describes uncertain outcomes and probabilistic predictions. A Bernoulli distribution models one binary trial with success probability p; a binomial distribution models the number of successes in n independent Bernoulli trials with common p.

## Mathematical Explanation

**Formula or notation:** $P(X=k)=\binom nk p^k(1-p)^{n-k}$

**Worked example:** For 3 fair flips, P(exactly 2 heads)=3×(0.5)³=0.375.

The result follows from substituting the stated input values into the formula. For topics involving statistical inference, interpretation also depends on the model assumptions.

## How It Works Internally

1. **Identify the input:** Use the values or objects in this example: For 3 fair flips, P(exactly 2 heads)=3×(0.5)³=0.375.
2. **Apply the mathematical rule:** $P(X=k)=\binom nk p^k(1-p)^{n-k}$
3. **Interpret the result:** A Bernoulli distribution models one binary trial with success probability p; a binomial distribution models the number of successes in n independent Bernoulli trials with common p.
4. **Check assumptions:** Ensure compatible dimensions, valid probabilities, nonzero denominators and appropriate numerical precision wherever relevant.

## Visual Explanation

This diagram shows how **What are Bernoulli and binomial distributions?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  P["Prior P(spam) = 0.2"] --> BAYES["Bayes theorem<br/>P(spam|word) = P(word|spam) P(spam) / P(word)"]
  LIK["Likelihood P(word|spam) = 0.6"] --> BAYES
  EV["Evidence P(word) = 0.2"] --> BAYES
  BAYES --> POST["Posterior = 0.6"]
```

## Real-World Example

For 3 fair flips, P(exactly 2 heads)=3×(0.5)³=0.375.

In AI or Data Engineering, the same operation may be applied to vectors, features, model parameters or evaluation statistics, depending on the module.

## Common Mistakes

- Applying a formula without checking the units, dimensions or domain of its inputs.
- Treating an approximation as an exact value when numerical precision matters.
- Interpreting correlation or statistical evidence as proof of causation.

## Interview Questions

### Q: What are Bernoulli and binomial distributions?
> level: Basic | type: Definition | exp: Fresher

A Bernoulli distribution models one binary trial with success probability p; a binomial distribution models the number of successes in n independent Bernoulli trials with common p.

### Q: Show a numerical example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

For 3 fair flips, P(exactly 2 heads)=3×(0.5)³=0.375. The relevant rule is $P(X=k)=\binom nk p^k(1-p)^{n-k}$

## Practice

1. Recalculate the worked example using different input numbers.
2. Explain what each symbol represents and check any assumptions.
3. Describe where this concept appears in an AI model or data-analysis task.

## Summary

- A Bernoulli distribution models one binary trial with success probability p; a binomial distribution models the number of successes in n independent Bernoulli trials with common p.
- For 3 fair flips, P(exactly 2 heads)=3×(0.5)³=0.375.
