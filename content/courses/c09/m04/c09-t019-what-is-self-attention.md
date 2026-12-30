---
id: c09-t019
title: "What is self-attention?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [transformers, llm, what-is-self-attention]
objectives:
  - Give an accurate short interview definition.
  - Explain the component's role in the LLM pipeline.
prerequisites: [c09-t018]
related: [c09-t020]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is self-attention?**

## Short Interview Definition

Self-attention lets each token combine information from other permitted positions in the same sequence using learned query, key and value projections.

## Technical Definition

Self-attention lets each token combine information from other permitted positions in the same sequence using learned query, key and value projections.

## Detailed Textbook Explanation

Self-attention lets each token combine information from other permitted positions in the same sequence using learned query, key and value projections.

**Example:** In “The server failed because it overheated,” attention can connect “it” to “server” when computing contextual representations.

## Simple Explanation

Imagine asking an assistant a question and watching it produce an answer one token at a time. This lesson explains a specific part of that process. In “The server failed because it overheated,” attention can connect “it” to “server” when computing contextual representations.

## Why It Matters

Self-attention lets each token combine information from other permitted positions in the same sequence using learned query, key and value projections. Knowing the distinction helps with model selection, quality evaluation, performance tuning or debugging LLM behavior.

## How It Works Internally

1. **Identify the input.** Find the tokens, representations, parameters or scores involved in this topic.
2. **Apply the operation.** Self-attention lets each token combine information from other permitted positions in the same sequence using learned query, key and value projections.
3. **Observe the result.** In “The server failed because it overheated,” attention can connect “it” to “server” when computing contextual representations.
4. **Check the limitation.** Actual behavior depends on architecture, tokenizer, data, numerical precision and inference configuration.

## Visual Explanation

This diagram shows how **What is self-attention?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  X["token vectors X"] --> Q["Q = X Wq"]
  X --> K["K = X Wk"]
  X --> V["V = X Wv"]
  Q --> S["scores = Q K^T / sqrt(d_k)"]
  K --> S
  S --> SM["softmax -> attention weights"]
  SM --> O["output = weights x V"]
  V --> O
```

## Real-World Example

In “The server failed because it overheated,” attention can connect “it” to “server” when computing contextual representations.

## Common Mistakes

- Treating an illustrative numerical example as the behavior of every model architecture.
- Confusing model training with inference or confusing logits with probabilities.
- Assuming a fluent answer is necessarily grounded in current, verified information.

## Troubleshooting

When a model output is unexpected, inspect the prompt, tokenizer, token IDs, available context, model configuration and generation parameters. Verify factual claims against trusted evidence, and measure latency or quality on a representative test set.

## Interview Questions

### Q: What is self-attention?
> level: Basic | type: Definition

Self-attention lets each token combine information from other permitted positions in the same sequence using learned query, key and value projections.

### Q: Give a technical example.
> level: Intermediate | type: Internal working

In “The server failed because it overheated,” attention can connect “it” to “server” when computing contextual representations.

## Check Your Understanding

<details>
<summary>What is the main idea of what is self-attention?</summary>

**Answer:** Self-attention lets each token combine information from other permitted positions in the same sequence using learned query, key and value projections.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify where this component fits between a user prompt and generated output.
3. Describe a failure case or limitation and how to test it.

## Summary

- Self-attention lets each token combine information from other permitted positions in the same sequence using learned query, key and value projections.
- In “The server failed because it overheated,” attention can connect “it” to “server” when computing contextual representations.
