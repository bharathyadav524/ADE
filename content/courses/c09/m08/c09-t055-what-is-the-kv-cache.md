---
id: c09-t055
title: "What is the KV cache?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [transformers, llm, what-is-the-kv-cache]
objectives:
  - Give an accurate short interview definition.
  - Explain the component's role in the LLM pipeline.
prerequisites: [c09-t054]
related: [c09-t056]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is the KV cache?**

## Short Interview Definition

A key-value (KV) cache stores previously computed attention keys and values during autoregressive decoding to avoid recomputing them for prior tokens.

## Technical Definition

A key-value (KV) cache stores previously computed attention keys and values during autoregressive decoding to avoid recomputing them for prior tokens.

## Detailed Textbook Explanation

A key-value (KV) cache stores previously computed attention keys and values during autoregressive decoding to avoid recomputing them for prior tokens.

**Example:** After generating 100 tokens, cached attention keys and values avoid recomputing earlier token projections.

## Simple Explanation

Imagine asking an assistant a question and watching it produce an answer one token at a time. This lesson explains a specific part of that process. After generating 100 tokens, cached attention keys and values avoid recomputing earlier token projections.

## Why It Matters

A key-value (KV) cache stores previously computed attention keys and values during autoregressive decoding to avoid recomputing them for prior tokens. Knowing the distinction helps with model selection, quality evaluation, performance tuning or debugging LLM behavior.

## How It Works Internally

1. **Identify the input.** Find the tokens, representations, parameters or scores involved in this topic.
2. **Apply the operation.** A key-value (KV) cache stores previously computed attention keys and values during autoregressive decoding to avoid recomputing them for prior tokens.
3. **Observe the result.** After generating 100 tokens, cached attention keys and values avoid recomputing earlier token projections.
4. **Check the limitation.** Actual behavior depends on architecture, tokenizer, data, numerical precision and inference configuration.

## Visual Explanation

This diagram shows how **What is the KV cache?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  P["prompt tokens"] --> F["first pass computes K, V for all"]
  F --> C[("KV cache")]
  NT["new token"] --> A["attention: only new Q against cached K, V"]
  C --> A
  A --> NXT["next token (faster)"]
  NXT --> C
```

## Real-World Example

After generating 100 tokens, cached attention keys and values avoid recomputing earlier token projections.

## Common Mistakes

- Treating an illustrative numerical example as the behavior of every model architecture.
- Confusing model training with inference or confusing logits with probabilities.
- Assuming a fluent answer is necessarily grounded in current, verified information.

## Troubleshooting

When a model output is unexpected, inspect the prompt, tokenizer, token IDs, available context, model configuration and generation parameters. Verify factual claims against trusted evidence, and measure latency or quality on a representative test set.

## Interview Questions

### Q: What is the KV cache?
> level: Basic | type: Definition

A key-value (KV) cache stores previously computed attention keys and values during autoregressive decoding to avoid recomputing them for prior tokens.

### Q: Give a technical example.
> level: Intermediate | type: Internal working

After generating 100 tokens, cached attention keys and values avoid recomputing earlier token projections.

## Check Your Understanding

<details>
<summary>What is the main idea of what is the kv cache?</summary>

**Answer:** A key-value (KV) cache stores previously computed attention keys and values during autoregressive decoding to avoid recomputing them for prior tokens.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify where this component fits between a user prompt and generated output.
3. Describe a failure case or limitation and how to test it.

## Summary

- A key-value (KV) cache stores previously computed attention keys and values during autoregressive decoding to avoid recomputing them for prior tokens.
- After generating 100 tokens, cached attention keys and values avoid recomputing earlier token projections.
