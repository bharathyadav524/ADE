---
id: c07-t069
title: "What is autograd?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [deep-learning, what-is-autograd]
objectives:
  - Explain the concept in a short interview definition.
  - Work through its technical example and limitations.
prerequisites: [c07-t068]
related: [c07-t070]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is autograd?**

## Technical Definition

PyTorch autograd records differentiable tensor operations in a computation graph and applies reverse-mode automatic differentiation to compute gradients.

## Detailed Explanation

PyTorch autograd records differentiable tensor operations in a computation graph and applies reverse-mode automatic differentiation to compute gradients.

**Worked example:** For x=3 with requires_grad=True, y=x², y.backward() gives x.grad=6.

## Simple Explanation

Start with this concrete situation: For x=3 with requires_grad=True, y=x², y.backward() gives x.grad=6. The definition describes the operation, and the example shows the input, calculation or model behavior it produces.

## Why It Matters

PyTorch autograd records differentiable tensor operations in a computation graph and applies reverse-mode automatic differentiation to compute gradients. This distinction affects architecture choice, training stability or the interpretation of model predictions.

## How It Works Internally

1. **Identify the inputs.** Determine the features, tensors, parameters or state used in the example.
2. **Apply the operation.** PyTorch autograd records differentiable tensor operations in a computation graph and applies reverse-mode automatic differentiation to compute gradients.
3. **Observe the result.** For x=3 with requires_grad=True, y=x², y.backward() gives x.grad=6.
4. **Check constraints.** Validate dimensions, numerical stability, generalization and whether the operation applies during training or inference.

## Visual Explanation

Concept map for **What is autograd?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Deep Learning<br/>module: Deep Learning Frameworks"] --> T(["What is autograd?"])
  T --> D["What it is<br/>PyTorch autograd records<br/>differentiable tensor operations<br/>in a computation graph and applies<br/>reverse-mode automatic ..."]
  T --> W["Why it matters<br/>PyTorch autograd records<br/>differentiable tensor operations<br/>in a computation graph and applies<br/>..."]
  D --> E["Real example<br/>For x=3 with requires_grad=True,<br/>y=x², y.backward() gives x.grad=6."]
  D --> M["Watch out<br/>Confusing a training operation<br/>with inference behavior."]
```

## Real-World Example

For x=3 with requires_grad=True, y=x², y.backward() gives x.grad=6.

## PyTorch Syntax Reference

```python
import torch
from torch import nn
# Requires a compatible PyTorch installation
x = torch.tensor(3.0, requires_grad=True)
y = x ** 2
y.backward()
print(x.grad)
```

**Runtime note:** PyTorch is required; this reference snippet was not executed in this package.

## Common Mistakes

- Confusing a training operation with inference behavior.
- Ignoring tensor dimensions or numerical precision.
- Assuming one successful example establishes performance on unseen data.

## Troubleshooting

If results are incorrect, inspect input tensor shapes, device placement, dtype, training/evaluation mode, gradient values and loss trends as appropriate. Reproduce the issue with a small known example before changing the architecture.

## Interview Questions

### Q: What is autograd?
> level: Basic | type: Definition | exp: Fresher

PyTorch autograd records differentiable tensor operations in a computation graph and applies reverse-mode automatic differentiation to compute gradients.

### Q: Explain with an example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

For x=3 with requires_grad=True, y=x², y.backward() gives x.grad=6.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is autograd?</summary>

**Answer:** PyTorch autograd records differentiable tensor operations in a computation graph and applies reverse-mode automatic differentiation to compute gradients.

</details>

## Practice

1. Explain the definition without reading it.
2. Reproduce the numerical example or draw the data flow.
3. Describe one limitation or failure mode.

## Summary

- PyTorch autograd records differentiable tensor operations in a computation graph and applies reverse-mode automatic differentiation to compute gradients.
- For x=3 with requires_grad=True, y=x², y.backward() gives x.grad=6.
