---
id: c07-t008
title: "What are input, hidden and output layers?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [deep-learning, what-are-input-hidden-and-output-layers]
objectives:
  - Explain the concept in a short interview definition.
  - Work through its technical example and limitations.
prerequisites: [c07-t007]
related: [c07-t009]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What are input, hidden and output layers?**

## Technical Definition

Input layers accept features, hidden layers transform intermediate representations, and output layers produce predictions or logits.

## Detailed Explanation

Input layers accept features, hidden layers transform intermediate representations, and output layers produce predictions or logits.

**Worked example:** A classifier can map 10 input features through 8 hidden units to 2 class logits.

## Simple Explanation

Start with this concrete situation: A classifier can map 10 input features through 8 hidden units to 2 class logits. The definition describes the operation, and the example shows the input, calculation or model behavior it produces.

## Why It Matters

Input layers accept features, hidden layers transform intermediate representations, and output layers produce predictions or logits. This distinction affects architecture choice, training stability or the interpretation of model predictions.

## How It Works Internally

1. **Identify the inputs.** Determine the features, tensors, parameters or state used in the example.
2. **Apply the operation.** Input layers accept features, hidden layers transform intermediate representations, and output layers produce predictions or logits.
3. **Observe the result.** A classifier can map 10 input features through 8 hidden units to 2 class logits.
4. **Check constraints.** Validate dimensions, numerical stability, generalization and whether the operation applies during training or inference.

## Visual Explanation

Concept map for **What are input, hidden and output layers?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Deep Learning<br/>module: Neural Network Foundations"] --> T(["What are input, hidden and<br/>output layers?"])
  T --> D["What it is<br/>Input layers accept features,<br/>hidden layers transform<br/>intermediate representations, and<br/>output layers produce ..."]
  T --> W["Why it matters<br/>Input layers accept features,<br/>hidden layers transform<br/>intermediate representations, and<br/>output ..."]
  D --> E["Real example<br/>A classifier can map 10 input<br/>features through 8 hidden units to<br/>2 class logits."]
  D --> M["Watch out<br/>Confusing a training operation<br/>with inference behavior."]
```

## Real-World Example

A classifier can map 10 input features through 8 hidden units to 2 class logits.

## Common Mistakes

- Confusing a training operation with inference behavior.
- Ignoring tensor dimensions or numerical precision.
- Assuming one successful example establishes performance on unseen data.

## Troubleshooting

If results are incorrect, inspect input tensor shapes, device placement, dtype, training/evaluation mode, gradient values and loss trends as appropriate. Reproduce the issue with a small known example before changing the architecture.

## Interview Questions

### Q: What are input, hidden and output layers?
> level: Basic | type: Definition | exp: Fresher

Input layers accept features, hidden layers transform intermediate representations, and output layers produce predictions or logits.

### Q: Explain with an example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

A classifier can map 10 input features through 8 hidden units to 2 class logits.

## Check Your Understanding

<details>
<summary>What is the key idea behind what are input, hidden and output layers?</summary>

**Answer:** Input layers accept features, hidden layers transform intermediate representations, and output layers produce predictions or logits.

</details>

## Practice

1. Explain the definition without reading it.
2. Reproduce the numerical example or draw the data flow.
3. Describe one limitation or failure mode.

## Summary

- Input layers accept features, hidden layers transform intermediate representations, and output layers produce predictions or logits.
- A classifier can map 10 input features through 8 hidden units to 2 class logits.
