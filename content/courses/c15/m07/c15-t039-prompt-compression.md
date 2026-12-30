---
id: c15-t039
title: "Prompt compression"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-evaluation, prompt-compression]
objectives:
  - Explain the evaluation or optimization concept accurately.
  - Apply a practical example and identify an appropriate metric.
prerequisites: [c15-t038]
related: [c15-t040]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; detailed independent evaluation pending.
---

## Interview Question

**Prompt compression**

## Short Interview Definition

Prompt compression shortens instructions or supporting context while attempting to preserve information required for correct answers; compression can remove critical evidence.

## Technical Definition

Prompt compression shortens instructions or supporting context while attempting to preserve information required for correct answers; compression can remove critical evidence.

## Detailed Explanation

Prompt compression shortens instructions or supporting context while attempting to preserve information required for correct answers; compression can remove critical evidence.

**Practical scenario:** Replace repetitive policy boilerplate with a verified concise summary.

## Simple Explanation

Think about checking whether an AI assistant is useful and trustworthy. We need to compare what the assistant produced with what the task actually requires. In this lesson: Replace repetitive policy boilerplate with a verified concise summary.

## Why It Matters

Prompt compression shortens instructions or supporting context while attempting to preserve information required for correct answers; compression can remove critical evidence. A model's fluency is not enough to establish factual quality, safety or operational suitability.

## How It Works Internally

1. **Define the evaluation target.** Decide which outcome, behavior or resource cost matters.
2. **Gather evidence.** Use representative requests, trusted references and consistent model settings.
3. **Measure.** Apply the method described here: Prompt compression shortens instructions or supporting context while attempting to preserve information required for correct answers; compression can remove critical evidence.
4. **Interpret.** Compare against a baseline and investigate errors rather than relying on one score.

## Visual Explanation

Concept map for **Prompt compression**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["LLM Evaluation & Optimization<br/>module: Cost Optimization"] --> T(["Prompt compression"])
  T --> D["What it is<br/>Prompt compression shortens<br/>instructions or supporting context<br/>while attempting to preserve<br/>information required for ..."]
  T --> W["Why it matters<br/>Prompt compression shortens<br/>instructions or supporting context<br/>while attempting to preserve ..."]
  D --> E["Real example<br/>Replace repetitive policy<br/>boilerplate with a verified<br/>concise summary."]
  D --> M["Watch out<br/>Reporting a score without<br/>describing its test set and<br/>assumptions."]
```

## Real-World Example

Replace repetitive policy boilerplate with a verified concise summary.

## Common Mistakes

- Reporting a score without describing its test set and assumptions.
- Comparing model versions with different prompts or decoding settings.
- Assuming automated judges always agree with independent human reviewers.

## Troubleshooting

If an evaluation result is unexpected, inspect reference quality, scoring rubric, sampling, model version, prompts and statistical variation. Reproduce failed cases and separate model failures from evaluation-tool failures.

## Interview Questions

### Q: Prompt compression
> level: Basic | type: Definition

Prompt compression shortens instructions or supporting context while attempting to preserve information required for correct answers; compression can remove critical evidence.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Replace repetitive policy boilerplate with a verified concise summary.

## Check Your Understanding

<details>
<summary>What is the key idea behind prompt compression?</summary>

**Answer:** Prompt compression shortens instructions or supporting context while attempting to preserve information required for correct answers; compression can remove critical evidence.

</details>

## Practice

1. Explain the definition without reading it.
2. Create two small test cases and describe expected results.
3. Identify a limitation of the metric or optimization technique.

## Summary

- Prompt compression shortens instructions or supporting context while attempting to preserve information required for correct answers; compression can remove critical evidence.
- Replace repetitive policy boilerplate with a verified concise summary.
