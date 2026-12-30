---
id: c07-t014
title: "What is ReLU?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [deep-learning, what-is-relu]
objectives:
  - Explain the concept in a short interview definition.
  - Work through its technical example and limitations.
prerequisites: [c07-t013]
related: [c07-t015]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is ReLU?**

## Technical Definition

ReLU, the rectified linear unit, returns max(0,x). It is computationally simple but has zero gradient for negative inputs.

## Detailed Explanation

ReLU, the rectified linear unit, returns max(0,x). It is computationally simple but has zero gradient for negative inputs.

**Worked example:** ReLU(-2)=0, ReLU(3)=3.

## Simple Explanation

Start with this concrete situation: ReLU(-2)=0, ReLU(3)=3. The definition describes the operation, and the example shows the input, calculation or model behavior it produces.

## Why It Matters

ReLU, the rectified linear unit, returns max(0,x). It is computationally simple but has zero gradient for negative inputs. This distinction affects architecture choice, training stability or the interpretation of model predictions.

## How It Works Internally

1. **Identify the inputs.** Determine the features, tensors, parameters or state used in the example.
2. **Apply the operation.** ReLU, the rectified linear unit, returns max(0,x). It is computationally simple but has zero gradient for negative inputs.
3. **Observe the result.** ReLU(-2)=0, ReLU(3)=3.
4. **Check constraints.** Validate dimensions, numerical stability, generalization and whether the operation applies during training or inference.

## Visual Explanation

This diagram shows how **What is ReLU?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  Z["z = w.x + b"] --> A{"activation"}
  A --> R["ReLU: max(0, z)"]
  A --> S["Sigmoid: 0 to 1"]
  A --> T["Tanh: -1 to 1"]
  A --> SM["Softmax: probabilities sum to 1"]
```

## Real-World Example

ReLU(-2)=0, ReLU(3)=3.

## Practical Implementation

```python
print([max(0,x) for x in [-2,0,3]])
```

## Expected Output

```text
[0, 0, 3]
```

This standard-library calculation was executed and its output checked.

## Common Mistakes

- Confusing a training operation with inference behavior.
- Ignoring tensor dimensions or numerical precision.
- Assuming one successful example establishes performance on unseen data.

## Troubleshooting

If results are incorrect, inspect input tensor shapes, device placement, dtype, training/evaluation mode, gradient values and loss trends as appropriate. Reproduce the issue with a small known example before changing the architecture.

## Interview Questions

### Q: What is ReLU?
> level: Basic | type: Definition | exp: Fresher

ReLU, the rectified linear unit, returns max(0,x). It is computationally simple but has zero gradient for negative inputs.

### Q: Explain with an example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

ReLU(-2)=0, ReLU(3)=3.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is relu?</summary>

**Answer:** ReLU, the rectified linear unit, returns max(0,x). It is computationally simple but has zero gradient for negative inputs.

</details>

## Practice

1. Explain the definition without reading it.
2. Reproduce the numerical example or draw the data flow.
3. Describe one limitation or failure mode.

## Summary

- ReLU, the rectified linear unit, returns max(0,x). It is computationally simple but has zero gradient for negative inputs.
- ReLU(-2)=0, ReLU(3)=3.
