---
id: c14-t029
title: "What is a reward model?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-fine-tuning, what-is-a-reward-model]
objectives:
  - Give a short accurate interview definition.
  - Explain the adaptation mechanism and practical example.
prerequisites: [c14-t028]
related: [c14-t030]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft pending technical and visual approval.
---

## Interview Question

**What is a reward model?**

## Short Interview Definition

A reward model predicts a scalar preference or quality score for candidate outputs based on preference-labeled examples; it is a proxy for desired behavior, not a guarantee of correctness.

## Technical Definition

A reward model predicts a scalar preference or quality score for candidate outputs based on preference-labeled examples; it is a proxy for desired behavior, not a guarantee of correctness.

## Detailed Textbook Explanation

A reward model predicts a scalar preference or quality score for candidate outputs based on preference-labeled examples; it is a proxy for desired behavior, not a guarantee of correctness.

**Worked situation:** Score two proposed incident summaries based on reviewer preferences.

## Simple Explanation

A pretrained model already knows general patterns. This topic describes how we prepare examples, change selected model parameters or measure whether adaptation actually helped. For example: Score two proposed incident summaries based on reviewer preferences.

## Why It Matters

A reward model predicts a scalar preference or quality score for candidate outputs based on preference-labeled examples; it is a proxy for desired behavior, not a guarantee of correctness. The engineering decision must balance data quality, generalization, cost and safe deployment.

## How It Works Internally

1. **Define the goal.** Specify the desired model behavior and a baseline for comparison.
2. **Prepare the input.** Use representative training examples and separate evaluation data.
3. **Apply the technique.** A reward model predicts a scalar preference or quality score for candidate outputs based on preference-labeled examples; it is a proxy for desired behavior, not a guarantee of correctness.
4. **Evaluate and deploy.** Compare against the base model and monitor safety, latency and regression cases.

## Visual Explanation

This diagram shows how **What is a reward model?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  P["prompt"] --> C["chosen answer"]
  P --> R["rejected answer"]
  C & R --> DPO["DPO loss: raise chosen likelihood,<br/>lower rejected"]
  DPO --> M["aligned model"]
```

## Real-World Example

Score two proposed incident summaries based on reviewer preferences.

## Common Mistakes

- Assuming fine-tuning is a substitute for retrieving frequently changing facts.
- Mixing test examples into training or hyperparameter selection.
- Claiming a model improved without comparing it to the base model on identical held-out tasks.

## Troubleshooting

If fine-tuning results are poor, inspect data quality, label consistency, learning rate, adapter configuration, training and validation curves, tokenizer compatibility and deployment settings. Reproduce the failure on a small controlled test set.

## Interview Questions

### Q: What is a reward model?
> level: Basic | type: Definition

A reward model predicts a scalar preference or quality score for candidate outputs based on preference-labeled examples; it is a proxy for desired behavior, not a guarantee of correctness.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Score two proposed incident summaries based on reviewer preferences.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is a reward model?</summary>

**Answer:** A reward model predicts a scalar preference or quality score for candidate outputs based on preference-labeled examples; it is a proxy for desired behavior, not a guarantee of correctness.

</details>

## Practice

1. Explain the definition in two sentences.
2. Identify the training inputs, updated parameters and evaluation evidence.
3. Describe one failure case and how you would detect it.

## Summary

- A reward model predicts a scalar preference or quality score for candidate outputs based on preference-labeled examples; it is a proxy for desired behavior, not a guarantee of correctness.
- Score two proposed incident summaries based on reviewer preferences.
