---
id: c14-t026
title: "What is catastrophic forgetting?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-fine-tuning, what-is-catastrophic-forgetting]
objectives:
  - Give a short accurate interview definition.
  - Explain the adaptation mechanism and practical example.
prerequisites: [c14-t025]
related: [c14-t027]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft pending technical and visual approval.
---

## Interview Question

**What is catastrophic forgetting?**

## Short Interview Definition

Catastrophic forgetting is degradation of previously learned capabilities when new training updates strongly overwrite representations useful for earlier tasks.

## Technical Definition

Catastrophic forgetting is degradation of previously learned capabilities when new training updates strongly overwrite representations useful for earlier tasks.

## Detailed Textbook Explanation

Catastrophic forgetting is degradation of previously learned capabilities when new training updates strongly overwrite representations useful for earlier tasks.

**Worked situation:** A domain-tuned model becomes worse at general instructions outside its new training set.

## Simple Explanation

A pretrained model already knows general patterns. This topic describes how we prepare examples, change selected model parameters or measure whether adaptation actually helped. For example: A domain-tuned model becomes worse at general instructions outside its new training set.

## Why It Matters

Catastrophic forgetting is degradation of previously learned capabilities when new training updates strongly overwrite representations useful for earlier tasks. The engineering decision must balance data quality, generalization, cost and safe deployment.

## How It Works Internally

1. **Define the goal.** Specify the desired model behavior and a baseline for comparison.
2. **Prepare the input.** Use representative training examples and separate evaluation data.
3. **Apply the technique.** Catastrophic forgetting is degradation of previously learned capabilities when new training updates strongly overwrite representations useful for earlier tasks.
4. **Evaluate and deploy.** Compare against the base model and monitor safety, latency and regression cases.

## Visual Explanation

Concept map for **What is catastrophic forgetting?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["LLM Fine-Tuning<br/>module: Training Process"] --> T(["What is catastrophic<br/>forgetting?"])
  T --> D["What it is<br/>Catastrophic forgetting is<br/>degradation of previously learned<br/>capabilities when new training<br/>updates strongly overwrite ..."]
  T --> W["Why it matters<br/>Catastrophic forgetting is<br/>degradation of previously learned<br/>capabilities when new training<br/>updates ..."]
  D --> E["Real example<br/>A domain-tuned model becomes worse<br/>at general instructions outside<br/>its new training set."]
  D --> M["Watch out<br/>Assuming fine-tuning is a<br/>substitute for retrieving<br/>frequently changing facts."]
```

## Real-World Example

A domain-tuned model becomes worse at general instructions outside its new training set.

## Common Mistakes

- Assuming fine-tuning is a substitute for retrieving frequently changing facts.
- Mixing test examples into training or hyperparameter selection.
- Claiming a model improved without comparing it to the base model on identical held-out tasks.

## Troubleshooting

If fine-tuning results are poor, inspect data quality, label consistency, learning rate, adapter configuration, training and validation curves, tokenizer compatibility and deployment settings. Reproduce the failure on a small controlled test set.

## Interview Questions

### Q: What is catastrophic forgetting?
> level: Basic | type: Definition

Catastrophic forgetting is degradation of previously learned capabilities when new training updates strongly overwrite representations useful for earlier tasks.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

A domain-tuned model becomes worse at general instructions outside its new training set.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is catastrophic forgetting?</summary>

**Answer:** Catastrophic forgetting is degradation of previously learned capabilities when new training updates strongly overwrite representations useful for earlier tasks.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify the training inputs, updated parameters and evaluation evidence.
3. Describe one failure case and how you would detect it.

## Summary

- Catastrophic forgetting is degradation of previously learned capabilities when new training updates strongly overwrite representations useful for earlier tasks.
- A domain-tuned model becomes worse at general instructions outside its new training set.
