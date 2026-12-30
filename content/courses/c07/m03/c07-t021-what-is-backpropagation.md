---
id: c07-t021
title: "What is backpropagation?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [deep-learning, what-is-backpropagation]
objectives:
  - Explain the concept in a short interview definition.
  - Work through its technical example and limitations.
prerequisites: [c07-t020]
related: [c07-t022]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is backpropagation?**

## Technical Definition

Backpropagation efficiently computes gradients of a scalar loss with respect to model parameters by applying the chain rule backward through a computational graph.

## Detailed Explanation

Backpropagation efficiently computes gradients of a scalar loss with respect to model parameters by applying the chain rule backward through a computational graph.

**Worked example:** For y=wx and L=(y-t)^2, dL/dw=2(wx-t)x.

## Simple Explanation

Start with this concrete situation: For y=wx and L=(y-t)^2, dL/dw=2(wx-t)x. The definition describes the operation, and the example shows the input, calculation or model behavior it produces.

## Why It Matters

Backpropagation efficiently computes gradients of a scalar loss with respect to model parameters by applying the chain rule backward through a computational graph. This distinction affects architecture choice, training stability or the interpretation of model predictions.

## How It Works Internally

1. **Identify the inputs.** Determine the features, tensors, parameters or state used in the example.
2. **Apply the operation.** Backpropagation efficiently computes gradients of a scalar loss with respect to model parameters by applying the chain rule backward through a computational graph.
3. **Observe the result.** For y=wx and L=(y-t)^2, dL/dw=2(wx-t)x.
4. **Check constraints.** Validate dimensions, numerical stability, generalization and whether the operation applies during training or inference.

## Visual Explanation

This diagram shows how **What is backpropagation?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  B["mini-batch"] --> F["forward pass<br/>predictions"] --> L["loss"]
  L --> BK["backward pass<br/>gradients"] --> O["optimizer step<br/>update weights"]
  O --> N{"more batches?"}
  N -->|"yes"| B
  N -->|"epoch done"| E["evaluate on validation"]
```

## Real-World Example

For y=wx and L=(y-t)^2, dL/dw=2(wx-t)x.

## Common Mistakes

- Confusing a training operation with inference behavior.
- Ignoring tensor dimensions or numerical precision.
- Assuming one successful example establishes performance on unseen data.

## Troubleshooting

If results are incorrect, inspect input tensor shapes, device placement, dtype, training/evaluation mode, gradient values and loss trends as appropriate. Reproduce the issue with a small known example before changing the architecture.

## Interview Questions

### Q: What is backpropagation?
> level: Basic | type: Definition | exp: Fresher

Backpropagation efficiently computes gradients of a scalar loss with respect to model parameters by applying the chain rule backward through a computational graph.

### Q: Explain with an example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

For y=wx and L=(y-t)^2, dL/dw=2(wx-t)x.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is backpropagation?</summary>

**Answer:** Backpropagation efficiently computes gradients of a scalar loss with respect to model parameters by applying the chain rule backward through a computational graph.

</details>

## Practice

1. Explain the definition without reading it.
2. Reproduce the numerical example or draw the data flow.
3. Describe one limitation or failure mode.

## Summary

- Backpropagation efficiently computes gradients of a scalar loss with respect to model parameters by applying the chain rule backward through a computational graph.
- For y=wx and L=(y-t)^2, dL/dw=2(wx-t)x.
