---
id: c07-t023
title: "What is gradient descent in neural networks?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [deep-learning, what-is-gradient-descent-in-neural-networks]
objectives:
  - Explain the concept in a short interview definition.
  - Work through its technical example and limitations.
prerequisites: [c07-t022]
related: [c07-t024]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is gradient descent in neural networks?**

## Technical Definition

Gradient descent updates parameters in the direction opposite the loss gradient, with step size controlled by the learning rate.

## Detailed Explanation

Gradient descent updates parameters in the direction opposite the loss gradient, with step size controlled by the learning rate.

**Worked example:** For L(w)=w², w=4, η=0.1, the next w is 3.2.

## Simple Explanation

Start with this concrete situation: For L(w)=w², w=4, η=0.1, the next w is 3.2. The definition describes the operation, and the example shows the input, calculation or model behavior it produces.

## Why It Matters

Gradient descent updates parameters in the direction opposite the loss gradient, with step size controlled by the learning rate. This distinction affects architecture choice, training stability or the interpretation of model predictions.

## How It Works Internally

1. **Identify the inputs.** Determine the features, tensors, parameters or state used in the example.
2. **Apply the operation.** Gradient descent updates parameters in the direction opposite the loss gradient, with step size controlled by the learning rate.
3. **Observe the result.** For L(w)=w², w=4, η=0.1, the next w is 3.2.
4. **Check constraints.** Validate dimensions, numerical stability, generalization and whether the operation applies during training or inference.

## Visual Explanation

This diagram shows how **What is gradient descent in neural networks?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  I["start weights"] --> C["compute loss"] --> G["compute gradient"] --> U["w = w - learning_rate x gradient"]
  U --> Q{"loss converged?"}
  Q -->|"no"| C
  Q -->|"yes"| E["trained model"]
  NOTE["too high lr: overshoots / diverges<br/>too low lr: very slow"] -.-> U
```

## Real-World Example

For L(w)=w², w=4, η=0.1, the next w is 3.2.

## Practical Implementation

```python
w=4;eta=.1;print(w-eta*(2*w))
```

## Expected Output

```text
3.2
```

This standard-library calculation was executed and its output checked.

## Common Mistakes

- Confusing a training operation with inference behavior.
- Ignoring tensor dimensions or numerical precision.
- Assuming one successful example establishes performance on unseen data.

## Troubleshooting

If results are incorrect, inspect input tensor shapes, device placement, dtype, training/evaluation mode, gradient values and loss trends as appropriate. Reproduce the issue with a small known example before changing the architecture.

## Interview Questions

### Q: What is gradient descent in neural networks?
> level: Basic | type: Definition | exp: Fresher

Gradient descent updates parameters in the direction opposite the loss gradient, with step size controlled by the learning rate.

### Q: Explain with an example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

For L(w)=w², w=4, η=0.1, the next w is 3.2.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is gradient descent in neural networks?</summary>

**Answer:** Gradient descent updates parameters in the direction opposite the loss gradient, with step size controlled by the learning rate.

</details>

## Practice

1. Explain the definition without reading it.
2. Reproduce the numerical example or draw the data flow.
3. Describe one limitation or failure mode.

## Summary

- Gradient descent updates parameters in the direction opposite the loss gradient, with step size controlled by the learning rate.
- For L(w)=w², w=4, η=0.1, the next w is 3.2.
