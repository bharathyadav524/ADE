---
id: c14-t006
title: "When NOT to fine-tune"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-fine-tuning, when-not-to-fine-tune]
objectives:
  - Give a short accurate interview definition.
  - Explain the adaptation mechanism and practical example.
prerequisites: [c14-t005]
related: [c14-t007]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft pending technical and visual approval.
---

## Interview Question

**When NOT to fine-tune**

## Short Interview Definition

Avoid fine-tuning when requirements are met by prompts, retrieval or deterministic rules, when examples are insufficient or poor quality, or when costs and governance outweigh benefits.

## Technical Definition

Avoid fine-tuning when requirements are met by prompts, retrieval or deterministic rules, when examples are insufficient or poor quality, or when costs and governance outweigh benefits.

## Detailed Textbook Explanation

Avoid fine-tuning when requirements are met by prompts, retrieval or deterministic rules, when examples are insufficient or poor quality, or when costs and governance outweigh benefits.

**Worked situation:** A current HR policy lookup should use authorized retrieval rather than memorizing policy text in model weights.

## Simple Explanation

A pretrained model already knows general patterns. This topic describes how we prepare examples, change selected model parameters or measure whether adaptation actually helped. For example: A current HR policy lookup should use authorized retrieval rather than memorizing policy text in model weights.

## Why It Matters

Avoid fine-tuning when requirements are met by prompts, retrieval or deterministic rules, when examples are insufficient or poor quality, or when costs and governance outweigh benefits. The engineering decision must balance data quality, generalization, cost and safe deployment.

## How It Works Internally

1. **Define the goal.** Specify the desired model behavior and a baseline for comparison.
2. **Prepare the input.** Use representative training examples and separate evaluation data.
3. **Apply the technique.** Avoid fine-tuning when requirements are met by prompts, retrieval or deterministic rules, when examples are insufficient or poor quality, or when costs and governance outweigh benefits.
4. **Evaluate and deploy.** Compare against the base model and monitor safety, latency and regression cases.

## Visual Explanation

Concept map for **When NOT to fine-tune**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["LLM Fine-Tuning<br/>module: Fine-Tuning Fundamentals"] --> T(["When NOT to fine-tune"])
  T --> D["What it is<br/>Avoid fine-tuning when<br/>requirements are met by prompts,<br/>retrieval or deterministic rules,<br/>when examples are ..."]
  T --> W["Why it matters<br/>Avoid fine-tuning when<br/>requirements are met by prompts,<br/>retrieval or deterministic rules,<br/>when ..."]
  D --> E["Real example<br/>A current HR policy lookup should<br/>use authorized retrieval rather<br/>than memorizing policy text in<br/>model ..."]
  D --> M["Watch out<br/>Assuming fine-tuning is a<br/>substitute for retrieving<br/>frequently changing facts."]
```

## Real-World Example

A current HR policy lookup should use authorized retrieval rather than memorizing policy text in model weights.

## Common Mistakes

- Assuming fine-tuning is a substitute for retrieving frequently changing facts.
- Mixing test examples into training or hyperparameter selection.
- Claiming a model improved without comparing it to the base model on identical held-out tasks.

## Troubleshooting

If fine-tuning results are poor, inspect data quality, label consistency, learning rate, adapter configuration, training and validation curves, tokenizer compatibility and deployment settings. Reproduce the failure on a small controlled test set.

## Interview Questions

### Q: When NOT to fine-tune
> level: Basic | type: Definition

Avoid fine-tuning when requirements are met by prompts, retrieval or deterministic rules, when examples are insufficient or poor quality, or when costs and governance outweigh benefits.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

A current HR policy lookup should use authorized retrieval rather than memorizing policy text in model weights.

## Check Your Understanding

<details>
<summary>What is the key idea behind when not to fine-tune?</summary>

**Answer:** Avoid fine-tuning when requirements are met by prompts, retrieval or deterministic rules, when examples are insufficient or poor quality, or when costs and governance outweigh benefits.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify the training inputs, updated parameters and evaluation evidence.
3. Describe one failure case and how you would detect it.

## Summary

- Avoid fine-tuning when requirements are met by prompts, retrieval or deterministic rules, when examples are insufficient or poor quality, or when costs and governance outweigh benefits.
- A current HR policy lookup should use authorized retrieval rather than memorizing policy text in model weights.
