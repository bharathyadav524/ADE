---
id: c09-t018
title: "What is ALiBi?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [transformers, llm, what-is-alibi]
objectives:
  - Give an accurate short interview definition.
  - Explain the component's role in the LLM pipeline.
prerequisites: [c09-t017]
related: [c09-t019]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is ALiBi?**

## Short Interview Definition

ALiBi (Attention with Linear Biases) adds distance-dependent linear biases to attention scores, encouraging position-aware attention without learned positional embeddings.

## Technical Definition

ALiBi (Attention with Linear Biases) adds distance-dependent linear biases to attention scores, encouraging position-aware attention without learned positional embeddings.

## Detailed Textbook Explanation

ALiBi (Attention with Linear Biases) adds distance-dependent linear biases to attention scores, encouraging position-aware attention without learned positional embeddings.

**Example:** For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.

## Simple Explanation

Imagine asking an assistant a question and watching it produce an answer one token at a time. This lesson explains a specific part of that process. For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.

## Why It Matters

ALiBi (Attention with Linear Biases) adds distance-dependent linear biases to attention scores, encouraging position-aware attention without learned positional embeddings. Knowing the distinction helps with model selection, quality evaluation, performance tuning or debugging LLM behavior.

## How It Works Internally

1. **Identify the input.** Find the tokens, representations, parameters or scores involved in this topic.
2. **Apply the operation.** ALiBi (Attention with Linear Biases) adds distance-dependent linear biases to attention scores, encouraging position-aware attention without learned positional embeddings.
3. **Observe the result.** For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.
4. **Check the limitation.** Actual behavior depends on architecture, tokenizer, data, numerical precision and inference configuration.

## Visual Explanation

Concept map for **What is ALiBi?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Transformers & LLM Fundamentals<br/>module: Embeddings & Positions"] --> T(["What is ALiBi?"])
  T --> D["What it is<br/>ALiBi (Attention with Linear<br/>Biases) adds distance-dependent<br/>linear biases to attention scores,<br/>encouraging ..."]
  T --> W["Why it matters<br/>ALiBi (Attention with Linear<br/>Biases) adds distance-dependent<br/>linear biases to attention scores<br/>..."]
  D --> E["Real example<br/>For a question-answering<br/>assistant, this concept affects<br/>how text is represented,<br/>processed, generated ..."]
  D --> M["Watch out<br/>Treating an illustrative numerical<br/>example as the behavior of every<br/>model architecture."]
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

### Q: What is ALiBi?
> level: Basic | type: Definition

ALiBi (Attention with Linear Biases) adds distance-dependent linear biases to attention scores, encouraging position-aware attention without learned positional embeddings.

### Q: Give a technical example.
> level: Intermediate | type: Internal working

For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.

## Check Your Understanding

<details>
<summary>What is the main idea of what is alibi?</summary>

**Answer:** ALiBi (Attention with Linear Biases) adds distance-dependent linear biases to attention scores, encouraging position-aware attention without learned positional embeddings.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify where this component fits between a user prompt and generated output.
3. Describe a failure case or limitation and how to test it.

## Summary

- ALiBi (Attention with Linear Biases) adds distance-dependent linear biases to attention scores, encouraging position-aware attention without learned positional embeddings.
- For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.
