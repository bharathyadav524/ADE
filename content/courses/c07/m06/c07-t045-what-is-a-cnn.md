---
id: c07-t045
title: "What is a CNN?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [deep-learning, what-is-a-cnn]
objectives:
  - Explain the concept in a short interview definition.
  - Work through its technical example and limitations.
prerequisites: [c07-t044]
related: [c07-t046]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is a CNN?**

## Technical Definition

A convolutional neural network (CNN) uses shared local filters to learn spatial features, commonly for images and signals.

## Detailed Explanation

A convolutional neural network (CNN) uses shared local filters to learn spatial features, commonly for images and signals.

**Worked example:** A 3×3 filter scans an image to detect local edges.

## Simple Explanation

Start with this concrete situation: A 3×3 filter scans an image to detect local edges. The definition describes the operation, and the example shows the input, calculation or model behavior it produces.

## Why It Matters

A convolutional neural network (CNN) uses shared local filters to learn spatial features, commonly for images and signals. This distinction affects architecture choice, training stability or the interpretation of model predictions.

## How It Works Internally

1. **Identify the inputs.** Determine the features, tensors, parameters or state used in the example.
2. **Apply the operation.** A convolutional neural network (CNN) uses shared local filters to learn spatial features, commonly for images and signals.
3. **Observe the result.** A 3×3 filter scans an image to detect local edges.
4. **Check constraints.** Validate dimensions, numerical stability, generalization and whether the operation applies during training or inference.

## Visual Explanation

This diagram shows how **What is a CNN?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  IMG["image 28x28"] --> CONV["convolution<br/>3x3 filters -> feature maps"]
  CONV --> RELU["ReLU"] --> POOL["max pooling 2x2<br/>downsample"]
  POOL --> FLAT["flatten"] --> FC["dense layer"] --> OUT["softmax: digit 7"]
```

## Real-World Example

A 3×3 filter scans an image to detect local edges.

## Common Mistakes

- Confusing a training operation with inference behavior.
- Ignoring tensor dimensions or numerical precision.
- Assuming one successful example establishes performance on unseen data.

## Troubleshooting

If results are incorrect, inspect input tensor shapes, device placement, dtype, training/evaluation mode, gradient values and loss trends as appropriate. Reproduce the issue with a small known example before changing the architecture.

## Interview Questions

### Q: What is a CNN?
> level: Basic | type: Definition | exp: Fresher

A convolutional neural network (CNN) uses shared local filters to learn spatial features, commonly for images and signals.

### Q: Explain with an example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

A 3×3 filter scans an image to detect local edges.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is a cnn?</summary>

**Answer:** A convolutional neural network (CNN) uses shared local filters to learn spatial features, commonly for images and signals.

</details>

## Practice

1. Explain the definition without reading it.
2. Reproduce the numerical example or draw the data flow.
3. Describe one limitation or failure mode.

## Summary

- A convolutional neural network (CNN) uses shared local filters to learn spatial features, commonly for images and signals.
- A 3×3 filter scans an image to detect local edges.
