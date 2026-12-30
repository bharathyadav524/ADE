---
id: c09-t059
title: "What is FP16, BF16, INT8, INT4?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [transformers, llm, what-is-fp16-bf16-int8-int4]
objectives:
  - Give an accurate short interview definition.
  - Explain the component's role in the LLM pipeline.
prerequisites: [c09-t058]
related: [c09-t060]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is FP16, BF16, INT8, INT4?**

## Short Interview Definition

FP16 and BF16 are 16-bit floating-point formats with different exponent and precision ranges; INT8 and INT4 represent values with 8-bit or 4-bit integers using quantization scales.

## Technical Definition

FP16 and BF16 are 16-bit floating-point formats with different exponent and precision ranges; INT8 and INT4 represent values with 8-bit or 4-bit integers using quantization scales.

## Detailed Textbook Explanation

FP16 and BF16 are 16-bit floating-point formats with different exponent and precision ranges; INT8 and INT4 represent values with 8-bit or 4-bit integers using quantization scales.

**Example:** For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.

## Simple Explanation

Imagine asking an assistant a question and watching it produce an answer one token at a time. This lesson explains a specific part of that process. For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.

## Why It Matters

FP16 and BF16 are 16-bit floating-point formats with different exponent and precision ranges; INT8 and INT4 represent values with 8-bit or 4-bit integers using quantization scales. Knowing the distinction helps with model selection, quality evaluation, performance tuning or debugging LLM behavior.

## How It Works Internally

1. **Identify the input.** Find the tokens, representations, parameters or scores involved in this topic.
2. **Apply the operation.** FP16 and BF16 are 16-bit floating-point formats with different exponent and precision ranges; INT8 and INT4 represent values with 8-bit or 4-bit integers using quantization scales.
3. **Observe the result.** For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.
4. **Check the limitation.** Actual behavior depends on architecture, tokenizer, data, numerical precision and inference configuration.

## Visual Explanation

Concept map for **What is FP16, BF16, INT8, INT4?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Transformers & LLM Fundamentals<br/>module: LLM Efficiency"] --> T(["What is FP16, BF16, INT8,<br/>INT4?"])
  T --> D["What it is<br/>FP16 and BF16 are 16-bit<br/>floating-point formats with<br/>different exponent and precision<br/>ranges, INT8 and INT4 represent<br/>..."]
  T --> W["Why it matters<br/>FP16 and BF16 are 16-bit<br/>floating-point formats with<br/>different exponent and precision<br/>ranges, INT8 ..."]
  D --> E["Real example<br/>For a question-answering<br/>assistant, this concept affects<br/>how text is represented,<br/>processed, generated ..."]
  D --> M["Watch out<br/>Treating an illustrative numerical<br/>example as the behavior of every<br/>model architecture."]
```

## Real-World Example

For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.

## Practical Implementation

This is an **educational numerical demonstration**, not a production LLM or model API call.

```python
print(16,16,8,4)
```

## Expected Output

```text
16 16 8 4
```

The output was verified by executing the code with Python.

## Common Mistakes

- Treating an illustrative numerical example as the behavior of every model architecture.
- Confusing model training with inference or confusing logits with probabilities.
- Assuming a fluent answer is necessarily grounded in current, verified information.

## Troubleshooting

When a model output is unexpected, inspect the prompt, tokenizer, token IDs, available context, model configuration and generation parameters. Verify factual claims against trusted evidence, and measure latency or quality on a representative test set.

## Interview Questions

### Q: What is FP16, BF16, INT8, INT4?
> level: Basic | type: Definition

FP16 and BF16 are 16-bit floating-point formats with different exponent and precision ranges; INT8 and INT4 represent values with 8-bit or 4-bit integers using quantization scales.

### Q: Give a technical example.
> level: Intermediate | type: Internal working

For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.

## Check Your Understanding

<details>
<summary>What is the main idea of what is fp16, bf16, int8, int4?</summary>

**Answer:** FP16 and BF16 are 16-bit floating-point formats with different exponent and precision ranges; INT8 and INT4 represent values with 8-bit or 4-bit integers using quantization scales.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify where this component fits between a user prompt and generated output.
3. Describe a failure case or limitation and how to test it.

## Summary

- FP16 and BF16 are 16-bit floating-point formats with different exponent and precision ranges; INT8 and INT4 represent values with 8-bit or 4-bit integers using quantization scales.
- For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.
