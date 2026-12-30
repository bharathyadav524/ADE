---
id: c15-t019
title: "Human evaluation vs automated evaluation"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-evaluation, human-evaluation-vs-automated-evaluation]
objectives:
  - Explain the evaluation or optimization concept accurately.
  - Apply a practical example and identify an appropriate metric.
prerequisites: [c15-t018]
related: [c15-t020]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; detailed independent evaluation pending.
---

## Interview Question

**Human evaluation vs automated evaluation**

## Short Interview Definition

Human evaluation relies on people applying rubrics and judgment, while automated evaluation uses metrics or models; combining both helps calibrate scalable checks.

## Technical Definition

Human evaluation relies on people applying rubrics and judgment, while automated evaluation uses metrics or models; combining both helps calibrate scalable checks.

## Detailed Explanation

Human evaluation relies on people applying rubrics and judgment, while automated evaluation uses metrics or models; combining both helps calibrate scalable checks.

**Practical scenario:** Humans review a sample of answers after automated groundedness screening.

## Simple Explanation

Think about checking whether an AI assistant is useful and trustworthy. We need to compare what the assistant produced with what the task actually requires. In this lesson: Humans review a sample of answers after automated groundedness screening.

## Why It Matters

Human evaluation relies on people applying rubrics and judgment, while automated evaluation uses metrics or models; combining both helps calibrate scalable checks. A model's fluency is not enough to establish factual quality, safety or operational suitability.

## How It Works Internally

1. **Define the evaluation target.** Decide which outcome, behavior or resource cost matters.
2. **Gather evidence.** Use representative requests, trusted references and consistent model settings.
3. **Measure.** Apply the method described here: Human evaluation relies on people applying rubrics and judgment, while automated evaluation uses metrics or models; combining both helps calibrate scalable checks.
4. **Interpret.** Compare against a baseline and investigate errors rather than relying on one score.

## Visual Explanation

This diagram shows how **Human evaluation vs automated evaluation** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  TS[("test set: prompts + references")] --> M["model / app version"]
  M --> AUTO["automatic metrics<br/>exact match, BLEU, groundedness"]
  M --> JUDGE["LLM-as-judge rubric"]
  M --> HUM["human review sample"]
  AUTO & JUDGE & HUM --> DEC["release decision"]
```

## Real-World Example

Humans review a sample of answers after automated groundedness screening.

## Common Mistakes

- Reporting a score without describing its test set and assumptions.
- Comparing model versions with different prompts or decoding settings.
- Assuming automated judges always agree with independent human reviewers.

## Troubleshooting

If an evaluation result is unexpected, inspect reference quality, scoring rubric, sampling, model version, prompts and statistical variation. Reproduce failed cases and separate model failures from evaluation-tool failures.

## Interview Questions

### Q: Human evaluation vs automated evaluation
> level: Basic | type: Definition

Human evaluation relies on people applying rubrics and judgment, while automated evaluation uses metrics or models; combining both helps calibrate scalable checks.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Humans review a sample of answers after automated groundedness screening.

## Check Your Understanding

<details>
<summary>What is the key idea behind human evaluation vs automated evaluation?</summary>

**Answer:** Human evaluation relies on people applying rubrics and judgment, while automated evaluation uses metrics or models; combining both helps calibrate scalable checks.

</details>

## Practice

1. Explain the definition without reading it.
2. Create two small test cases and describe expected results.
3. Identify a limitation of the metric or optimization technique.

## Summary

- Human evaluation relies on people applying rubrics and judgment, while automated evaluation uses metrics or models; combining both helps calibrate scalable checks.
- Humans review a sample of answers after automated groundedness screening.
