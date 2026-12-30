---
id: c09-t065
title: "What is hallucination?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [transformers, llm, what-is-hallucination]
objectives:
  - Give an accurate short interview definition.
  - Explain the component's role in the LLM pipeline.
prerequisites: [c09-t064]
related: [c09-t066]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is hallucination?**

## Short Interview Definition

Hallucination is an LLM output that presents unsupported, fabricated or factually incorrect information as if reliable.

## Technical Definition

Hallucination is an LLM output that presents unsupported, fabricated or factually incorrect information as if reliable.

## Detailed Textbook Explanation

Hallucination is an LLM output that presents unsupported, fabricated or factually incorrect information as if reliable.

**Example:** A model may confidently invent an incident number when the prompt provides no verified incident record.

## Simple Explanation

Imagine asking an assistant a question and watching it produce an answer one token at a time. This lesson explains a specific part of that process. A model may confidently invent an incident number when the prompt provides no verified incident record.

## Why It Matters

Hallucination is an LLM output that presents unsupported, fabricated or factually incorrect information as if reliable. Knowing the distinction helps with model selection, quality evaluation, performance tuning or debugging LLM behavior.

## How It Works Internally

1. **Identify the input.** Find the tokens, representations, parameters or scores involved in this topic.
2. **Apply the operation.** Hallucination is an LLM output that presents unsupported, fabricated or factually incorrect information as if reliable.
3. **Observe the result.** A model may confidently invent an incident number when the prompt provides no verified incident record.
4. **Check the limitation.** Actual behavior depends on architecture, tokenizer, data, numerical precision and inference configuration.

## Visual Explanation

This diagram shows how **What is hallucination?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  Q["question about recent policy"] --> M["LLM"]
  KC["knowledge frozen at training cutoff"] -.-> M
  CW["context window: limited tokens"] -.-> M
  M --> H["may answer confidently but wrongly (hallucination)"]
  RAG["fix: supply sources in context (RAG) + cite"] -.-> M
```

## Real-World Example

A model may confidently invent an incident number when the prompt provides no verified incident record.

## Common Mistakes

- Treating an illustrative numerical example as the behavior of every model architecture.
- Confusing model training with inference or confusing logits with probabilities.
- Assuming a fluent answer is necessarily grounded in current, verified information.

## Troubleshooting

When a model output is unexpected, inspect the prompt, tokenizer, token IDs, available context, model configuration and generation parameters. Verify factual claims against trusted evidence, and measure latency or quality on a representative test set.

## Interview Questions

### Q: What is hallucination?
> level: Basic | type: Definition

Hallucination is an LLM output that presents unsupported, fabricated or factually incorrect information as if reliable.

### Q: Give a technical example.
> level: Intermediate | type: Internal working

A model may confidently invent an incident number when the prompt provides no verified incident record.

## Check Your Understanding

<details>
<summary>What is the main idea of what is hallucination?</summary>

**Answer:** Hallucination is an LLM output that presents unsupported, fabricated or factually incorrect information as if reliable.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify where this component fits between a user prompt and generated output.
3. Describe a failure case or limitation and how to test it.

## Summary

- Hallucination is an LLM output that presents unsupported, fabricated or factually incorrect information as if reliable.
- A model may confidently invent an incident number when the prompt provides no verified incident record.
