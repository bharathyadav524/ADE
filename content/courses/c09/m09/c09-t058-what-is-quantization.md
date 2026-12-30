---
id: c09-t058
title: "What is quantization?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [transformers, llm, what-is-quantization]
objectives:
  - Give an accurate short interview definition.
  - Explain the component's role in the LLM pipeline.
prerequisites: [c09-t057]
related: [c09-t059]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific draft; detailed independent review pending.
---

## Interview Question

**What is quantization?**

## Short Interview Definition

Quantization represents weights or activations using lower-precision formats to reduce memory and compute costs, with possible accuracy trade-offs.

## Technical Definition

Quantization represents weights or activations using lower-precision formats to reduce memory and compute costs, with possible accuracy trade-offs.

## Detailed Textbook Explanation

Quantization represents weights or activations using lower-precision formats to reduce memory and compute costs, with possible accuracy trade-offs.

**Example:** For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.

## Simple Explanation

Imagine asking an assistant a question and watching it produce an answer one token at a time. This lesson explains a specific part of that process. For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.

## Why It Matters

Quantization represents weights or activations using lower-precision formats to reduce memory and compute costs, with possible accuracy trade-offs. Knowing the distinction helps with model selection, quality evaluation, performance tuning or debugging LLM behavior.

## How It Works Internally

1. **Identify the input.** Find the tokens, representations, parameters or scores involved in this topic.
2. **Apply the operation.** Quantization represents weights or activations using lower-precision formats to reduce memory and compute costs, with possible accuracy trade-offs.
3. **Observe the result.** For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.
4. **Check the limitation.** Actual behavior depends on architecture, tokenizer, data, numerical precision and inference configuration.

## Visual Explanation

This diagram shows how **What is quantization?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  REQ["request"] --> C{"cache hit?"}
  C -->|"yes"| R1["cached answer (no tokens)"]
  C -->|"no"| RT{"router: easy or hard?"}
  RT -->|"easy"| SM["small model"]
  RT -->|"hard"| LG["large model"]
  SM & LG --> TRIM["short prompts, capped output tokens"]
```

## Real-World Example

For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.

## Practical Implementation

This is an **educational numerical demonstration**, not a production LLM or model API call.

```python
value=0.7;scale=127
quantized=round(value*scale);print(quantized,round(quantized/scale,4))
```

## Expected Output

```text
89 0.7008
```

The output was verified by executing the code with Python.

## Common Mistakes

- Treating an illustrative numerical example as the behavior of every model architecture.
- Confusing model training with inference or confusing logits with probabilities.
- Assuming a fluent answer is necessarily grounded in current, verified information.

## Troubleshooting

When a model output is unexpected, inspect the prompt, tokenizer, token IDs, available context, model configuration and generation parameters. Verify factual claims against trusted evidence, and measure latency or quality on a representative test set.

## Interview Questions

### Q: What is quantization?
> level: Basic | type: Definition

Quantization represents weights or activations using lower-precision formats to reduce memory and compute costs, with possible accuracy trade-offs.

### Q: Give a technical example.
> level: Intermediate | type: Internal working

For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.

## Check Your Understanding

<details>
<summary>What is the main idea of what is quantization?</summary>

**Answer:** Quantization represents weights or activations using lower-precision formats to reduce memory and compute costs, with possible accuracy trade-offs.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify where this component fits between a user prompt and generated output.
3. Describe a failure case or limitation and how to test it.

## Summary

- Quantization represents weights or activations using lower-precision formats to reduce memory and compute costs, with possible accuracy trade-offs.
- For a question-answering assistant, this concept affects how text is represented, processed, generated, evaluated or served. The exact behavior depends on model architecture and configuration.
