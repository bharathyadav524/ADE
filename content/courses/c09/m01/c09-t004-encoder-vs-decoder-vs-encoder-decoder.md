---
id: c09-t004
title: "Encoder vs decoder vs encoder-decoder"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [transformers, llm, encoder-vs-decoder-vs-encoder-decoder]
objectives:
  - Give an accurate short interview definition.
  - Explain the component's role in the LLM pipeline.
prerequisites: [c09-t003]
related: [c09-t005]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**Encoder vs decoder vs encoder-decoder**

## Short Interview Definition

An encoder builds contextual representations of input tokens; an autoregressive decoder generates tokens using causal attention; encoder-decoder models combine both with cross-attention.

## Technical Definition

An encoder builds contextual representations of input tokens; an autoregressive decoder generates tokens using causal attention; encoder-decoder models combine both with cross-attention.

## Detailed Textbook Explanation

An encoder builds contextual representations of input tokens; an autoregressive decoder generates tokens using causal attention; encoder-decoder models combine both with cross-attention.

**Example:** For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.

## Simple Explanation

Imagine asking an assistant a question and watching it produce an answer one token at a time. This lesson explains a specific part of that process. For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.

## Why It Matters

An encoder builds contextual representations of input tokens; an autoregressive decoder generates tokens using causal attention; encoder-decoder models combine both with cross-attention. Knowing the distinction helps with model selection, quality evaluation, performance tuning or debugging LLM behavior.

## How It Works Internally

1. **Identify the input.** Find the tokens, representations, parameters or scores involved in this topic.
2. **Apply the operation.** An encoder builds contextual representations of input tokens; an autoregressive decoder generates tokens using causal attention; encoder-decoder models combine both with cross-attention.
3. **Observe the result.** For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.
4. **Check the limitation.** Actual behavior depends on architecture, tokenizer, data, numerical precision and inference configuration.

## Visual Explanation

This diagram shows how **Encoder vs decoder vs encoder-decoder** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  IN["input tokens"] --> EMB["token embeddings + positional encoding"]
  EMB --> ATT["multi-head self-attention"]
  ATT --> AN1["add + layer norm (residual)"]
  AN1 --> FF["feed-forward network"]
  FF --> AN2["add + layer norm"]
  AN2 --> REP["repeat N blocks"]
  REP --> LM["linear + softmax over vocabulary"]
  LM --> NT["next-token probabilities"]
```

## Real-World Example

For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.

## Common Mistakes

- Treating an illustrative numerical example as the behavior of every model architecture.
- Confusing model training with inference or confusing logits with probabilities.
- Assuming a fluent answer is necessarily grounded in current, verified information.

## Troubleshooting

When a model output is unexpected, inspect the prompt, tokenizer, token IDs, available context, model configuration and generation parameters. Verify factual claims against trusted evidence, and measure latency or quality on a representative test set.

## Interview Questions

### Q: Encoder vs decoder vs encoder-decoder
> level: Basic | type: Definition

An encoder builds contextual representations of input tokens; an autoregressive decoder generates tokens using causal attention; encoder-decoder models combine both with cross-attention.

### Q: Give a technical example.
> level: Intermediate | type: Internal working

For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.

## Check Your Understanding

<details>
<summary>What is the main idea of encoder vs decoder vs encoder-decoder?</summary>

**Answer:** An encoder builds contextual representations of input tokens; an autoregressive decoder generates tokens using causal attention; encoder-decoder models combine both with cross-attention.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify where this component fits between a user prompt and generated output.
3. Describe a failure case or limitation and how to test it.

## Summary

- An encoder builds contextual representations of input tokens; an autoregressive decoder generates tokens using causal attention; encoder-decoder models combine both with cross-attention.
- For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.
