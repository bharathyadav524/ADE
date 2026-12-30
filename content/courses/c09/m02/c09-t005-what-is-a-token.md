---
id: c09-t005
title: "What is a token?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [transformers, llm, what-is-a-token]
objectives:
  - Give an accurate short interview definition.
  - Explain the component's role in the LLM pipeline.
prerequisites: [c09-t004]
related: [c09-t006]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is a token?**

## Short Interview Definition

A token is a unit produced by a tokenizer, such as a word, subword, character or punctuation symbol, that a language model processes as a vocabulary item.

## Technical Definition

A token is a unit produced by a tokenizer, such as a word, subword, character or punctuation symbol, that a language model processes as a vocabulary item.

## Detailed Textbook Explanation

A token is a unit produced by a tokenizer, such as a word, subword, character or punctuation symbol, that a language model processes as a vocabulary item.

**Example:** The text “unbelievable!” might be one token, several subword tokens and punctuation, depending on the tokenizer.

## Simple Explanation

Imagine asking an assistant a question and watching it produce an answer one token at a time. This lesson explains a specific part of that process. The text “unbelievable!” might be one token, several subword tokens and punctuation, depending on the tokenizer.

## Why It Matters

A token is a unit produced by a tokenizer, such as a word, subword, character or punctuation symbol, that a language model processes as a vocabulary item. Knowing the distinction helps with model selection, quality evaluation, performance tuning or debugging LLM behavior.

## How It Works Internally

1. **Identify the input.** Find the tokens, representations, parameters or scores involved in this topic.
2. **Apply the operation.** A token is a unit produced by a tokenizer, such as a word, subword, character or punctuation symbol, that a language model processes as a vocabulary item.
3. **Observe the result.** The text “unbelievable!” might be one token, several subword tokens and punctuation, depending on the tokenizer.
4. **Check the limitation.** Actual behavior depends on architecture, tokenizer, data, numerical precision and inference configuration.

## Visual Explanation

This diagram shows how **What is a token?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  T["'Unbelievable results!'"] --> TK["tokenizer (BPE)"]
  TK --> P["Un | believ | able | results | !"]
  P --> ID["IDs: 1844 | 32021 | 481 | 3135 | 0"]
  ID --> M["model sees numbers, not words"]
```

## Real-World Example

The text “unbelievable!” might be one token, several subword tokens and punctuation, depending on the tokenizer.

## Common Mistakes

- Treating an illustrative numerical example as the behavior of every model architecture.
- Confusing model training with inference or confusing logits with probabilities.
- Assuming a fluent answer is necessarily grounded in current, verified information.

## Troubleshooting

When a model output is unexpected, inspect the prompt, tokenizer, token IDs, available context, model configuration and generation parameters. Verify factual claims against trusted evidence, and measure latency or quality on a representative test set.

## Interview Questions

### Q: What is a token?
> level: Basic | type: Definition

A token is a unit produced by a tokenizer, such as a word, subword, character or punctuation symbol, that a language model processes as a vocabulary item.

### Q: Give a technical example.
> level: Intermediate | type: Internal working

The text “unbelievable!” might be one token, several subword tokens and punctuation, depending on the tokenizer.

## Check Your Understanding

<details>
<summary>What is the main idea of what is a token?</summary>

**Answer:** A token is a unit produced by a tokenizer, such as a word, subword, character or punctuation symbol, that a language model processes as a vocabulary item.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify where this component fits between a user prompt and generated output.
3. Describe a failure case or limitation and how to test it.

## Summary

- A token is a unit produced by a tokenizer, such as a word, subword, character or punctuation symbol, that a language model processes as a vocabulary item.
- The text “unbelievable!” might be one token, several subword tokens and punctuation, depending on the tokenizer.
