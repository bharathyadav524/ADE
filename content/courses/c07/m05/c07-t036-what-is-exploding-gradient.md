---
id: c07-t036
title: "What is exploding gradient?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [deep-learning, what-is-exploding-gradient]
objectives:
  - Explain the concept in a short interview definition.
  - Work through its technical example and limitations.
prerequisites: [c07-t035]
related: [c07-t037]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is exploding gradient?**

## Technical Definition

Exploding gradients occur when backpropagated derivatives grow excessively large, causing unstable updates or numerical overflow.

## Detailed Explanation

Exploding gradients occur when backpropagated derivatives grow excessively large, causing unstable updates or numerical overflow.

**Worked example:** A long recurrent network may produce gradients with very large norms.

## Simple Explanation

Start with this concrete situation: A long recurrent network may produce gradients with very large norms. The definition describes the operation, and the example shows the input, calculation or model behavior it produces.

## Why It Matters

Exploding gradients occur when backpropagated derivatives grow excessively large, causing unstable updates or numerical overflow. This distinction affects architecture choice, training stability or the interpretation of model predictions.

## How It Works Internally

1. **Identify the inputs.** Determine the features, tensors, parameters or state used in the example.
2. **Apply the operation.** Exploding gradients occur when backpropagated derivatives grow excessively large, causing unstable updates or numerical overflow.
3. **Observe the result.** A long recurrent network may produce gradients with very large norms.
4. **Check constraints.** Validate dimensions, numerical stability, generalization and whether the operation applies during training or inference.

## Visual Explanation

This diagram shows how **What is exploding gradient?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  G["gradients through many layers"] --> V["vanishing: x 0.5 per layer -> near 0"]
  G --> E["exploding: x 2 per layer -> huge"]
  V --> F1["fix: ReLU, residual connections, normalization"]
  E --> F2["fix: gradient clipping, careful init"]
```

## Real-World Example

A long recurrent network may produce gradients with very large norms.

## Common Mistakes

- Confusing a training operation with inference behavior.
- Ignoring tensor dimensions or numerical precision.
- Assuming one successful example establishes performance on unseen data.

## Troubleshooting

If results are incorrect, inspect input tensor shapes, device placement, dtype, training/evaluation mode, gradient values and loss trends as appropriate. Reproduce the issue with a small known example before changing the architecture.

## Interview Questions

### Q: What is exploding gradient?
> level: Basic | type: Definition | exp: Fresher

Exploding gradients occur when backpropagated derivatives grow excessively large, causing unstable updates or numerical overflow.

### Q: Explain with an example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

A long recurrent network may produce gradients with very large norms.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is exploding gradient?</summary>

**Answer:** Exploding gradients occur when backpropagated derivatives grow excessively large, causing unstable updates or numerical overflow.

</details>

## Practice

1. Explain the definition without reading it.
2. Reproduce the numerical example or draw the data flow.
3. Describe one limitation or failure mode.

## Summary

- Exploding gradients occur when backpropagated derivatives grow excessively large, causing unstable updates or numerical overflow.
- A long recurrent network may produce gradients with very large norms.
