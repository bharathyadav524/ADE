---
id: c07-t005
title: "What are weights?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [deep-learning, what-are-weights]
objectives:
  - Explain the concept in a short interview definition.
  - Work through its technical example and limitations.
prerequisites: [c07-t004]
related: [c07-t006]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What are weights?**

## Technical Definition

Weights are trainable numerical coefficients multiplying input signals in a neural network. Training adjusts them to reduce an objective function.

## Detailed Explanation

Weights are trainable numerical coefficients multiplying input signals in a neural network. Training adjusts them to reduce an objective function.

**Worked example:** For inputs [2,3] and weights [4,1], the weighted sum is 11.

## Simple Explanation

Start with this concrete situation: For inputs [2,3] and weights [4,1], the weighted sum is 11. The definition describes the operation, and the example shows the input, calculation or model behavior it produces.

## Why It Matters

Weights are trainable numerical coefficients multiplying input signals in a neural network. Training adjusts them to reduce an objective function. This distinction affects architecture choice, training stability or the interpretation of model predictions.

## How It Works Internally

1. **Identify the inputs.** Determine the features, tensors, parameters or state used in the example.
2. **Apply the operation.** Weights are trainable numerical coefficients multiplying input signals in a neural network. Training adjusts them to reduce an objective function.
3. **Observe the result.** For inputs [2,3] and weights [4,1], the weighted sum is 11.
4. **Check constraints.** Validate dimensions, numerical stability, generalization and whether the operation applies during training or inference.

## Visual Explanation

Concept map for **What are weights?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Deep Learning<br/>module: Neural Network Foundations"] --> T(["What are weights?"])
  T --> D["What it is<br/>Weights are trainable numerical<br/>coefficients multiplying input<br/>signals in a neural network."]
  T --> W["Why it matters<br/>Weights are trainable numerical<br/>coefficients multiplying input<br/>signals in a neural network."]
  D --> E["Real example<br/>For inputs 2,3 and weights 4,1,<br/>the weighted sum is 11."]
  D --> M["Watch out<br/>Confusing a training operation<br/>with inference behavior."]
```

## Real-World Example

For inputs [2,3] and weights [4,1], the weighted sum is 11.

## Common Mistakes

- Confusing a training operation with inference behavior.
- Ignoring tensor dimensions or numerical precision.
- Assuming one successful example establishes performance on unseen data.

## Troubleshooting

If results are incorrect, inspect input tensor shapes, device placement, dtype, training/evaluation mode, gradient values and loss trends as appropriate. Reproduce the issue with a small known example before changing the architecture.

## Interview Questions

### Q: What are weights?
> level: Basic | type: Definition | exp: Fresher

Weights are trainable numerical coefficients multiplying input signals in a neural network. Training adjusts them to reduce an objective function.

### Q: Explain with an example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

For inputs [2,3] and weights [4,1], the weighted sum is 11.

## Check Your Understanding

<details>
<summary>What is the key idea behind what are weights?</summary>

**Answer:** Weights are trainable numerical coefficients multiplying input signals in a neural network. Training adjusts them to reduce an objective function.

</details>

## Practice

1. Explain the definition without reading it.
2. Reproduce the numerical example or draw the data flow.
3. Describe one limitation or failure mode.

## Summary

- Weights are trainable numerical coefficients multiplying input signals in a neural network. Training adjusts them to reduce an objective function.
- For inputs [2,3] and weights [4,1], the weighted sum is 11.
