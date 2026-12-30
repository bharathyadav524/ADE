---
id: c07-t025
title: "What is an epoch?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [deep-learning, what-is-an-epoch]
objectives:
  - Explain the concept in a short interview definition.
  - Work through its technical example and limitations.
prerequisites: [c07-t024]
related: [c07-t026]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is an epoch?**

## Technical Definition

An epoch is one full pass through the training dataset, often divided into mini-batches.

## Detailed Explanation

An epoch is one full pass through the training dataset, often divided into mini-batches.

**Worked example:** With 100 examples, one epoch processes all 100 once.

## Simple Explanation

Start with this concrete situation: With 100 examples, one epoch processes all 100 once. The definition describes the operation, and the example shows the input, calculation or model behavior it produces.

## Why It Matters

An epoch is one full pass through the training dataset, often divided into mini-batches. This distinction affects architecture choice, training stability or the interpretation of model predictions.

## How It Works Internally

1. **Identify the inputs.** Determine the features, tensors, parameters or state used in the example.
2. **Apply the operation.** An epoch is one full pass through the training dataset, often divided into mini-batches.
3. **Observe the result.** With 100 examples, one epoch processes all 100 once.
4. **Check constraints.** Validate dimensions, numerical stability, generalization and whether the operation applies during training or inference.

## Visual Explanation

This diagram shows how **What is an epoch?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  B["mini-batch"] --> F["forward pass<br/>predictions"] --> L["loss"]
  L --> BK["backward pass<br/>gradients"] --> O["optimizer step<br/>update weights"]
  O --> N{"more batches?"}
  N -->|"yes"| B
  N -->|"epoch done"| E["evaluate on validation"]
```

## Real-World Example

With 100 examples, one epoch processes all 100 once.

## Common Mistakes

- Confusing a training operation with inference behavior.
- Ignoring tensor dimensions or numerical precision.
- Assuming one successful example establishes performance on unseen data.

## Troubleshooting

If results are incorrect, inspect input tensor shapes, device placement, dtype, training/evaluation mode, gradient values and loss trends as appropriate. Reproduce the issue with a small known example before changing the architecture.

## Interview Questions

### Q: What is an epoch?
> level: Basic | type: Definition | exp: Fresher

An epoch is one full pass through the training dataset, often divided into mini-batches.

### Q: Explain with an example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

With 100 examples, one epoch processes all 100 once.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is an epoch?</summary>

**Answer:** An epoch is one full pass through the training dataset, often divided into mini-batches.

</details>

## Practice

1. Explain the definition without reading it.
2. Reproduce the numerical example or draw the data flow.
3. Describe one limitation or failure mode.

## Summary

- An epoch is one full pass through the training dataset, often divided into mini-batches.
- With 100 examples, one epoch processes all 100 once.
