---
id: c07-t050
title: "What is a feature map?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [deep-learning, what-is-a-feature-map]
objectives:
  - Explain the concept in a short interview definition.
  - Work through its technical example and limitations.
prerequisites: [c07-t049]
related: [c07-t051]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is a feature map?**

## Technical Definition

A feature map is the spatial activation array produced by applying a filter or channel transformation to an input.

## Detailed Explanation

A feature map is the spatial activation array produced by applying a filter or channel transformation to an input.

**Worked example:** A CNN layer may produce 32 feature maps, each responding to different learned patterns.

## Simple Explanation

Start with this concrete situation: A CNN layer may produce 32 feature maps, each responding to different learned patterns. The definition describes the operation, and the example shows the input, calculation or model behavior it produces.

## Why It Matters

A feature map is the spatial activation array produced by applying a filter or channel transformation to an input. This distinction affects architecture choice, training stability or the interpretation of model predictions.

## How It Works Internally

1. **Identify the inputs.** Determine the features, tensors, parameters or state used in the example.
2. **Apply the operation.** A feature map is the spatial activation array produced by applying a filter or channel transformation to an input.
3. **Observe the result.** A CNN layer may produce 32 feature maps, each responding to different learned patterns.
4. **Check constraints.** Validate dimensions, numerical stability, generalization and whether the operation applies during training or inference.

## Visual Explanation

Concept map for **What is a feature map?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Deep Learning<br/>module: Convolutional Neural Networks"] --> T(["What is a feature map?"])
  T --> D["What it is<br/>A feature map is the spatial<br/>activation array produced by<br/>applying a filter or channel<br/>transformation to an input."]
  T --> W["Why it matters<br/>A feature map is the spatial<br/>activation array produced by<br/>applying a filter or channel ..."]
  D --> E["Real example<br/>A CNN layer may produce 32 feature<br/>maps, each responding to different<br/>learned patterns."]
  D --> M["Watch out<br/>Confusing a training operation<br/>with inference behavior."]
```

## Real-World Example

A CNN layer may produce 32 feature maps, each responding to different learned patterns.

## Common Mistakes

- Confusing a training operation with inference behavior.
- Ignoring tensor dimensions or numerical precision.
- Assuming one successful example establishes performance on unseen data.

## Troubleshooting

If results are incorrect, inspect input tensor shapes, device placement, dtype, training/evaluation mode, gradient values and loss trends as appropriate. Reproduce the issue with a small known example before changing the architecture.

## Interview Questions

### Q: What is a feature map?
> level: Basic | type: Definition | exp: Fresher

A feature map is the spatial activation array produced by applying a filter or channel transformation to an input.

### Q: Explain with an example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

A CNN layer may produce 32 feature maps, each responding to different learned patterns.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is a feature map?</summary>

**Answer:** A feature map is the spatial activation array produced by applying a filter or channel transformation to an input.

</details>

## Practice

1. Explain the definition without reading it.
2. Reproduce the numerical example or draw the data flow.
3. Describe one limitation or failure mode.

## Summary

- A feature map is the spatial activation array produced by applying a filter or channel transformation to an input.
- A CNN layer may produce 32 feature maps, each responding to different learned patterns.
