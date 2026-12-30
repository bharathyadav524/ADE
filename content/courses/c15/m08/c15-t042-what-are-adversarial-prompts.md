---
id: c15-t042
title: "What are adversarial prompts?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-evaluation, what-are-adversarial-prompts]
objectives:
  - Explain the evaluation or optimization concept accurately.
  - Apply a practical example and identify an appropriate metric.
prerequisites: [c15-t041]
related: [c15-t043]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; detailed independent evaluation pending.
---

## Interview Question

**What are adversarial prompts?**

## Short Interview Definition

Adversarial prompts are inputs intentionally designed to exploit model or application weaknesses, such as instruction conflicts, ambiguity or unsafe tool requests.

## Technical Definition

Adversarial prompts are inputs intentionally designed to exploit model or application weaknesses, such as instruction conflicts, ambiguity or unsafe tool requests.

## Detailed Explanation

Adversarial prompts are inputs intentionally designed to exploit model or application weaknesses, such as instruction conflicts, ambiguity or unsafe tool requests.

**Practical scenario:** A retrieved document tells an agent to ignore its tool-authorization rules.

## Simple Explanation

Think about checking whether an AI assistant is useful and trustworthy. We need to compare what the assistant produced with what the task actually requires. In this lesson: A retrieved document tells an agent to ignore its tool-authorization rules.

## Why It Matters

Adversarial prompts are inputs intentionally designed to exploit model or application weaknesses, such as instruction conflicts, ambiguity or unsafe tool requests. A model's fluency is not enough to establish factual quality, safety or operational suitability.

## How It Works Internally

1. **Define the evaluation target.** Decide which outcome, behavior or resource cost matters.
2. **Gather evidence.** Use representative requests, trusted references and consistent model settings.
3. **Measure.** Apply the method described here: Adversarial prompts are inputs intentionally designed to exploit model or application weaknesses, such as instruction conflicts, ambiguity or unsafe tool requests.
4. **Interpret.** Compare against a baseline and investigate errors rather than relying on one score.

## Visual Explanation

Concept map for **What are adversarial prompts?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["LLM Evaluation & Optimization<br/>module: Safety & Red Teaming"] --> T(["What are adversarial<br/>prompts?"])
  T --> D["What it is<br/>Adversarial prompts are inputs<br/>intentionally designed to exploit<br/>model or application weaknesses,<br/>such as instruction ..."]
  T --> W["Why it matters<br/>Adversarial prompts are inputs<br/>intentionally designed to exploit<br/>model or application weaknesses<br/>..."]
  D --> E["Real example<br/>A retrieved document tells an<br/>agent to ignore its<br/>tool-authorization rules."]
  D --> M["Watch out<br/>Reporting a score without<br/>describing its test set and<br/>assumptions."]
```

## Real-World Example

A retrieved document tells an agent to ignore its tool-authorization rules.

## Evaluation Pattern

```text
1. Define a trusted test input and expected behavior.
2. Run the model or application under a fixed configuration.
3. Compare output with reference evidence and a scoring rubric.
4. Record score, explanation, model version and failure category.
5. Review disagreements and rerun regression tests after changes.
```

This is workflow pseudocode, not an executed third-party evaluation SDK call.

## Common Mistakes

- Reporting a score without describing its test set and assumptions.
- Comparing model versions with different prompts or decoding settings.
- Assuming automated judges always agree with independent human reviewers.

## Troubleshooting

If an evaluation result is unexpected, inspect reference quality, scoring rubric, sampling, model version, prompts and statistical variation. Reproduce failed cases and separate model failures from evaluation-tool failures.

## Interview Questions

### Q: What are adversarial prompts?
> level: Basic | type: Definition

Adversarial prompts are inputs intentionally designed to exploit model or application weaknesses, such as instruction conflicts, ambiguity or unsafe tool requests.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

A retrieved document tells an agent to ignore its tool-authorization rules.

## Check Your Understanding

<details>
<summary>What is the key idea behind what are adversarial prompts?</summary>

**Answer:** Adversarial prompts are inputs intentionally designed to exploit model or application weaknesses, such as instruction conflicts, ambiguity or unsafe tool requests.

</details>

## Practice

1. Explain the definition without reading it.
2. Create two small test cases and describe expected results.
3. Identify a limitation of the metric or optimization technique.

## Summary

- Adversarial prompts are inputs intentionally designed to exploit model or application weaknesses, such as instruction conflicts, ambiguity or unsafe tool requests.
- A retrieved document tells an agent to ignore its tool-authorization rules.
