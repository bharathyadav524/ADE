---
id: c09-t050
title: "What is greedy decoding?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [transformers, llm, what-is-greedy-decoding]
objectives:
  - Give an accurate short interview definition.
  - Explain the component's role in the LLM pipeline.
prerequisites: [c09-t049]
related: [c09-t051]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is greedy decoding?**

## Short Interview Definition

Greedy decoding selects the highest-scoring next token at each step, producing deterministic local choices but not necessarily the best complete sequence.

## Technical Definition

Greedy decoding selects the highest-scoring next token at each step, producing deterministic local choices but not necessarily the best complete sequence.

## Detailed Textbook Explanation

Greedy decoding selects the highest-scoring next token at each step, producing deterministic local choices but not necessarily the best complete sequence.

**Example:** For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.

## Simple Explanation

Imagine asking an assistant a question and watching it produce an answer one token at a time. This lesson explains a specific part of that process. For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.

## Why It Matters

Greedy decoding selects the highest-scoring next token at each step, producing deterministic local choices but not necessarily the best complete sequence. Knowing the distinction helps with model selection, quality evaluation, performance tuning or debugging LLM behavior.

## How It Works Internally

1. **Identify the input.** Find the tokens, representations, parameters or scores involved in this topic.
2. **Apply the operation.** Greedy decoding selects the highest-scoring next token at each step, producing deterministic local choices but not necessarily the best complete sequence.
3. **Observe the result.** For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.
4. **Check the limitation.** Actual behavior depends on architecture, tokenizer, data, numerical precision and inference configuration.

## Visual Explanation

This diagram shows how **What is greedy decoding?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

## Practical Implementation

This is an **educational numerical demonstration**, not a production LLM or model API call.

```python
scores=[1,3,2]
print(max(range(len(scores)),key=lambda i:scores[i]))
```

## Expected Output

```text
1
```

The output was verified by executing the code with Python.

## Common Mistakes

- Treating an illustrative numerical example as the behavior of every model architecture.
- Confusing model training with inference or confusing logits with probabilities.
- Assuming a fluent answer is necessarily grounded in current, verified information.

## Troubleshooting

When a model output is unexpected, inspect the prompt, tokenizer, token IDs, available context, model configuration and generation parameters. Verify factual claims against trusted evidence, and measure latency or quality on a representative test set.

## Interview Questions

### Q: What is greedy decoding?
> level: Basic | type: Definition

Greedy decoding selects the highest-scoring next token at each step, producing deterministic local choices but not necessarily the best complete sequence.

### Q: Give a technical example.
> level: Intermediate | type: Internal working

For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.

## Check Your Understanding

<details>
<summary>What is the main idea of what is greedy decoding?</summary>

**Answer:** Greedy decoding selects the highest-scoring next token at each step, producing deterministic local choices but not necessarily the best complete sequence.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify where this component fits between a user prompt and generated output.
3. Describe a failure case or limitation and how to test it.

## Summary

- Greedy decoding selects the highest-scoring next token at each step, producing deterministic local choices but not necessarily the best complete sequence.
- For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.
