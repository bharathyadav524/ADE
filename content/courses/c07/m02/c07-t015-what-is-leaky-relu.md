---
id: c07-t015
title: "What is Leaky ReLU?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [deep-learning, what-is-leaky-relu]
objectives:
  - Explain the concept in a short interview definition.
  - Work through its technical example and limitations.
prerequisites: [c07-t014]
related: [c07-t016]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is Leaky ReLU?**

## Technical Definition

Leaky ReLU returns x for positive inputs and αx for negative inputs, retaining a small negative-side gradient.

## Detailed Explanation

Leaky ReLU returns x for positive inputs and αx for negative inputs, retaining a small negative-side gradient.

**Worked example:** With α=0.01, LeakyReLU(-2)=-0.02.

## Simple Explanation

Start with this concrete situation: With α=0.01, LeakyReLU(-2)=-0.02. The definition describes the operation, and the example shows the input, calculation or model behavior it produces.

## Why It Matters

Leaky ReLU returns x for positive inputs and αx for negative inputs, retaining a small negative-side gradient. This distinction affects architecture choice, training stability or the interpretation of model predictions.

## How It Works Internally

1. **Identify the inputs.** Determine the features, tensors, parameters or state used in the example.
2. **Apply the operation.** Leaky ReLU returns x for positive inputs and αx for negative inputs, retaining a small negative-side gradient.
3. **Observe the result.** With α=0.01, LeakyReLU(-2)=-0.02.
4. **Check constraints.** Validate dimensions, numerical stability, generalization and whether the operation applies during training or inference.

## Visual Explanation

This diagram shows how **What is Leaky ReLU?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  Z["z = w.x + b"] --> A{"activation"}
  A --> R["ReLU: max(0, z)"]
  A --> S["Sigmoid: 0 to 1"]
  A --> T["Tanh: -1 to 1"]
  A --> SM["Softmax: probabilities sum to 1"]
```

## Real-World Example

With α=0.01, LeakyReLU(-2)=-0.02.

## Practical Implementation

```python
print([x if x>=0 else .01*x for x in [-2,3]])
```

## Expected Output

```text
[-0.02, 3]
```

This standard-library calculation was executed and its output checked.

## Common Mistakes

- Confusing a training operation with inference behavior.
- Ignoring tensor dimensions or numerical precision.
- Assuming one successful example establishes performance on unseen data.

## Troubleshooting

If results are incorrect, inspect input tensor shapes, device placement, dtype, training/evaluation mode, gradient values and loss trends as appropriate. Reproduce the issue with a small known example before changing the architecture.

## Interview Questions

### Q: What is Leaky ReLU?
> level: Basic | type: Definition | exp: Fresher

Leaky ReLU returns x for positive inputs and αx for negative inputs, retaining a small negative-side gradient.

### Q: Explain with an example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

With α=0.01, LeakyReLU(-2)=-0.02.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is leaky relu?</summary>

**Answer:** Leaky ReLU returns x for positive inputs and αx for negative inputs, retaining a small negative-side gradient.

</details>

## Practice

1. Explain the definition without reading it.
2. Reproduce the numerical example or draw the data flow.
3. Describe one limitation or failure mode.

## Summary

- Leaky ReLU returns x for positive inputs and αx for negative inputs, retaining a small negative-side gradient.
- With α=0.01, LeakyReLU(-2)=-0.02.
