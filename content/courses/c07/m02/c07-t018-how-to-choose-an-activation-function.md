---
id: c07-t018
title: "How to choose an activation function?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [deep-learning, how-to-choose-an-activation-function]
objectives:
  - Explain the concept in a short interview definition.
  - Work through its technical example and limitations.
prerequisites: [c07-t017]
related: [c07-t019]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**How to choose an activation function?**

## Technical Definition

Activation choice depends on layer purpose and gradient behavior: ReLU or GELU for many hidden layers, sigmoid for binary probability output, and softmax for mutually exclusive multiclass output.

## Detailed Explanation

Activation choice depends on layer purpose and gradient behavior: ReLU or GELU for many hidden layers, sigmoid for binary probability output, and softmax for mutually exclusive multiclass output.

**Worked example:** A three-class classifier produces three logits and uses softmax to obtain class probabilities.

## Simple Explanation

Start with this concrete situation: A three-class classifier produces three logits and uses softmax to obtain class probabilities. The definition describes the operation, and the example shows the input, calculation or model behavior it produces.

## Why It Matters

Activation choice depends on layer purpose and gradient behavior: ReLU or GELU for many hidden layers, sigmoid for binary probability output, and softmax for mutually exclusive multiclass output. This distinction affects architecture choice, training stability or the interpretation of model predictions.

## How It Works Internally

1. **Identify the inputs.** Determine the features, tensors, parameters or state used in the example.
2. **Apply the operation.** Activation choice depends on layer purpose and gradient behavior: ReLU or GELU for many hidden layers, sigmoid for binary probability output, and softmax for mutually exclusive multiclass output.
3. **Observe the result.** A three-class classifier produces three logits and uses softmax to obtain class probabilities.
4. **Check constraints.** Validate dimensions, numerical stability, generalization and whether the operation applies during training or inference.

## Visual Explanation

This diagram shows how **How to choose an activation function?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  Z["z = w.x + b"] --> A{"activation"}
  A --> R["ReLU: max(0, z)"]
  A --> S["Sigmoid: 0 to 1"]
  A --> T["Tanh: -1 to 1"]
  A --> SM["Softmax: probabilities sum to 1"]
```

## Real-World Example

A three-class classifier produces three logits and uses softmax to obtain class probabilities.

## Common Mistakes

- Confusing a training operation with inference behavior.
- Ignoring tensor dimensions or numerical precision.
- Assuming one successful example establishes performance on unseen data.

## Troubleshooting

If results are incorrect, inspect input tensor shapes, device placement, dtype, training/evaluation mode, gradient values and loss trends as appropriate. Reproduce the issue with a small known example before changing the architecture.

## Interview Questions

### Q: How to choose an activation function?
> level: Basic | type: Definition | exp: Fresher

Activation choice depends on layer purpose and gradient behavior: ReLU or GELU for many hidden layers, sigmoid for binary probability output, and softmax for mutually exclusive multiclass output.

### Q: Explain with an example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

A three-class classifier produces three logits and uses softmax to obtain class probabilities.

## Check Your Understanding

<details>
<summary>What is the key idea behind how to choose an activation function?</summary>

**Answer:** Activation choice depends on layer purpose and gradient behavior: ReLU or GELU for many hidden layers, sigmoid for binary probability output, and softmax for mutually exclusive multiclass output.

</details>

## Practice

1. Explain the definition without reading it.
2. Reproduce the numerical example or draw the data flow.
3. Describe one limitation or failure mode.

## Summary

- Activation choice depends on layer purpose and gradient behavior: ReLU or GELU for many hidden layers, sigmoid for binary probability output, and softmax for mutually exclusive multiclass output.
- A three-class classifier produces three logits and uses softmax to obtain class probabilities.
