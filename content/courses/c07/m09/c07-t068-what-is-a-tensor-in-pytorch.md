---
id: c07-t068
title: "What is a tensor in PyTorch?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [deep-learning, what-is-a-tensor-in-pytorch]
objectives:
  - Explain the concept in a short interview definition.
  - Work through its technical example and limitations.
prerequisites: [c07-t067]
related: [c07-t069]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is a tensor in PyTorch?**

## Technical Definition

A PyTorch tensor is a multidimensional array with a dtype, shape and device, supporting vectorized operations and optional gradient tracking.

## Detailed Explanation

A PyTorch tensor is a multidimensional array with a dtype, shape and device, supporting vectorized operations and optional gradient tracking.

**Worked example:** torch.tensor([1.0,2.0]) is a one-dimensional tensor of length two.

## Simple Explanation

Start with this concrete situation: torch.tensor([1.0,2.0]) is a one-dimensional tensor of length two. The definition describes the operation, and the example shows the input, calculation or model behavior it produces.

## Why It Matters

A PyTorch tensor is a multidimensional array with a dtype, shape and device, supporting vectorized operations and optional gradient tracking. This distinction affects architecture choice, training stability or the interpretation of model predictions.

## How It Works Internally

1. **Identify the inputs.** Determine the features, tensors, parameters or state used in the example.
2. **Apply the operation.** A PyTorch tensor is a multidimensional array with a dtype, shape and device, supporting vectorized operations and optional gradient tracking.
3. **Observe the result.** torch.tensor([1.0,2.0]) is a one-dimensional tensor of length two.
4. **Check constraints.** Validate dimensions, numerical stability, generalization and whether the operation applies during training or inference.

## Visual Explanation

This diagram shows how **What is a tensor in PyTorch?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  T["tensors on CPU/GPU"] --> MDL["model: nn.Module / keras.Model"]
  MDL --> LOSS["loss fn"]
  LOSS --> AG["autograd computes gradients"]
  AG --> OPT["optimizer.step()"]
  OPT --> MDL
```

## Real-World Example

torch.tensor([1.0,2.0]) is a one-dimensional tensor of length two.

## PyTorch Syntax Reference

```python
import torch
from torch import nn
# Requires a compatible PyTorch installation
x = torch.tensor([[1.0, 2.0]])
print(x.shape)
```

**Runtime note:** PyTorch is required; this reference snippet was not executed in this package.

## Common Mistakes

- Confusing a training operation with inference behavior.
- Ignoring tensor dimensions or numerical precision.
- Assuming one successful example establishes performance on unseen data.

## Troubleshooting

If results are incorrect, inspect input tensor shapes, device placement, dtype, training/evaluation mode, gradient values and loss trends as appropriate. Reproduce the issue with a small known example before changing the architecture.

## Interview Questions

### Q: What is a tensor in PyTorch?
> level: Basic | type: Definition | exp: Fresher

A PyTorch tensor is a multidimensional array with a dtype, shape and device, supporting vectorized operations and optional gradient tracking.

### Q: Explain with an example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

torch.tensor([1.0,2.0]) is a one-dimensional tensor of length two.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is a tensor in pytorch?</summary>

**Answer:** A PyTorch tensor is a multidimensional array with a dtype, shape and device, supporting vectorized operations and optional gradient tracking.

</details>

## Practice

1. Explain the definition without reading it.
2. Reproduce the numerical example or draw the data flow.
3. Describe one limitation or failure mode.

## Summary

- A PyTorch tensor is a multidimensional array with a dtype, shape and device, supporting vectorized operations and optional gradient tracking.
- torch.tensor([1.0,2.0]) is a one-dimensional tensor of length two.
