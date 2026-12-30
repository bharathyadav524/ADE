---
id: c07-t031
title: "What is Adam?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [deep-learning, what-is-adam]
objectives:
  - Explain the concept in a short interview definition.
  - Work through its technical example and limitations.
prerequisites: [c07-t030]
related: [c07-t032]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is Adam?**

## Technical Definition

Adam combines exponential moving averages of first and second gradient moments with bias correction for adaptive parameter updates.

## Detailed Explanation

Adam combines exponential moving averages of first and second gradient moments with bias correction for adaptive parameter updates.

**Worked example:** Adam tracks both average gradient direction and gradient magnitude.

## Simple Explanation

Start with this concrete situation: Adam tracks both average gradient direction and gradient magnitude. The definition describes the operation, and the example shows the input, calculation or model behavior it produces.

## Why It Matters

Adam combines exponential moving averages of first and second gradient moments with bias correction for adaptive parameter updates. This distinction affects architecture choice, training stability or the interpretation of model predictions.

## How It Works Internally

1. **Identify the inputs.** Determine the features, tensors, parameters or state used in the example.
2. **Apply the operation.** Adam combines exponential moving averages of first and second gradient moments with bias correction for adaptive parameter updates.
3. **Observe the result.** Adam tracks both average gradient direction and gradient magnitude.
4. **Check constraints.** Validate dimensions, numerical stability, generalization and whether the operation applies during training or inference.

## Visual Explanation

This diagram shows how **What is Adam?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  G["gradient g"] --> M["momentum m = b1 m + (1 - b1) g"]
  G --> V["variance v = b2 v + (1 - b2) g^2"]
  M --> U["w = w - lr x m_hat / (sqrt(v_hat) + eps)"]
  V --> U
```

## Real-World Example

Adam tracks both average gradient direction and gradient magnitude.

## Common Mistakes

- Confusing a training operation with inference behavior.
- Ignoring tensor dimensions or numerical precision.
- Assuming one successful example establishes performance on unseen data.

## Troubleshooting

If results are incorrect, inspect input tensor shapes, device placement, dtype, training/evaluation mode, gradient values and loss trends as appropriate. Reproduce the issue with a small known example before changing the architecture.

## Interview Questions

### Q: What is Adam?
> level: Basic | type: Definition | exp: Fresher

Adam combines exponential moving averages of first and second gradient moments with bias correction for adaptive parameter updates.

### Q: Explain with an example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

Adam tracks both average gradient direction and gradient magnitude.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is adam?</summary>

**Answer:** Adam combines exponential moving averages of first and second gradient moments with bias correction for adaptive parameter updates.

</details>

## Practice

1. Explain the definition without reading it.
2. Reproduce the numerical example or draw the data flow.
3. Describe one limitation or failure mode.

## Summary

- Adam combines exponential moving averages of first and second gradient moments with bias correction for adaptive parameter updates.
- Adam tracks both average gradient direction and gradient magnitude.
