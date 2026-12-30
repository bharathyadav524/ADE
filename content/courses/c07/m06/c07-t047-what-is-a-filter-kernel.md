---
id: c07-t047
title: "What is a filter/kernel?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [deep-learning, what-is-a-filter-kernel]
objectives:
  - Explain the concept in a short interview definition.
  - Work through its technical example and limitations.
prerequisites: [c07-t046]
related: [c07-t048]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is a filter/kernel?**

## Technical Definition

A convolutional filter or kernel is a small trainable weight tensor reused across spatial positions to detect patterns.

## Detailed Explanation

A convolutional filter or kernel is a small trainable weight tensor reused across spatial positions to detect patterns.

**Worked example:** A vertical-edge kernel responds strongly to changes across columns.

## Simple Explanation

Start with this concrete situation: A vertical-edge kernel responds strongly to changes across columns. The definition describes the operation, and the example shows the input, calculation or model behavior it produces.

## Why It Matters

A convolutional filter or kernel is a small trainable weight tensor reused across spatial positions to detect patterns. This distinction affects architecture choice, training stability or the interpretation of model predictions.

## How It Works Internally

1. **Identify the inputs.** Determine the features, tensors, parameters or state used in the example.
2. **Apply the operation.** A convolutional filter or kernel is a small trainable weight tensor reused across spatial positions to detect patterns.
3. **Observe the result.** A vertical-edge kernel responds strongly to changes across columns.
4. **Check constraints.** Validate dimensions, numerical stability, generalization and whether the operation applies during training or inference.

## Visual Explanation

This diagram shows how **What is a filter/kernel?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  IMG["image 28x28"] --> CONV["convolution<br/>3x3 filters -> feature maps"]
  CONV --> RELU["ReLU"] --> POOL["max pooling 2x2<br/>downsample"]
  POOL --> FLAT["flatten"] --> FC["dense layer"] --> OUT["softmax: digit 7"]
```

## Real-World Example

A vertical-edge kernel responds strongly to changes across columns.

## Common Mistakes

- Confusing a training operation with inference behavior.
- Ignoring tensor dimensions or numerical precision.
- Assuming one successful example establishes performance on unseen data.

## Troubleshooting

If results are incorrect, inspect input tensor shapes, device placement, dtype, training/evaluation mode, gradient values and loss trends as appropriate. Reproduce the issue with a small known example before changing the architecture.

## Interview Questions

### Q: What is a filter/kernel?
> level: Basic | type: Definition | exp: Fresher

A convolutional filter or kernel is a small trainable weight tensor reused across spatial positions to detect patterns.

### Q: Explain with an example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

A vertical-edge kernel responds strongly to changes across columns.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is a filter/kernel?</summary>

**Answer:** A convolutional filter or kernel is a small trainable weight tensor reused across spatial positions to detect patterns.

</details>

## Practice

1. Explain the definition without reading it.
2. Reproduce the numerical example or draw the data flow.
3. Describe one limitation or failure mode.

## Summary

- A convolutional filter or kernel is a small trainable weight tensor reused across spatial positions to detect patterns.
- A vertical-edge kernel responds strongly to changes across columns.
