---
id: c10-t019
title: "What are tokens and pricing?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [generative-ai, what-are-tokens-and-pricing]
objectives:
  - Explain the concept accurately in an interview.
  - Identify the main components and real use case.
prerequisites: [c10-t018]
related: [c10-t020]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook draft awaiting detailed review.
---

## Interview Question

**What are tokens and pricing?**

## Short Interview Definition

Tokens are model-specific text units counted for input and generated output; providers may bill these separately, and exact prices and context limits vary by model and service.

## Technical Definition

Tokens are model-specific text units counted for input and generated output; providers may bill these separately, and exact prices and context limits vary by model and service.

## Detailed Explanation

Tokens are model-specific text units counted for input and generated output; providers may bill these separately, and exact prices and context limits vary by model and service.

**Practical context:** A long document and a lengthy response consume more tokens than a short exchange.

## Simple Explanation

Think about the task in this example: A long document and a lengthy response consume more tokens than a short exchange. The system needs clear inputs, a suitable model or component, and a way to verify its output.

## Why It Matters

Tokens are model-specific text units counted for input and generated output; providers may bill these separately, and exact prices and context limits vary by model and service. This distinction affects the reliability, cost, architecture or safety of a real GenAI application.

## How It Works Internally

1. **Input:** Identify the user request, data or modality in the example.
2. **Process:** Apply the model, representation or workflow described in the definition.
3. **Output:** Check whether the result meets the task requirement.
4. **Validation:** Test correctness, permissions, latency and failure cases before deployment.

## Visual Explanation

This diagram shows how **What are tokens and pricing?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  T["'Unbelievable results!'"] --> TK["tokenizer (BPE)"]
  TK --> P["Un | believ | able | results | !"]
  P --> ID["IDs: 1844 | 32021 | 481 | 3135 | 0"]
  ID --> M["model sees numbers, not words"]
```

## Real-World Example

A long document and a lengthy response consume more tokens than a short exchange.

## Practical Implementation

```python
text="Hello, world!"
print(len(text.split()))  # Word count is NOT a model token count
```

## Expected Output

```text
2
```

Verified by executing the Python example. This is a local illustration, not a live model API call.

## Common Mistakes

- Treating a fluent generated response as verified fact.
- Using an LLM without validating external data or tool permissions.
- Assuming all model providers use identical APIs or safety behavior.

## Troubleshooting

If a GenAI application fails, inspect input format, model or deployment configuration, authentication, context length, response schema, tool permissions and logs. Reproduce the problem with a small known example and verify any generated claims against trusted evidence.

## Interview Questions

### Q: What are tokens and pricing?
> level: Basic | type: Definition

Tokens are model-specific text units counted for input and generated output; providers may bill these separately, and exact prices and context limits vary by model and service.

### Q: Give a real-world application.
> level: Intermediate | type: Scenario-based

A long document and a lengthy response consume more tokens than a short exchange.

## Check Your Understanding

<details>
<summary>What is the key idea behind what are tokens and pricing?</summary>

**Answer:** Tokens are model-specific text units counted for input and generated output; providers may bill these separately, and exact prices and context limits vary by model and service.

</details>

## Practice

1. Explain the definition in two or three sentences.
2. Identify the input, component and output for the example.
3. Describe a failure case and a test that would detect it.

## Summary

- Tokens are model-specific text units counted for input and generated output; providers may bill these separately, and exact prices and context limits vary by model and service.
- A long document and a lengthy response consume more tokens than a short exchange.
