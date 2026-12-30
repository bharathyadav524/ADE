---
id: c07-t035
title: "What is vanishing gradient?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [deep-learning, what-is-vanishing-gradient]
objectives:
  - Explain the concept in a short interview definition.
  - Work through its technical example and limitations.
prerequisites: [c07-t034]
related: [c07-t036]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is vanishing gradient?**

## Technical Definition

Vanishing gradients occur when backpropagated derivatives become very small, making early layers learn slowly.

## Detailed Explanation

Vanishing gradients occur when backpropagated derivatives become very small, making early layers learn slowly.

**Worked example:** Repeated multiplication by derivatives below one can shrink gradients toward zero.

## Simple Explanation

Start with this concrete situation: Repeated multiplication by derivatives below one can shrink gradients toward zero. The definition describes the operation, and the example shows the input, calculation or model behavior it produces.

## Why It Matters

Vanishing gradients occur when backpropagated derivatives become very small, making early layers learn slowly. This distinction affects architecture choice, training stability or the interpretation of model predictions.

## How It Works Internally

1. **Identify the inputs.** Determine the features, tensors, parameters or state used in the example.
2. **Apply the operation.** Vanishing gradients occur when backpropagated derivatives become very small, making early layers learn slowly.
3. **Observe the result.** Repeated multiplication by derivatives below one can shrink gradients toward zero.
4. **Check constraints.** Validate dimensions, numerical stability, generalization and whether the operation applies during training or inference.

## Visual Explanation

This diagram shows how **What is vanishing gradient?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  G["gradients through many layers"] --> V["vanishing: x 0.5 per layer -> near 0"]
  G --> E["exploding: x 2 per layer -> huge"]
  V --> F1["fix: ReLU, residual connections, normalization"]
  E --> F2["fix: gradient clipping, careful init"]
```

## Real-World Example

Repeated multiplication by derivatives below one can shrink gradients toward zero.

## Common Mistakes

- Confusing a training operation with inference behavior.
- Ignoring tensor dimensions or numerical precision.
- Assuming one successful example establishes performance on unseen data.

## Troubleshooting

If results are incorrect, inspect input tensor shapes, device placement, dtype, training/evaluation mode, gradient values and loss trends as appropriate. Reproduce the issue with a small known example before changing the architecture.

## Interview Questions

### Q: What is vanishing gradient?
> level: Basic | type: Definition | exp: Fresher

Vanishing gradients occur when backpropagated derivatives become very small, making early layers learn slowly.

### Q: Explain with an example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

Repeated multiplication by derivatives below one can shrink gradients toward zero.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is vanishing gradient?</summary>

**Answer:** Vanishing gradients occur when backpropagated derivatives become very small, making early layers learn slowly.

</details>

## Practice

1. Explain the definition without reading it.
2. Reproduce the numerical example or draw the data flow.
3. Describe one limitation or failure mode.

## Summary

- Vanishing gradients occur when backpropagated derivatives become very small, making early layers learn slowly.
- Repeated multiplication by derivatives below one can shrink gradients toward zero.
