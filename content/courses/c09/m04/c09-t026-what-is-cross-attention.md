---
id: c09-t026
title: "What is cross-attention?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [transformers, llm, what-is-cross-attention]
objectives:
  - Give an accurate short interview definition.
  - Explain the component's role in the LLM pipeline.
prerequisites: [c09-t025]
related: [c09-t027]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is cross-attention?**

## Short Interview Definition

Cross-attention lets a query sequence attend to representations from a separate source sequence, commonly decoder queries attending to encoder outputs.

## Technical Definition

Cross-attention lets a query sequence attend to representations from a separate source sequence, commonly decoder queries attending to encoder outputs.

## Detailed Textbook Explanation

Cross-attention lets a query sequence attend to representations from a separate source sequence, commonly decoder queries attending to encoder outputs.

**Example:** A translation decoder uses its current target-language state to attend to relevant source-language encoder states.

## Simple Explanation

Imagine asking an assistant a question and watching it produce an answer one token at a time. This lesson explains a specific part of that process. A translation decoder uses its current target-language state to attend to relevant source-language encoder states.

## Why It Matters

Cross-attention lets a query sequence attend to representations from a separate source sequence, commonly decoder queries attending to encoder outputs. Knowing the distinction helps with model selection, quality evaluation, performance tuning or debugging LLM behavior.

## How It Works Internally

1. **Identify the input.** Find the tokens, representations, parameters or scores involved in this topic.
2. **Apply the operation.** Cross-attention lets a query sequence attend to representations from a separate source sequence, commonly decoder queries attending to encoder outputs.
3. **Observe the result.** A translation decoder uses its current target-language state to attend to relevant source-language encoder states.
4. **Check the limitation.** Actual behavior depends on architecture, tokenizer, data, numerical precision and inference configuration.

## Visual Explanation

This diagram shows how **What is cross-attention?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

A translation decoder uses its current target-language state to attend to relevant source-language encoder states.

## Common Mistakes

- Treating an illustrative numerical example as the behavior of every model architecture.
- Confusing model training with inference or confusing logits with probabilities.
- Assuming a fluent answer is necessarily grounded in current, verified information.

## Troubleshooting

When a model output is unexpected, inspect the prompt, tokenizer, token IDs, available context, model configuration and generation parameters. Verify factual claims against trusted evidence, and measure latency or quality on a representative test set.

## Interview Questions

### Q: What is cross-attention?
> level: Basic | type: Definition

Cross-attention lets a query sequence attend to representations from a separate source sequence, commonly decoder queries attending to encoder outputs.

### Q: Give a technical example.
> level: Intermediate | type: Internal working

A translation decoder uses its current target-language state to attend to relevant source-language encoder states.

## Check Your Understanding

<details>
<summary>What is the main idea of what is cross-attention?</summary>

**Answer:** Cross-attention lets a query sequence attend to representations from a separate source sequence, commonly decoder queries attending to encoder outputs.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify where this component fits between a user prompt and generated output.
3. Describe a failure case or limitation and how to test it.

## Summary

- Cross-attention lets a query sequence attend to representations from a separate source sequence, commonly decoder queries attending to encoder outputs.
- A translation decoder uses its current target-language state to attend to relevant source-language encoder states.
