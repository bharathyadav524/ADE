---
id: c09-t062
title: "What is speculative decoding?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [transformers, llm, what-is-speculative-decoding]
objectives:
  - Give an accurate short interview definition.
  - Explain the component's role in the LLM pipeline.
prerequisites: [c09-t061]
related: [c09-t063]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is speculative decoding?**

## Short Interview Definition

Speculative decoding uses a faster draft model to propose tokens and a target model to verify them, accelerating generation without changing the target distribution when implemented correctly.

## Technical Definition

Speculative decoding uses a faster draft model to propose tokens and a target model to verify them, accelerating generation without changing the target distribution when implemented correctly.

## Detailed Textbook Explanation

Speculative decoding uses a faster draft model to propose tokens and a target model to verify them, accelerating generation without changing the target distribution when implemented correctly.

**Example:** For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.

## Simple Explanation

Imagine asking an assistant a question and watching it produce an answer one token at a time. This lesson explains a specific part of that process. For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.

## Why It Matters

Speculative decoding uses a faster draft model to propose tokens and a target model to verify them, accelerating generation without changing the target distribution when implemented correctly. Knowing the distinction helps with model selection, quality evaluation, performance tuning or debugging LLM behavior.

## How It Works Internally

1. **Identify the input.** Find the tokens, representations, parameters or scores involved in this topic.
2. **Apply the operation.** Speculative decoding uses a faster draft model to propose tokens and a target model to verify them, accelerating generation without changing the target distribution when implemented correctly.
3. **Observe the result.** For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.
4. **Check the limitation.** Actual behavior depends on architecture, tokenizer, data, numerical precision and inference configuration.

## Visual Explanation

This diagram shows how **What is speculative decoding?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  L["logits for 50k tokens"] --> T["/ temperature"]
  T --> S["softmax -> probabilities"]
  S --> F["top-k / top-p filter"]
  F --> PICK["sample one token"]
  PICK --> APP["append and repeat"]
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

### Q: What is speculative decoding?
> level: Basic | type: Definition

Speculative decoding uses a faster draft model to propose tokens and a target model to verify them, accelerating generation without changing the target distribution when implemented correctly.

### Q: Give a technical example.
> level: Intermediate | type: Internal working

For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.

## Check Your Understanding

<details>
<summary>What is the main idea of what is speculative decoding?</summary>

**Answer:** Speculative decoding uses a faster draft model to propose tokens and a target model to verify them, accelerating generation without changing the target distribution when implemented correctly.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify where this component fits between a user prompt and generated output.
3. Describe a failure case or limitation and how to test it.

## Summary

- Speculative decoding uses a faster draft model to propose tokens and a target model to verify them, accelerating generation without changing the target distribution when implemented correctly.
- For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.
