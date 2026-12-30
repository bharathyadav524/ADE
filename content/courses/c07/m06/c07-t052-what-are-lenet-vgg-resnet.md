---
id: c07-t052
title: "What are LeNet, VGG, ResNet?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [deep-learning, what-are-lenet-vgg-resnet]
objectives:
  - Explain the concept in a short interview definition.
  - Work through its technical example and limitations.
prerequisites: [c07-t051]
related: [c07-t053]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What are LeNet, VGG, ResNet?**

## Technical Definition

LeNet is an early small CNN, VGG uses stacks of small convolutions, and ResNet introduces residual connections to train deeper networks.

## Detailed Explanation

LeNet is an early small CNN, VGG uses stacks of small convolutions, and ResNet introduces residual connections to train deeper networks.

**Worked example:** ResNet shortcuts help gradients pass through many blocks.

## Simple Explanation

Start with this concrete situation: ResNet shortcuts help gradients pass through many blocks. The definition describes the operation, and the example shows the input, calculation or model behavior it produces.

## Why It Matters

LeNet is an early small CNN, VGG uses stacks of small convolutions, and ResNet introduces residual connections to train deeper networks. This distinction affects architecture choice, training stability or the interpretation of model predictions.

## How It Works Internally

1. **Identify the inputs.** Determine the features, tensors, parameters or state used in the example.
2. **Apply the operation.** LeNet is an early small CNN, VGG uses stacks of small convolutions, and ResNet introduces residual connections to train deeper networks.
3. **Observe the result.** ResNet shortcuts help gradients pass through many blocks.
4. **Check constraints.** Validate dimensions, numerical stability, generalization and whether the operation applies during training or inference.

## Visual Explanation

Concept map for **What are LeNet, VGG, ResNet?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Deep Learning<br/>module: Convolutional Neural Networks"] --> T(["What are LeNet, VGG, ResNet?"])
  T --> D["What it is<br/>LeNet is an early small CNN, VGG<br/>uses stacks of small convolutions,<br/>and ResNet introduces residual<br/>connections to train ..."]
  T --> W["Why it matters<br/>LeNet is an early small CNN, VGG<br/>uses stacks of small convolutions,<br/>and ResNet introduces residual ..."]
  D --> E["Real example<br/>ResNet shortcuts help gradients<br/>pass through many blocks."]
  D --> M["Watch out<br/>Confusing a training operation<br/>with inference behavior."]
```

## Real-World Example

ResNet shortcuts help gradients pass through many blocks.

## Common Mistakes

- Confusing a training operation with inference behavior.
- Ignoring tensor dimensions or numerical precision.
- Assuming one successful example establishes performance on unseen data.

## Troubleshooting

If results are incorrect, inspect input tensor shapes, device placement, dtype, training/evaluation mode, gradient values and loss trends as appropriate. Reproduce the issue with a small known example before changing the architecture.

## Interview Questions

### Q: What are LeNet, VGG, ResNet?
> level: Basic | type: Definition | exp: Fresher

LeNet is an early small CNN, VGG uses stacks of small convolutions, and ResNet introduces residual connections to train deeper networks.

### Q: Explain with an example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

ResNet shortcuts help gradients pass through many blocks.

## Check Your Understanding

<details>
<summary>What is the key idea behind what are lenet, vgg, resnet?</summary>

**Answer:** LeNet is an early small CNN, VGG uses stacks of small convolutions, and ResNet introduces residual connections to train deeper networks.

</details>

## Practice

1. Explain the definition without reading it.
2. Reproduce the numerical example or draw the data flow.
3. Describe one limitation or failure mode.

## Summary

- LeNet is an early small CNN, VGG uses stacks of small convolutions, and ResNet introduces residual connections to train deeper networks.
- ResNet shortcuts help gradients pass through many blocks.
