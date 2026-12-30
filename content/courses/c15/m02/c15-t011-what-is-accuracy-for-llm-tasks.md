---
id: c15-t011
title: "What is accuracy for LLM tasks?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-evaluation, what-is-accuracy-for-llm-tasks]
objectives:
  - Explain the evaluation or optimization concept accurately.
  - Apply a practical example and identify an appropriate metric.
prerequisites: [c15-t010]
related: [c15-t012]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; detailed independent evaluation pending.
---

## Interview Question

**What is accuracy for LLM tasks?**

## Short Interview Definition

Accuracy is the fraction of correct outputs for tasks with discrete labels or objectively scorable answers; it is not a universal measure for open-ended generation.

## Technical Definition

Accuracy is the fraction of correct outputs for tasks with discrete labels or objectively scorable answers; it is not a universal measure for open-ended generation.

## Detailed Explanation

Accuracy is the fraction of correct outputs for tasks with discrete labels or objectively scorable answers; it is not a universal measure for open-ended generation.

**Practical scenario:** A ticket classifier gets 85 correct labels out of 100, giving 85% accuracy.

## Simple Explanation

Think about checking whether an AI assistant is useful and trustworthy. We need to compare what the assistant produced with what the task actually requires. In this lesson: A ticket classifier gets 85 correct labels out of 100, giving 85% accuracy.

## Why It Matters

Accuracy is the fraction of correct outputs for tasks with discrete labels or objectively scorable answers; it is not a universal measure for open-ended generation. A model's fluency is not enough to establish factual quality, safety or operational suitability.

## How It Works Internally

1. **Define the evaluation target.** Decide which outcome, behavior or resource cost matters.
2. **Gather evidence.** Use representative requests, trusted references and consistent model settings.
3. **Measure.** Apply the method described here: Accuracy is the fraction of correct outputs for tasks with discrete labels or objectively scorable answers; it is not a universal measure for open-ended generation.
4. **Interpret.** Compare against a baseline and investigate errors rather than relying on one score.

## Visual Explanation

Concept map for **What is accuracy for LLM tasks?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["LLM Evaluation & Optimization<br/>module: Metrics"] --> T(["What is accuracy for LLM<br/>tasks?"])
  T --> D["What it is<br/>Accuracy is the fraction of<br/>correct outputs for tasks with<br/>discrete labels or objectively<br/>scorable answers, it is not a ..."]
  T --> W["Why it matters<br/>Accuracy is the fraction of<br/>correct outputs for tasks with<br/>discrete labels or objectively<br/>scorable ..."]
  D --> E["Real example<br/>A ticket classifier gets 85<br/>correct labels out of 100, giving<br/>85% accuracy."]
  D --> M["Watch out<br/>Reporting a score without<br/>describing its test set and<br/>assumptions."]
```

## Real-World Example

A ticket classifier gets 85 correct labels out of 100, giving 85% accuracy.

## Practical Implementation

```python
print(85/100)
```

## Expected Output

```text
0.85
```

This numerical example was executed locally. It is not a live LLM evaluation.

## Common Mistakes

- Reporting a score without describing its test set and assumptions.
- Comparing model versions with different prompts or decoding settings.
- Assuming automated judges always agree with independent human reviewers.

## Troubleshooting

If an evaluation result is unexpected, inspect reference quality, scoring rubric, sampling, model version, prompts and statistical variation. Reproduce failed cases and separate model failures from evaluation-tool failures.

## Interview Questions

### Q: What is accuracy for LLM tasks?
> level: Basic | type: Definition

Accuracy is the fraction of correct outputs for tasks with discrete labels or objectively scorable answers; it is not a universal measure for open-ended generation.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

A ticket classifier gets 85 correct labels out of 100, giving 85% accuracy.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is accuracy for llm tasks?</summary>

**Answer:** Accuracy is the fraction of correct outputs for tasks with discrete labels or objectively scorable answers; it is not a universal measure for open-ended generation.

</details>

## Practice

1. Explain the definition without reading it.
2. Create two small test cases and describe expected results.
3. Identify a limitation of the metric or optimization technique.

## Summary

- Accuracy is the fraction of correct outputs for tasks with discrete labels or objectively scorable answers; it is not a universal measure for open-ended generation.
- A ticket classifier gets 85 correct labels out of 100, giving 85% accuracy.
