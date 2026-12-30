---
id: c07-t059
title: "What is GRU?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [deep-learning, what-is-gru]
objectives:
  - Explain the concept in a short interview definition.
  - Work through its technical example and limitations.
prerequisites: [c07-t058]
related: [c07-t060]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is GRU?**

## Technical Definition

A gated recurrent unit (GRU) is a recurrent architecture with update and reset gates that controls hidden-state changes with fewer gates than LSTM.

## Detailed Explanation

A gated recurrent unit (GRU) is a recurrent architecture with update and reset gates that controls hidden-state changes with fewer gates than LSTM.

**Worked example:** An update gate blends previous hidden state with a new candidate state.

## Simple Explanation

Start with this concrete situation: An update gate blends previous hidden state with a new candidate state. The definition describes the operation, and the example shows the input, calculation or model behavior it produces.

## Why It Matters

A gated recurrent unit (GRU) is a recurrent architecture with update and reset gates that controls hidden-state changes with fewer gates than LSTM. This distinction affects architecture choice, training stability or the interpretation of model predictions.

## How It Works Internally

1. **Identify the inputs.** Determine the features, tensors, parameters or state used in the example.
2. **Apply the operation.** A gated recurrent unit (GRU) is a recurrent architecture with update and reset gates that controls hidden-state changes with fewer gates than LSTM.
3. **Observe the result.** An update gate blends previous hidden state with a new candidate state.
4. **Check constraints.** Validate dimensions, numerical stability, generalization and whether the operation applies during training or inference.

## Visual Explanation

This diagram shows how **What is GRU?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

An update gate blends previous hidden state with a new candidate state.

## Common Mistakes

- Confusing a training operation with inference behavior.
- Ignoring tensor dimensions or numerical precision.
- Assuming one successful example establishes performance on unseen data.

## Troubleshooting

If results are incorrect, inspect input tensor shapes, device placement, dtype, training/evaluation mode, gradient values and loss trends as appropriate. Reproduce the issue with a small known example before changing the architecture.

## Interview Questions

### Q: What is GRU?
> level: Basic | type: Definition | exp: Fresher

A gated recurrent unit (GRU) is a recurrent architecture with update and reset gates that controls hidden-state changes with fewer gates than LSTM.

### Q: Explain with an example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

An update gate blends previous hidden state with a new candidate state.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is gru?</summary>

**Answer:** A gated recurrent unit (GRU) is a recurrent architecture with update and reset gates that controls hidden-state changes with fewer gates than LSTM.

</details>

## Practice

1. Explain the definition without reading it.
2. Reproduce the numerical example or draw the data flow.
3. Describe one limitation or failure mode.

## Summary

- A gated recurrent unit (GRU) is a recurrent architecture with update and reset gates that controls hidden-state changes with fewer gates than LSTM.
- An update gate blends previous hidden state with a new candidate state.
