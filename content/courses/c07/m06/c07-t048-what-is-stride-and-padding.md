---
id: c07-t048
title: "What is stride and padding?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [deep-learning, what-is-stride-and-padding]
objectives:
  - Explain the concept in a short interview definition.
  - Work through its technical example and limitations.
prerequisites: [c07-t047]
related: [c07-t049]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is stride and padding?**

## Technical Definition

Stride controls how far a convolution kernel moves between positions, while padding adds border values to control output dimensions.

## Detailed Explanation

Stride controls how far a convolution kernel moves between positions, while padding adds border values to control output dimensions.

**Worked example:** A 5×5 input, 3×3 kernel, stride 1, padding 0 produces 3×3 output.

## Simple Explanation

Start with this concrete situation: A 5×5 input, 3×3 kernel, stride 1, padding 0 produces 3×3 output. The definition describes the operation, and the example shows the input, calculation or model behavior it produces.

## Why It Matters

Stride controls how far a convolution kernel moves between positions, while padding adds border values to control output dimensions. This distinction affects architecture choice, training stability or the interpretation of model predictions.

## How It Works Internally

1. **Identify the inputs.** Determine the features, tensors, parameters or state used in the example.
2. **Apply the operation.** Stride controls how far a convolution kernel moves between positions, while padding adds border values to control output dimensions.
3. **Observe the result.** A 5×5 input, 3×3 kernel, stride 1, padding 0 produces 3×3 output.
4. **Check constraints.** Validate dimensions, numerical stability, generalization and whether the operation applies during training or inference.

## Visual Explanation

Concept map for **What is stride and padding?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Deep Learning<br/>module: Convolutional Neural Networks"] --> T(["What is stride and padding?"])
  T --> D["What it is<br/>Stride controls how far a<br/>convolution kernel moves between<br/>positions, while padding adds<br/>border values to control ..."]
  T --> W["Why it matters<br/>Stride controls how far a<br/>convolution kernel moves between<br/>positions, while padding adds<br/>border ..."]
  D --> E["Real example<br/>A 5×5 input, 3×3 kernel, stride 1,<br/>padding 0 produces 3×3 output."]
  D --> M["Watch out<br/>Confusing a training operation<br/>with inference behavior."]
```

## Real-World Example

A 5×5 input, 3×3 kernel, stride 1, padding 0 produces 3×3 output.

## Common Mistakes

- Confusing a training operation with inference behavior.
- Ignoring tensor dimensions or numerical precision.
- Assuming one successful example establishes performance on unseen data.

## Troubleshooting

If results are incorrect, inspect input tensor shapes, device placement, dtype, training/evaluation mode, gradient values and loss trends as appropriate. Reproduce the issue with a small known example before changing the architecture.

## Interview Questions

### Q: What is stride and padding?
> level: Basic | type: Definition | exp: Fresher

Stride controls how far a convolution kernel moves between positions, while padding adds border values to control output dimensions.

### Q: Explain with an example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

A 5×5 input, 3×3 kernel, stride 1, padding 0 produces 3×3 output.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is stride and padding?</summary>

**Answer:** Stride controls how far a convolution kernel moves between positions, while padding adds border values to control output dimensions.

</details>

## Practice

1. Explain the definition without reading it.
2. Reproduce the numerical example or draw the data flow.
3. Describe one limitation or failure mode.

## Summary

- Stride controls how far a convolution kernel moves between positions, while padding adds border values to control output dimensions.
- A 5×5 input, 3×3 kernel, stride 1, padding 0 produces 3×3 output.
