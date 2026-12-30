---
id: c07-t020
title: "What is a loss function?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [deep-learning, what-is-a-loss-function]
objectives:
  - Explain the concept in a short interview definition.
  - Work through its technical example and limitations.
prerequisites: [c07-t019]
related: [c07-t021]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is a loss function?**

## Technical Definition

A loss function quantifies disagreement between predictions and targets and provides an objective for model optimization.

## Detailed Explanation

A loss function quantifies disagreement between predictions and targets and provides an objective for model optimization.

**Worked example:** For target 5 and prediction 3, squared error is (3-5)^2=4.

## Simple Explanation

Start with this concrete situation: For target 5 and prediction 3, squared error is (3-5)^2=4. The definition describes the operation, and the example shows the input, calculation or model behavior it produces.

## Why It Matters

A loss function quantifies disagreement between predictions and targets and provides an objective for model optimization. This distinction affects architecture choice, training stability or the interpretation of model predictions.

## How It Works Internally

1. **Identify the inputs.** Determine the features, tensors, parameters or state used in the example.
2. **Apply the operation.** A loss function quantifies disagreement between predictions and targets and provides an objective for model optimization.
3. **Observe the result.** For target 5 and prediction 3, squared error is (3-5)^2=4.
4. **Check constraints.** Validate dimensions, numerical stability, generalization and whether the operation applies during training or inference.

## Visual Explanation

Concept map for **What is a loss function?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Deep Learning<br/>module: Training Neural Networks"] --> T(["What is a loss function?"])
  T --> D["What it is<br/>A loss function quantifies<br/>disagreement between predictions<br/>and targets and provides an<br/>objective for model ..."]
  T --> W["Why it matters<br/>A loss function quantifies<br/>disagreement between predictions<br/>and targets and provides an<br/>objective ..."]
  D --> E["Real example<br/>For target 5 and prediction 3,<br/>squared error is (3-5)^2=4."]
  D --> M["Watch out<br/>Confusing a training operation<br/>with inference behavior."]
```

## Real-World Example

For target 5 and prediction 3, squared error is (3-5)^2=4.

## Practical Implementation

```python
print((3-5)**2)
```

## Expected Output

```text
4
```

This standard-library calculation was executed and its output checked.

## Common Mistakes

- Confusing a training operation with inference behavior.
- Ignoring tensor dimensions or numerical precision.
- Assuming one successful example establishes performance on unseen data.

## Troubleshooting

If results are incorrect, inspect input tensor shapes, device placement, dtype, training/evaluation mode, gradient values and loss trends as appropriate. Reproduce the issue with a small known example before changing the architecture.

## Interview Questions

### Q: What is a loss function?
> level: Basic | type: Definition | exp: Fresher

A loss function quantifies disagreement between predictions and targets and provides an objective for model optimization.

### Q: Explain with an example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

For target 5 and prediction 3, squared error is (3-5)^2=4.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is a loss function?</summary>

**Answer:** A loss function quantifies disagreement between predictions and targets and provides an objective for model optimization.

</details>

## Practice

1. Explain the definition without reading it.
2. Reproduce the numerical example or draw the data flow.
3. Describe one limitation or failure mode.

## Summary

- A loss function quantifies disagreement between predictions and targets and provides an objective for model optimization.
- For target 5 and prediction 3, squared error is (3-5)^2=4.
