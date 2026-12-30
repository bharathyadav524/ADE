---
id: c09-t020
title: "What are Query, Key and Value?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [transformers, llm, what-are-query-key-and-value]
objectives:
  - Give an accurate short interview definition.
  - Explain the component's role in the LLM pipeline.
prerequisites: [c09-t019]
related: [c09-t021]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What are Query, Key and Value?**

## Short Interview Definition

Queries, keys and values are learned linear projections of token representations: query-key similarity determines attention weights, which mix value vectors.

## Technical Definition

Queries, keys and values are learned linear projections of token representations: query-key similarity determines attention weights, which mix value vectors.

## Detailed Textbook Explanation

Queries, keys and values are learned linear projections of token representations: query-key similarity determines attention weights, which mix value vectors.

**Example:** For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.

## Simple Explanation

Imagine asking an assistant a question and watching it produce an answer one token at a time. This lesson explains a specific part of that process. For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.

## Why It Matters

Queries, keys and values are learned linear projections of token representations: query-key similarity determines attention weights, which mix value vectors. Knowing the distinction helps with model selection, quality evaluation, performance tuning or debugging LLM behavior.

## How It Works Internally

1. **Identify the input.** Find the tokens, representations, parameters or scores involved in this topic.
2. **Apply the operation.** Queries, keys and values are learned linear projections of token representations: query-key similarity determines attention weights, which mix value vectors.
3. **Observe the result.** For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.
4. **Check the limitation.** Actual behavior depends on architecture, tokenizer, data, numerical precision and inference configuration.

## Visual Explanation

This diagram shows how **What are Query, Key and Value?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.

## Common Mistakes

- Treating an illustrative numerical example as the behavior of every model architecture.
- Confusing model training with inference or confusing logits with probabilities.
- Assuming a fluent answer is necessarily grounded in current, verified information.

## Troubleshooting

When a model output is unexpected, inspect the prompt, tokenizer, token IDs, available context, model configuration and generation parameters. Verify factual claims against trusted evidence, and measure latency or quality on a representative test set.

## Interview Questions

### Q: What are Query, Key and Value?
> level: Basic | type: Definition

Queries, keys and values are learned linear projections of token representations: query-key similarity determines attention weights, which mix value vectors.

### Q: Give a technical example.
> level: Intermediate | type: Internal working

For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.

## Check Your Understanding

<details>
<summary>What is the main idea of what are query, key and value?</summary>

**Answer:** Queries, keys and values are learned linear projections of token representations: query-key similarity determines attention weights, which mix value vectors.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify where this component fits between a user prompt and generated output.
3. Describe a failure case or limitation and how to test it.

## Summary

- Queries, keys and values are learned linear projections of token representations: query-key similarity determines attention weights, which mix value vectors.
- For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.
