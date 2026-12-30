---
id: c14-t003
title: "Fine-tuning vs RAG vs prompting"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-fine-tuning, fine-tuning-vs-rag-vs-prompting]
objectives:
  - Give a short accurate interview definition.
  - Explain the adaptation mechanism and practical example.
prerequisites: [c14-t002]
related: [c14-t004]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft pending technical and visual approval.
---

## Interview Question

**Fine-tuning vs RAG vs prompting**

## Short Interview Definition

Prompting changes request instructions, RAG supplies retrieved evidence at inference time, and fine-tuning changes learned parameters; they solve different problems and can be combined.

## Technical Definition

Prompting changes request instructions, RAG supplies retrieved evidence at inference time, and fine-tuning changes learned parameters; they solve different problems and can be combined.

## Detailed Textbook Explanation

Prompting changes request instructions, RAG supplies retrieved evidence at inference time, and fine-tuning changes learned parameters; they solve different problems and can be combined.

**Worked situation:** Use RAG for a changing runbook and fine-tuning for a stable ticket-labeling task.

## Simple Explanation

A pretrained model already knows general patterns. This topic describes how we prepare examples, change selected model parameters or measure whether adaptation actually helped. For example: Use RAG for a changing runbook and fine-tuning for a stable ticket-labeling task.

## Why It Matters

Prompting changes request instructions, RAG supplies retrieved evidence at inference time, and fine-tuning changes learned parameters; they solve different problems and can be combined. The engineering decision must balance data quality, generalization, cost and safe deployment.

## How It Works Internally

1. **Define the goal.** Specify the desired model behavior and a baseline for comparison.
2. **Prepare the input.** Use representative training examples and separate evaluation data.
3. **Apply the technique.** Prompting changes request instructions, RAG supplies retrieved evidence at inference time, and fine-tuning changes learned parameters; they solve different problems and can be combined.
4. **Evaluate and deploy.** Compare against the base model and monitor safety, latency and regression cases.

## Visual Explanation

This diagram shows how **Fine-tuning vs RAG vs prompting** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  N{"need?"} -->|"fresh / private facts + citations"| RAG["RAG"]
  N -->|"style, format, task behavior"| FT["fine-tuning"]
  N -->|"both"| BOTH["fine-tuned model + RAG"]
```

## Real-World Example

Use RAG for a changing runbook and fine-tuning for a stable ticket-labeling task.

## Common Mistakes

- Assuming fine-tuning is a substitute for retrieving frequently changing facts.
- Mixing test examples into training or hyperparameter selection.
- Claiming a model improved without comparing it to the base model on identical held-out tasks.

## Troubleshooting

If fine-tuning results are poor, inspect data quality, label consistency, learning rate, adapter configuration, training and validation curves, tokenizer compatibility and deployment settings. Reproduce the failure on a small controlled test set.

## Interview Questions

### Q: Fine-tuning vs RAG vs prompting
> level: Basic | type: Definition

Prompting changes request instructions, RAG supplies retrieved evidence at inference time, and fine-tuning changes learned parameters; they solve different problems and can be combined.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Use RAG for a changing runbook and fine-tuning for a stable ticket-labeling task.

## Check Your Understanding

<details>
<summary>What is the key idea behind fine-tuning vs rag vs prompting?</summary>

**Answer:** Prompting changes request instructions, RAG supplies retrieved evidence at inference time, and fine-tuning changes learned parameters; they solve different problems and can be combined.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify the training inputs, updated parameters and evaluation evidence.
3. Describe one failure case and how you would detect it.

## Summary

- Prompting changes request instructions, RAG supplies retrieved evidence at inference time, and fine-tuning changes learned parameters; they solve different problems and can be combined.
- Use RAG for a changing runbook and fine-tuning for a stable ticket-labeling task.
