---
id: c04-t024
title: "What is a derivative?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [mathematics, ai, what-is-a-derivative]
objectives:
  - Give an accurate, concise interview definition.
  - Explain the formula and solve a numerical example.
prerequisites: [c04-t023]
related: [c04-t025]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific mathematical draft awaiting independent review.
---

## Interview Question

**What is a derivative?**

## Technical Definition

A derivative is the instantaneous rate of change of a differentiable function, defined as the limit of the difference quotient.

## Detailed Explanation

A derivative is the instantaneous rate of change of a differentiable function, defined as the limit of the difference quotient.

Calculus describes change and supplies the gradients used for model training. This concept matters because the numerical operations or assumptions described in the definition affect how a model represents, measures or learns from data.

## Simple Explanation

**Start with the numbers.** For f(x)=x², f'(x)=2x, so the slope at x=3 is 6. Read the formula below, identify the input quantities and calculate the result step by step. Understanding the numbers is more useful than memorizing a symbol.

## Why It Matters

Calculus describes change and supplies the gradients used for model training. A derivative is the instantaneous rate of change of a differentiable function, defined as the limit of the difference quotient.

## Mathematical Explanation

**Formula or notation:** $f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}$

**Worked example:** For f(x)=x², f'(x)=2x, so the slope at x=3 is 6.

The result follows from substituting the stated input values into the formula. For topics involving statistical inference, interpretation also depends on the model assumptions.

## How It Works Internally

1. **Identify the input:** Use the values or objects in this example: For f(x)=x², f'(x)=2x, so the slope at x=3 is 6.
2. **Apply the mathematical rule:** $f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}$
3. **Interpret the result:** A derivative is the instantaneous rate of change of a differentiable function, defined as the limit of the difference quotient.
4. **Check assumptions:** Ensure compatible dimensions, valid probabilities, nonzero denominators and appropriate numerical precision wherever relevant.

## Visual Explanation

This diagram shows how **What is a derivative?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  X["input x"] --> Z["z = w*x + b"] --> A["a = sigmoid(z)"] --> L["loss L"]
  L -.->|"dL/da"| A
  A -.->|"dL/dz = dL/da * da/dz"| Z
  Z -.->|"dL/dw = dL/dz * x"| W["update w = w - lr * dL/dw"]
```

## Real-World Example

For f(x)=x², f'(x)=2x, so the slope at x=3 is 6.

In AI or Data Engineering, the same operation may be applied to vectors, features, model parameters or evaluation statistics, depending on the module.

## Practical Implementation

```python
def f(x): return x*x
h=1e-5
print(round((f(3+h)-f(3-h))/(2*h),4))
```

## Expected Output

```text
6.0
```

The output was verified by executing the Python example. Numerical rounding is shown where applicable.

## Common Mistakes

- Applying a formula without checking the units, dimensions or domain of its inputs.
- Treating an approximation as an exact value when numerical precision matters.
- Interpreting correlation or statistical evidence as proof of causation.

## Interview Questions

### Q: What is a derivative?
> level: Basic | type: Definition | exp: Fresher

A derivative is the instantaneous rate of change of a differentiable function, defined as the limit of the difference quotient.

### Q: Show a numerical example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

For f(x)=x², f'(x)=2x, so the slope at x=3 is 6. The relevant rule is $f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}$

## Practice

1. Recalculate the worked example using different input numbers.
2. Explain what each symbol represents and check any assumptions.
3. Describe where this concept appears in an AI model or data-analysis task.

## Summary

- A derivative is the instantaneous rate of change of a differentiable function, defined as the limit of the difference quotient.
- For f(x)=x², f'(x)=2x, so the slope at x=3 is 6.
