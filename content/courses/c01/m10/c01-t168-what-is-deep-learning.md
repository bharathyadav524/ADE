---
id: c01-t168
title: "What is Deep Learning?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [ai, deep-learning, neural-networks]
objectives:
  - "Define deep learning."
  - "Explain neurons, layers, weights and training."
  - "Train a single neuron."
prerequisites: [c01-t167]
related: [c01-t169]
glossary:
  - term: "Deep learning"
    definition: "A subset of machine learning that uses neural networks with many layers to learn complex patterns from large data."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Deep Learning?**

## Technical Definition

**Deep learning** is a subset of machine learning that uses **artificial neural networks with many layers** ("deep") to learn complex patterns directly from **large amounts of raw data** such as images, audio and text. Each **neuron** computes a weighted sum of inputs plus a bias and applies an **activation function**. Networks are trained with **backpropagation** and **gradient descent** on GPUs. Architectures: **CNNs** (images), **RNNs/LSTMs** (sequences), **Transformers** (language, the basis of LLMs).

## Simple Explanation

A deep network is a team of many layers of tiny decision-makers. Early layers notice simple things (edges, letters), later layers combine them into bigger ideas (faces, sentences).

## Why It Matters

Deep learning powers OCR of invoices, speech-to-text, image classification and LLMs. Data engineers provide large, clean, labelled datasets, efficient data loading (Parquet, Delta, image stores) and GPU-cluster pipelines.

## How It Works Internally

1. Input data enters the input layer as numbers (pixels, token IDs).
2. Each layer multiplies by **weights**, adds **bias**, applies activation (ReLU, sigmoid).
3. The output layer produces a prediction.
4. A **loss function** measures error; **backpropagation** computes how each weight affected it.
5. **Gradient descent** updates weights; repeat over many epochs.

## Visual Explanation

![A multi-layer neural network](images/courses/c01/neural-network.svg "A multi-layer neural network")

## Practical Implementation

Try it yourself:

```python
import math, random
random.seed(1)

data = [((0, 0), 0), ((0, 1), 1), ((1, 0), 1), ((1, 1), 1)]          # learn logical OR
w1, w2, b = random.uniform(-1, 1), random.uniform(-1, 1), 0.0
sigmoid = lambda z: 1 / (1 + math.exp(-z))

for epoch in range(2000):                                            # gradient descent
    for (x1, x2), y in data:
        p = sigmoid(w1 * x1 + w2 * x2 + b)
        err = p - y
        w1 -= 0.5 * err * x1; w2 -= 0.5 * err * x2; b -= 0.5 * err

for (x1, x2), y in data:
    p = sigmoid(w1 * x1 + w2 * x2 + b)
    print(f"input {x1},{x2} -> {p:.3f} (target {y})")
```

## Expected Output

```output
input 0,0 -> 0.005 (target 0)
input 0,1 -> 0.998 (target 1)
input 1,0 -> 0.998 (target 1)
input 1,1 -> 1.000 (target 1)
```

One neuron learned OR by adjusting two weights and a bias. Deep networks stack millions or billions of such neurons in many layers and train them the same way on GPUs.

## Comparisons

| Classical ML | Deep learning |
|---|---|
| Hand-crafted features | Learns features automatically |
| Works with smaller data | Needs large data |
| CPU is often enough | GPUs/TPUs |
| More interpretable | Often a "black box" |
| Tabular data | Images, audio, text |

## Common Mistakes

- Using deep learning for small tabular problems where simpler models are better.
- Not normalizing inputs.
- Ignoring compute cost and explainability needs.

## Interview Questions

### Q: What is deep learning?
> level: Basic | type: Definition | exp: Fresher

A subset of machine learning using neural networks with many layers to learn complex patterns from large amounts of data such as images, audio and text.

### Q: How is a neural network trained?
> level: Intermediate | type: Internal working | exp: 1–2 years

Forward pass computes predictions; a loss function measures error; backpropagation computes gradients of the loss for every weight; gradient descent updates weights; repeated over many batches and epochs.

### Q: When would you choose classical ML over deep learning?
> level: Intermediate | type: Comparison | exp: 1–2 years

For small to medium tabular datasets, when interpretability matters, or with limited compute — gradient-boosted trees often outperform deep learning on tabular data.

## Practice

1. Change the data to learn AND and rerun.
2. Explain why one neuron cannot learn XOR.

## Summary

- Deep learning = **many-layer neural networks**.
- Weights, activations, backpropagation, gradient descent.
- Powers vision, speech and LLMs.
