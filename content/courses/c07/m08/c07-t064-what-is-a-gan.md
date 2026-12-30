---
id: c07-t064
title: "What is a GAN?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [deep-learning, what-is-a-gan]
objectives:
  - Explain the concept in a short interview definition.
  - Work through its technical example and limitations.
prerequisites: [c07-t063]
related: [c07-t065]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is a GAN?**

## Technical Definition

A generative adversarial network (GAN) trains a generator and discriminator in competition: the generator produces synthetic samples and the discriminator distinguishes real from generated samples.

## Detailed Explanation

A generative adversarial network (GAN) trains a generator and discriminator in competition: the generator produces synthetic samples and the discriminator distinguishes real from generated samples.

**Worked example:** A generator creates images while the discriminator evaluates whether they resemble training images.

## Simple Explanation

Start with this concrete situation: A generator creates images while the discriminator evaluates whether they resemble training images. The definition describes the operation, and the example shows the input, calculation or model behavior it produces.

## Why It Matters

A generative adversarial network (GAN) trains a generator and discriminator in competition: the generator produces synthetic samples and the discriminator distinguishes real from generated samples. This distinction affects architecture choice, training stability or the interpretation of model predictions.

## How It Works Internally

1. **Identify the inputs.** Determine the features, tensors, parameters or state used in the example.
2. **Apply the operation.** A generative adversarial network (GAN) trains a generator and discriminator in competition: the generator produces synthetic samples and the discriminator distinguishes real from generated samples.
3. **Observe the result.** A generator creates images while the discriminator evaluates whether they resemble training images.
4. **Check constraints.** Validate dimensions, numerical stability, generalization and whether the operation applies during training or inference.

## Visual Explanation

This diagram shows how **What is a GAN?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  N["random noise"] --> G["Generator"] --> F["fake image"]
  R["real images"] --> D["Discriminator"]
  F --> D
  D -->|"real or fake? feedback"| G
```

## Real-World Example

A generator creates images while the discriminator evaluates whether they resemble training images.

## Common Mistakes

- Confusing a training operation with inference behavior.
- Ignoring tensor dimensions or numerical precision.
- Assuming one successful example establishes performance on unseen data.

## Troubleshooting

If results are incorrect, inspect input tensor shapes, device placement, dtype, training/evaluation mode, gradient values and loss trends as appropriate. Reproduce the issue with a small known example before changing the architecture.

## Interview Questions

### Q: What is a GAN?
> level: Basic | type: Definition | exp: Fresher

A generative adversarial network (GAN) trains a generator and discriminator in competition: the generator produces synthetic samples and the discriminator distinguishes real from generated samples.

### Q: Explain with an example.
> level: Intermediate | type: Conceptual | exp: 1–2 years

A generator creates images while the discriminator evaluates whether they resemble training images.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is a gan?</summary>

**Answer:** A generative adversarial network (GAN) trains a generator and discriminator in competition: the generator produces synthetic samples and the discriminator distinguishes real from generated samples.

</details>

## Practice

1. Explain the definition without reading it.
2. Reproduce the numerical example or draw the data flow.
3. Describe one limitation or failure mode.

## Summary

- A generative adversarial network (GAN) trains a generator and discriminator in competition: the generator produces synthetic samples and the discriminator distinguishes real from generated samples.
- A generator creates images while the discriminator evaluates whether they resemble training images.
