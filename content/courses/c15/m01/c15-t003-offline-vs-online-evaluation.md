---
id: c15-t003
title: "Offline vs online evaluation"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-evaluation, offline-vs-online-evaluation]
objectives:
  - Explain the evaluation or optimization concept accurately.
  - Apply a practical example and identify an appropriate metric.
prerequisites: [c15-t002]
related: [c15-t004]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; detailed independent evaluation pending.
---

## Interview Question

**Offline vs online evaluation**

## Short Interview Definition

Offline evaluation runs fixed test cases before release, while online evaluation measures live behavior through monitoring, experiments and user feedback under production conditions.

## Technical Definition

Offline evaluation runs fixed test cases before release, while online evaluation measures live behavior through monitoring, experiments and user feedback under production conditions.

## Detailed Explanation

Offline evaluation runs fixed test cases before release, while online evaluation measures live behavior through monitoring, experiments and user feedback under production conditions.

**Practical scenario:** Run a 100-question test set before release, then monitor actual support answers.

## Simple Explanation

Think about checking whether an AI assistant is useful and trustworthy. We need to compare what the assistant produced with what the task actually requires. In this lesson: Run a 100-question test set before release, then monitor actual support answers.

## Why It Matters

Offline evaluation runs fixed test cases before release, while online evaluation measures live behavior through monitoring, experiments and user feedback under production conditions. A model's fluency is not enough to establish factual quality, safety or operational suitability.

## How It Works Internally

1. **Define the evaluation target.** Decide which outcome, behavior or resource cost matters.
2. **Gather evidence.** Use representative requests, trusted references and consistent model settings.
3. **Measure.** Apply the method described here: Offline evaluation runs fixed test cases before release, while online evaluation measures live behavior through monitoring, experiments and user feedback under production conditions.
4. **Interpret.** Compare against a baseline and investigate errors rather than relying on one score.

## Visual Explanation

Concept map for **Offline vs online evaluation**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["LLM Evaluation & Optimization<br/>module: Evaluation Fundamentals"] --> T(["Offline vs online evaluation"])
  T --> A["Offline"]
  T --> B["online evaluation"]
  T --> D["What it is<br/>Offline evaluation runs fixed test<br/>cases before release, while online<br/>evaluation measures live behavior<br/>through ..."]
  T --> W["Why it matters<br/>Offline evaluation runs fixed test<br/>cases before release, while online<br/>evaluation measures live ..."]
  D --> E["Real example<br/>Run a 100-question test set before<br/>release, then monitor actual<br/>support answers."]
  D --> M["Watch out<br/>Reporting a score without<br/>describing its test set and<br/>assumptions."]
```

## Real-World Example

Run a 100-question test set before release, then monitor actual support answers.

## Common Mistakes

- Reporting a score without describing its test set and assumptions.
- Comparing model versions with different prompts or decoding settings.
- Assuming automated judges always agree with independent human reviewers.

## Troubleshooting

If an evaluation result is unexpected, inspect reference quality, scoring rubric, sampling, model version, prompts and statistical variation. Reproduce failed cases and separate model failures from evaluation-tool failures.

## Interview Questions

### Q: Offline vs online evaluation
> level: Basic | type: Definition

Offline evaluation runs fixed test cases before release, while online evaluation measures live behavior through monitoring, experiments and user feedback under production conditions.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Run a 100-question test set before release, then monitor actual support answers.

## Check Your Understanding

<details>
<summary>What is the key idea behind offline vs online evaluation?</summary>

**Answer:** Offline evaluation runs fixed test cases before release, while online evaluation measures live behavior through monitoring, experiments and user feedback under production conditions.

</details>

## Practice

1. Explain the definition without reading it.
2. Create two small test cases and describe expected results.
3. Identify a limitation of the metric or optimization technique.

## Summary

- Offline evaluation runs fixed test cases before release, while online evaluation measures live behavior through monitoring, experiments and user feedback under production conditions.
- Run a 100-question test set before release, then monitor actual support answers.
