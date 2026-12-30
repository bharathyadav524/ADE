---
id: c07-t004
title: "What is a perceptron?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [deep-learning, what-is-a-perceptron]
objectives:
  - Explain the concept in a short interview definition.
  - Work through its technical example and limitations.
prerequisites: [c07-t003]
related: [c07-t005]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is a perceptron?**

## Technical Definition

A perceptron is a linear binary classifier that applies a threshold to a weighted sum of input features and can update weights from classification errors.

## Detailed Explanation

A perceptron is a linear binary classifier that applies a threshold to a weighted sum of input features and can update weights from classification errors.

**Worked example:** For x=[1,2], w=[2,-1], b=0, the score is 0; the chosen threshold determines the class.

## Simple Explanation

Start with this concrete situation: For x=[1,2], w=[2,-1], b=0, the score is 0; the chosen threshold determines the class. The definition describes the operation, and the example shows the input, calculation or model behavior it produces.

## Why It Matters

A perceptron is a linear binary classifier that applies a threshold to a weighted sum of input features and can update weights from classification errors. This distinction affects architecture choice, training stability or the interpretation of model predictions.

## How It Works Internally

1. **Identify the inputs.** Determine the features, tensors, parameters or state used in the example.
2. **Apply the operation.** A perceptron is a linear binary classifier that applies a threshold to a weighted sum of input features and can update weights from classification errors.
3. **Observe the result.** For x=[1,2], w=[2,-1], b=0, the score is 0; the chosen threshold determines the class.
4. **Check constraints.** Validate dimensions, numerical stability, generalization and whether the operation applies during training or inference.

## Visual Explanation

This diagram shows how **What is a perceptron?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  subgraph IN["Input layer"]
    x1(("x1"))
    x2(("x2"))
    x3(("x3"))
  end
  subgraph H["Hidden layer"]
    h1(("h1"))
    h2(("h2"))
  end
  subgraph OUT["Output layer"]
    y(("y"))
  end
  x1 --> h1
  x1 --> h2
  x2 --> h1
  x2 --> h2
  x3 --> h1
  x3 --> h2
  h1 --> y
  h2 --> y
```

## Real-World Example

For x=[1,2], w=[2,-1], b=0, the score is 0; the chosen threshold determines the class.

## Practical Implementation

```python
x=[2,3]; w=[4,1]; b=-2
print(sum(a*c for a,c in zip(x,w))+b)
```

## Expected Output

```text
9
```

This standard-library calculation was executed and its output checked.

## Common Mistakes

- Confusing a training operation with inference behavior.
- Ignoring tensor dimensions or numerical precision.
- Assuming one successful example establishes performance on unseen data.

## Troubleshooting

If results are incorrect, inspect input tensor shapes, device placement, dtype, training/evaluation mode, gradient values and loss trends as appropriate. Reproduce the issue with a small known example before changing the architecture.

## Interview Questions

### Q: What is a perceptron?
> level: Basic | type: Definition | exp: Fresher

A perceptron is a linear binary classifier that applies a threshold to a weighted sum of input features and can update weights from classification errors.

### Q: Explain with an example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

For x=[1,2], w=[2,-1], b=0, the score is 0; the chosen threshold determines the class.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is a perceptron?</summary>

**Answer:** A perceptron is a linear binary classifier that applies a threshold to a weighted sum of input features and can update weights from classification errors.

</details>

## Practice

1. Explain the definition without reading it.
2. Reproduce the numerical example or draw the data flow.
3. Describe one limitation or failure mode.

## Summary

- A perceptron is a linear binary classifier that applies a threshold to a weighted sum of input features and can update weights from classification errors.
- For x=[1,2], w=[2,-1], b=0, the score is 0; the chosen threshold determines the class.
