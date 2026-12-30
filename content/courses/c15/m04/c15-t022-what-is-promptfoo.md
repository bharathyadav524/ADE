---
id: c15-t022
title: "What is Promptfoo?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-evaluation, what-is-promptfoo]
objectives:
  - Explain the evaluation or optimization concept accurately.
  - Apply a practical example and identify an appropriate metric.
prerequisites: [c15-t021]
related: [c15-t023]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; detailed independent evaluation pending.
---

## Interview Question

**What is Promptfoo?**

## Short Interview Definition

Promptfoo is a testing and evaluation tool for comparing prompts, models and assertions across test cases, including adversarial and regression scenarios.

## Technical Definition

Promptfoo is a testing and evaluation tool for comparing prompts, models and assertions across test cases, including adversarial and regression scenarios.

## Detailed Explanation

Promptfoo is a testing and evaluation tool for comparing prompts, models and assertions across test cases, including adversarial and regression scenarios.

**Practical scenario:** Run the same ticket prompt against two model configurations.

## Simple Explanation

Think about checking whether an AI assistant is useful and trustworthy. We need to compare what the assistant produced with what the task actually requires. In this lesson: Run the same ticket prompt against two model configurations.

## Why It Matters

Promptfoo is a testing and evaluation tool for comparing prompts, models and assertions across test cases, including adversarial and regression scenarios. A model's fluency is not enough to establish factual quality, safety or operational suitability.

## How It Works Internally

1. **Define the evaluation target.** Decide which outcome, behavior or resource cost matters.
2. **Gather evidence.** Use representative requests, trusted references and consistent model settings.
3. **Measure.** Apply the method described here: Promptfoo is a testing and evaluation tool for comparing prompts, models and assertions across test cases, including adversarial and regression scenarios.
4. **Interpret.** Compare against a baseline and investigate errors rather than relying on one score.

## Visual Explanation

Concept map for **What is Promptfoo?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["LLM Evaluation & Optimization<br/>module: Evaluation Tools"] --> T(["What is Promptfoo?"])
  T --> D["What it is<br/>Promptfoo is a testing and<br/>evaluation tool for comparing<br/>prompts, models and assertions<br/>across test cases, including ..."]
  T --> W["Why it matters<br/>Promptfoo is a testing and<br/>evaluation tool for comparing<br/>prompts, models and assertions<br/>across test ..."]
  D --> E["Real example<br/>Run the same ticket prompt against<br/>two model configurations."]
  D --> M["Watch out<br/>Reporting a score without<br/>describing its test set and<br/>assumptions."]
```

## Real-World Example

Run the same ticket prompt against two model configurations.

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

### Q: What is Promptfoo?
> level: Basic | type: Definition

Promptfoo is a testing and evaluation tool for comparing prompts, models and assertions across test cases, including adversarial and regression scenarios.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Run the same ticket prompt against two model configurations.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is promptfoo?</summary>

**Answer:** Promptfoo is a testing and evaluation tool for comparing prompts, models and assertions across test cases, including adversarial and regression scenarios.

</details>

## Practice

1. Explain the definition without reading it.
2. Create two small test cases and describe expected results.
3. Identify a limitation of the metric or optimization technique.

## Summary

- Promptfoo is a testing and evaluation tool for comparing prompts, models and assertions across test cases, including adversarial and regression scenarios.
- Run the same ticket prompt against two model configurations.
