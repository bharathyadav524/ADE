---
id: c07-t073
title: "What is TensorFlow/Keras?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [deep-learning, what-is-tensorflow-keras]
objectives:
  - Explain the concept in a short interview definition.
  - Work through its technical example and limitations.
prerequisites: [c07-t072]
related: [c07-t074]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is TensorFlow/Keras?**

## Technical Definition

TensorFlow is a machine-learning framework for tensor computation and automatic differentiation; Keras provides a high-level API for building and training models.

## Detailed Explanation

TensorFlow is a machine-learning framework for tensor computation and automatic differentiation; Keras provides a high-level API for building and training models.

**Worked example:** A Keras Sequential model can stack Dense layers and train with fit().

## Simple Explanation

Start with this concrete situation: A Keras Sequential model can stack Dense layers and train with fit(). The definition describes the operation, and the example shows the input, calculation or model behavior it produces.

## Why It Matters

TensorFlow is a machine-learning framework for tensor computation and automatic differentiation; Keras provides a high-level API for building and training models. This distinction affects architecture choice, training stability or the interpretation of model predictions.

## How It Works Internally

1. **Identify the inputs.** Determine the features, tensors, parameters or state used in the example.
2. **Apply the operation.** TensorFlow is a machine-learning framework for tensor computation and automatic differentiation; Keras provides a high-level API for building and training models.
3. **Observe the result.** A Keras Sequential model can stack Dense layers and train with fit().
4. **Check constraints.** Validate dimensions, numerical stability, generalization and whether the operation applies during training or inference.

## Visual Explanation

This diagram shows how **What is TensorFlow/Keras?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  T["tensors on CPU/GPU"] --> MDL["model: nn.Module / keras.Model"]
  MDL --> LOSS["loss fn"]
  LOSS --> AG["autograd computes gradients"]
  AG --> OPT["optimizer.step()"]
  OPT --> MDL
```

## Real-World Example

A Keras Sequential model can stack Dense layers and train with fit().

## Common Mistakes

- Confusing a training operation with inference behavior.
- Ignoring tensor dimensions or numerical precision.
- Assuming one successful example establishes performance on unseen data.

## Troubleshooting

If results are incorrect, inspect input tensor shapes, device placement, dtype, training/evaluation mode, gradient values and loss trends as appropriate. Reproduce the issue with a small known example before changing the architecture.

## Interview Questions

### Q: What is TensorFlow/Keras?
> level: Basic | type: Definition | exp: Fresher

TensorFlow is a machine-learning framework for tensor computation and automatic differentiation; Keras provides a high-level API for building and training models.

### Q: Explain with an example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

A Keras Sequential model can stack Dense layers and train with fit().

## Check Your Understanding

<details>
<summary>What is the key idea behind what is tensorflow/keras?</summary>

**Answer:** TensorFlow is a machine-learning framework for tensor computation and automatic differentiation; Keras provides a high-level API for building and training models.

</details>

## Practice

1. Explain the definition without reading it.
2. Reproduce the numerical example or draw the data flow.
3. Describe one limitation or failure mode.

## Summary

- TensorFlow is a machine-learning framework for tensor computation and automatic differentiation; Keras provides a high-level API for building and training models.
- A Keras Sequential model can stack Dense layers and train with fit().
