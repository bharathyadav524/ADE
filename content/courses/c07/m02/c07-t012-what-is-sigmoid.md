---
id: c07-t012
title: "What is Sigmoid?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [deep-learning, what-is-sigmoid]
objectives:
  - Explain the concept in a short interview definition.
  - Work through its technical example and limitations.
prerequisites: [c07-t011]
related: [c07-t013]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is Sigmoid?**

## Technical Definition

The sigmoid function maps a real number to (0,1) using σ(x)=1/(1+e^-x); it is commonly used for binary probability outputs.

## Detailed Explanation

The sigmoid function maps a real number to (0,1) using σ(x)=1/(1+e^-x); it is commonly used for binary probability outputs.

**Worked example:** σ(0)=0.5; very positive values approach 1.

## Simple Explanation

Start with this concrete situation: σ(0)=0.5; very positive values approach 1. The definition describes the operation, and the example shows the input, calculation or model behavior it produces.

## Why It Matters

The sigmoid function maps a real number to (0,1) using σ(x)=1/(1+e^-x); it is commonly used for binary probability outputs. This distinction affects architecture choice, training stability or the interpretation of model predictions.

## How It Works Internally

1. **Identify the inputs.** Determine the features, tensors, parameters or state used in the example.
2. **Apply the operation.** The sigmoid function maps a real number to (0,1) using σ(x)=1/(1+e^-x); it is commonly used for binary probability outputs.
3. **Observe the result.** σ(0)=0.5; very positive values approach 1.
4. **Check constraints.** Validate dimensions, numerical stability, generalization and whether the operation applies during training or inference.

## Visual Explanation

Concept map for **What is Sigmoid?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Deep Learning<br/>module: Activation Functions"] --> T(["What is Sigmoid?"])
  T --> D["What it is<br/>The sigmoid function maps a real<br/>number to (0,1) using<br/>σ(x)=1/(1+e^-x), it is commonly<br/>used for binary probability ..."]
  T --> W["Why it matters<br/>The sigmoid function maps a real<br/>number to (0,1) using<br/>σ(x)=1/(1+e^-x), it is commonly<br/>used for ..."]
  D --> E["Real example<br/>σ(0)=0.5, very positive values<br/>approach 1."]
  D --> M["Watch out<br/>Confusing a training operation<br/>with inference behavior."]
```

## Real-World Example

σ(0)=0.5; very positive values approach 1.

## Practical Implementation

```python
import math
print(1/(1+math.exp(0)))
```

## Expected Output

```text
0.5
```

This standard-library calculation was executed and its output checked.

## Common Mistakes

- Confusing a training operation with inference behavior.
- Ignoring tensor dimensions or numerical precision.
- Assuming one successful example establishes performance on unseen data.

## Troubleshooting

If results are incorrect, inspect input tensor shapes, device placement, dtype, training/evaluation mode, gradient values and loss trends as appropriate. Reproduce the issue with a small known example before changing the architecture.

## Interview Questions

### Q: What is Sigmoid?
> level: Basic | type: Definition | exp: Fresher

The sigmoid function maps a real number to (0,1) using σ(x)=1/(1+e^-x); it is commonly used for binary probability outputs.

### Q: Explain with an example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

σ(0)=0.5; very positive values approach 1.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is sigmoid?</summary>

**Answer:** The sigmoid function maps a real number to (0,1) using σ(x)=1/(1+e^-x); it is commonly used for binary probability outputs.

</details>

## Practice

1. Explain the definition without reading it.
2. Reproduce the numerical example or draw the data flow.
3. Describe one limitation or failure mode.

## Summary

- The sigmoid function maps a real number to (0,1) using σ(x)=1/(1+e^-x); it is commonly used for binary probability outputs.
- σ(0)=0.5; very positive values approach 1.
