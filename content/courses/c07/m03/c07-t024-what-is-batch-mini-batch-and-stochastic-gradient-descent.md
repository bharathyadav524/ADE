---
id: c07-t024
title: "What is batch, mini-batch and stochastic gradient descent?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [deep-learning, what-is-batch-mini-batch-and-stochastic-gradient-descent]
objectives:
  - Explain the concept in a short interview definition.
  - Work through its technical example and limitations.
prerequisites: [c07-t023]
related: [c07-t025]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is batch, mini-batch and stochastic gradient descent?**

## Technical Definition

Batch gradient descent uses all training examples per update, stochastic gradient descent uses one example, and mini-batch SGD uses a subset.

## Detailed Explanation

Batch gradient descent uses all training examples per update, stochastic gradient descent uses one example, and mini-batch SGD uses a subset.

**Worked example:** With 100 records and batch size 20, one epoch usually has 5 updates.

## Simple Explanation

Start with this concrete situation: With 100 records and batch size 20, one epoch usually has 5 updates. The definition describes the operation, and the example shows the input, calculation or model behavior it produces.

## Why It Matters

Batch gradient descent uses all training examples per update, stochastic gradient descent uses one example, and mini-batch SGD uses a subset. This distinction affects architecture choice, training stability or the interpretation of model predictions.

## How It Works Internally

1. **Identify the inputs.** Determine the features, tensors, parameters or state used in the example.
2. **Apply the operation.** Batch gradient descent uses all training examples per update, stochastic gradient descent uses one example, and mini-batch SGD uses a subset.
3. **Observe the result.** With 100 records and batch size 20, one epoch usually has 5 updates.
4. **Check constraints.** Validate dimensions, numerical stability, generalization and whether the operation applies during training or inference.

## Visual Explanation

This diagram shows how **What is batch, mini-batch and stochastic gradient descent?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  I["start weights"] --> C["compute loss"] --> G["compute gradient"] --> U["w = w - learning_rate x gradient"]
  U --> Q{"loss converged?"}
  Q -->|"no"| C
  Q -->|"yes"| E["trained model"]
  NOTE["too high lr: overshoots / diverges<br/>too low lr: very slow"] -.-> U
```

## Real-World Example

With 100 records and batch size 20, one epoch usually has 5 updates.

## Common Mistakes

- Confusing a training operation with inference behavior.
- Ignoring tensor dimensions or numerical precision.
- Assuming one successful example establishes performance on unseen data.

## Troubleshooting

If results are incorrect, inspect input tensor shapes, device placement, dtype, training/evaluation mode, gradient values and loss trends as appropriate. Reproduce the issue with a small known example before changing the architecture.

## Interview Questions

### Q: What is batch, mini-batch and stochastic gradient descent?
> level: Basic | type: Definition | exp: Fresher

Batch gradient descent uses all training examples per update, stochastic gradient descent uses one example, and mini-batch SGD uses a subset.

### Q: Explain with an example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

With 100 records and batch size 20, one epoch usually has 5 updates.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is batch, mini-batch and stochastic gradient descent?</summary>

**Answer:** Batch gradient descent uses all training examples per update, stochastic gradient descent uses one example, and mini-batch SGD uses a subset.

</details>

## Practice

1. Explain the definition without reading it.
2. Reproduce the numerical example or draw the data flow.
3. Describe one limitation or failure mode.

## Summary

- Batch gradient descent uses all training examples per update, stochastic gradient descent uses one example, and mini-batch SGD uses a subset.
- With 100 records and batch size 20, one epoch usually has 5 updates.
