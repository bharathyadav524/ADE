---
id: c07-t061
title: "Why RNNs were replaced by Transformers?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [deep-learning, why-rnns-were-replaced-by-transformers]
objectives:
  - Explain the concept in a short interview definition.
  - Work through its technical example and limitations.
prerequisites: [c07-t060]
related: [c07-t062]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**Why RNNs were replaced by Transformers?**

## Technical Definition

Transformers largely displaced RNNs in many language tasks because attention connects distant tokens directly and permits greater parallelism during training, though recurrent models remain useful for some tasks.

## Detailed Explanation

Transformers largely displaced RNNs in many language tasks because attention connects distant tokens directly and permits greater parallelism during training, though recurrent models remain useful for some tasks.

**Worked example:** A Transformer attends across a sentence without stepping through every token sequentially in training.

## Simple Explanation

Start with this concrete situation: A Transformer attends across a sentence without stepping through every token sequentially in training. The definition describes the operation, and the example shows the input, calculation or model behavior it produces.

## Why It Matters

Transformers largely displaced RNNs in many language tasks because attention connects distant tokens directly and permits greater parallelism during training, though recurrent models remain useful for some tasks. This distinction affects architecture choice, training stability or the interpretation of model predictions.

## How It Works Internally

1. **Identify the inputs.** Determine the features, tensors, parameters or state used in the example.
2. **Apply the operation.** Transformers largely displaced RNNs in many language tasks because attention connects distant tokens directly and permits greater parallelism during training, though recurrent models remain useful for some tasks.
3. **Observe the result.** A Transformer attends across a sentence without stepping through every token sequentially in training.
4. **Check constraints.** Validate dimensions, numerical stability, generalization and whether the operation applies during training or inference.

## Visual Explanation

This diagram shows how **Why RNNs were replaced by Transformers?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  x1["x1"] --> h1["h1"]
  h1 --> h2["h2"]
  x2["x2"] --> h2
  h2 --> h3["h3"]
  x3["x3"] --> h3
  h3 --> y["output"]
  NOTE["processed one step at a time<br/>long sequences -> vanishing gradients<br/>Transformers process all tokens in parallel"] -.-> h3
```

## Real-World Example

A Transformer attends across a sentence without stepping through every token sequentially in training.

## Common Mistakes

- Confusing a training operation with inference behavior.
- Ignoring tensor dimensions or numerical precision.
- Assuming one successful example establishes performance on unseen data.

## Troubleshooting

If results are incorrect, inspect input tensor shapes, device placement, dtype, training/evaluation mode, gradient values and loss trends as appropriate. Reproduce the issue with a small known example before changing the architecture.

## Interview Questions

### Q: Why RNNs were replaced by Transformers?
> level: Basic | type: Definition | exp: Fresher

Transformers largely displaced RNNs in many language tasks because attention connects distant tokens directly and permits greater parallelism during training, though recurrent models remain useful for some tasks.

### Q: Explain with an example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

A Transformer attends across a sentence without stepping through every token sequentially in training.

## Check Your Understanding

<details>
<summary>What is the key idea behind why rnns were replaced by transformers?</summary>

**Answer:** Transformers largely displaced RNNs in many language tasks because attention connects distant tokens directly and permits greater parallelism during training, though recurrent models remain useful for some tasks.

</details>

## Practice

1. Explain the definition without reading it.
2. Reproduce the numerical example or draw the data flow.
3. Describe one limitation or failure mode.

## Summary

- Transformers largely displaced RNNs in many language tasks because attention connects distant tokens directly and permits greater parallelism during training, though recurrent models remain useful for some tasks.
- A Transformer attends across a sentence without stepping through every token sequentially in training.
