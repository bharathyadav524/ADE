---
id: c07-t019
title: "What is forward propagation?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [deep-learning, what-is-forward-propagation]
objectives:
  - Explain the concept in a short interview definition.
  - Work through its technical example and limitations.
prerequisites: [c07-t018]
related: [c07-t020]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is forward propagation?**

## Technical Definition

Forward propagation computes a neural network’s predictions by passing input data through successive layers using current weights, biases and activations.

## Detailed Explanation

Forward propagation computes a neural network’s predictions by passing input data through successive layers using current weights, biases and activations.

**Worked example:** A neuron with x=3, w=2, b=1 outputs ReLU(7)=7.

## Simple Explanation

Start with this concrete situation: A neuron with x=3, w=2, b=1 outputs ReLU(7)=7. The definition describes the operation, and the example shows the input, calculation or model behavior it produces.

## Why It Matters

Forward propagation computes a neural network’s predictions by passing input data through successive layers using current weights, biases and activations. This distinction affects architecture choice, training stability or the interpretation of model predictions.

## How It Works Internally

1. **Identify the inputs.** Determine the features, tensors, parameters or state used in the example.
2. **Apply the operation.** Forward propagation computes a neural network’s predictions by passing input data through successive layers using current weights, biases and activations.
3. **Observe the result.** A neuron with x=3, w=2, b=1 outputs ReLU(7)=7.
4. **Check constraints.** Validate dimensions, numerical stability, generalization and whether the operation applies during training or inference.

## Visual Explanation

This diagram shows how **What is forward propagation?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  B["mini-batch"] --> F["forward pass<br/>predictions"] --> L["loss"]
  L --> BK["backward pass<br/>gradients"] --> O["optimizer step<br/>update weights"]
  O --> N{"more batches?"}
  N -->|"yes"| B
  N -->|"epoch done"| E["evaluate on validation"]
```

## Real-World Example

A neuron with x=3, w=2, b=1 outputs ReLU(7)=7.

## Common Mistakes

- Confusing a training operation with inference behavior.
- Ignoring tensor dimensions or numerical precision.
- Assuming one successful example establishes performance on unseen data.

## Troubleshooting

If results are incorrect, inspect input tensor shapes, device placement, dtype, training/evaluation mode, gradient values and loss trends as appropriate. Reproduce the issue with a small known example before changing the architecture.

## Interview Questions

### Q: What is forward propagation?
> level: Basic | type: Definition | exp: Fresher

Forward propagation computes a neural network’s predictions by passing input data through successive layers using current weights, biases and activations.

### Q: Explain with an example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

A neuron with x=3, w=2, b=1 outputs ReLU(7)=7.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is forward propagation?</summary>

**Answer:** Forward propagation computes a neural network’s predictions by passing input data through successive layers using current weights, biases and activations.

</details>

## Practice

1. Explain the definition without reading it.
2. Reproduce the numerical example or draw the data flow.
3. Describe one limitation or failure mode.

## Summary

- Forward propagation computes a neural network’s predictions by passing input data through successive layers using current weights, biases and activations.
- A neuron with x=3, w=2, b=1 outputs ReLU(7)=7.
