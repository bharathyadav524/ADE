---
id: c15-t025
title: "What is MMLU?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-evaluation, what-is-mmlu]
objectives:
  - Explain the evaluation or optimization concept accurately.
  - Apply a practical example and identify an appropriate metric.
prerequisites: [c15-t024]
related: [c15-t026]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; detailed independent evaluation pending.
---

## Interview Question

**What is MMLU?**

## Short Interview Definition

MMLU is a multiple-choice benchmark spanning many academic and professional subjects, measuring broad question-answering performance within its dataset.

## Technical Definition

MMLU is a multiple-choice benchmark spanning many academic and professional subjects, measuring broad question-answering performance within its dataset.

## Detailed Explanation

MMLU is a multiple-choice benchmark spanning many academic and professional subjects, measuring broad question-answering performance within its dataset.

**Practical scenario:** A model answers a collection of subject-area multiple-choice questions.

## Simple Explanation

Think about checking whether an AI assistant is useful and trustworthy. We need to compare what the assistant produced with what the task actually requires. In this lesson: A model answers a collection of subject-area multiple-choice questions.

## Why It Matters

MMLU is a multiple-choice benchmark spanning many academic and professional subjects, measuring broad question-answering performance within its dataset. A model's fluency is not enough to establish factual quality, safety or operational suitability.

## How It Works Internally

1. **Define the evaluation target.** Decide which outcome, behavior or resource cost matters.
2. **Gather evidence.** Use representative requests, trusted references and consistent model settings.
3. **Measure.** Apply the method described here: MMLU is a multiple-choice benchmark spanning many academic and professional subjects, measuring broad question-answering performance within its dataset.
4. **Interpret.** Compare against a baseline and investigate errors rather than relying on one score.

## Visual Explanation

This diagram shows how **What is MMLU?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  B["benchmark questions"] --> M1["model A"] --> S1["score 71%"]
  B --> M2["model B"] --> S2["score 78%"]
  S1 & S2 --> W["also test on YOUR task data before choosing"]
```

## Real-World Example

A model answers a collection of subject-area multiple-choice questions.

## Common Mistakes

- Reporting a score without describing its test set and assumptions.
- Comparing model versions with different prompts or decoding settings.
- Assuming automated judges always agree with independent human reviewers.

## Troubleshooting

If an evaluation result is unexpected, inspect reference quality, scoring rubric, sampling, model version, prompts and statistical variation. Reproduce failed cases and separate model failures from evaluation-tool failures.

## Interview Questions

### Q: What is MMLU?
> level: Basic | type: Definition

MMLU is a multiple-choice benchmark spanning many academic and professional subjects, measuring broad question-answering performance within its dataset.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

A model answers a collection of subject-area multiple-choice questions.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is mmlu?</summary>

**Answer:** MMLU is a multiple-choice benchmark spanning many academic and professional subjects, measuring broad question-answering performance within its dataset.

</details>

## Practice

1. Explain the definition without reading it.
2. Create two small test cases and describe expected results.
3. Identify a limitation of the metric or optimization technique.

## Summary

- MMLU is a multiple-choice benchmark spanning many academic and professional subjects, measuring broad question-answering performance within its dataset.
- A model answers a collection of subject-area multiple-choice questions.
