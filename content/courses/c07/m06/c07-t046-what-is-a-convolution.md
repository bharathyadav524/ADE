---
id: c07-t046
title: "What is a convolution?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [deep-learning, what-is-a-convolution]
objectives:
  - Explain the concept in a short interview definition.
  - Work through its technical example and limitations.
prerequisites: [c07-t045]
related: [c07-t047]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is a convolution?**

## Technical Definition

A convolution layer computes local weighted sums over input neighborhoods using shared kernels, producing feature maps. Deep-learning libraries usually implement cross-correlation under the name convolution.

## Detailed Explanation

A convolution layer computes local weighted sums over input neighborhoods using shared kernels, producing feature maps. Deep-learning libraries usually implement cross-correlation under the name convolution.

**Worked example:** A 3×3 kernel applied to a 5×5 image with stride 1 and no padding produces a 3×3 output.

## Simple Explanation

Start with this concrete situation: A 3×3 kernel applied to a 5×5 image with stride 1 and no padding produces a 3×3 output. The definition describes the operation, and the example shows the input, calculation or model behavior it produces.

## Why It Matters

A convolution layer computes local weighted sums over input neighborhoods using shared kernels, producing feature maps. Deep-learning libraries usually implement cross-correlation under the name convolution. This distinction affects architecture choice, training stability or the interpretation of model predictions.

## How It Works Internally

1. **Identify the inputs.** Determine the features, tensors, parameters or state used in the example.
2. **Apply the operation.** A convolution layer computes local weighted sums over input neighborhoods using shared kernels, producing feature maps. Deep-learning libraries usually implement cross-correlation under the name convolution.
3. **Observe the result.** A 3×3 kernel applied to a 5×5 image with stride 1 and no padding produces a 3×3 output.
4. **Check constraints.** Validate dimensions, numerical stability, generalization and whether the operation applies during training or inference.

## Visual Explanation

This diagram shows how **What is a convolution?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  IMG["image 28x28"] --> CONV["convolution<br/>3x3 filters -> feature maps"]
  CONV --> RELU["ReLU"] --> POOL["max pooling 2x2<br/>downsample"]
  POOL --> FLAT["flatten"] --> FC["dense layer"] --> OUT["softmax: digit 7"]
```

## Real-World Example

A 3×3 kernel applied to a 5×5 image with stride 1 and no padding produces a 3×3 output.

## Practical Implementation

```python
print((5-3)//1+1)
```

## Expected Output

```text
3
```

This standard-library calculation was executed and its output checked.

## Common Mistakes

- Confusing a training operation with inference behavior.
- Ignoring tensor dimensions or numerical precision.
- Assuming one successful example establishes performance on unseen data.

## Troubleshooting

If results are incorrect, inspect input tensor shapes, device placement, dtype, training/evaluation mode, gradient values and loss trends as appropriate. Reproduce the issue with a small known example before changing the architecture.

## Interview Questions

### Q: What is a convolution?
> level: Basic | type: Definition | exp: Fresher

A convolution layer computes local weighted sums over input neighborhoods using shared kernels, producing feature maps. Deep-learning libraries usually implement cross-correlation under the name convolution.

### Q: Explain with an example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

A 3×3 kernel applied to a 5×5 image with stride 1 and no padding produces a 3×3 output.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is a convolution?</summary>

**Answer:** A convolution layer computes local weighted sums over input neighborhoods using shared kernels, producing feature maps. Deep-learning libraries usually implement cross-correlation under the name convolution.

</details>

## Practice

1. Explain the definition without reading it.
2. Reproduce the numerical example or draw the data flow.
3. Describe one limitation or failure mode.

## Summary

- A convolution layer computes local weighted sums over input neighborhoods using shared kernels, producing feature maps. Deep-learning libraries usually implement cross-correlation under the name convolution.
- A 3×3 kernel applied to a 5×5 image with stride 1 and no padding produces a 3×3 output.
