---
id: c15-t017
title: "What is pairwise comparison?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-evaluation, what-is-pairwise-comparison]
objectives:
  - Explain the evaluation or optimization concept accurately.
  - Apply a practical example and identify an appropriate metric.
prerequisites: [c15-t016]
related: [c15-t018]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; detailed independent evaluation pending.
---

## Interview Question

**What is pairwise comparison?**

## Short Interview Definition

Pairwise comparison evaluates two candidate outputs against the same input using a preference rubric, often reducing difficulty relative to assigning absolute scores.

## Technical Definition

Pairwise comparison evaluates two candidate outputs against the same input using a preference rubric, often reducing difficulty relative to assigning absolute scores.

## Detailed Explanation

Pairwise comparison evaluates two candidate outputs against the same input using a preference rubric, often reducing difficulty relative to assigning absolute scores.

**Practical scenario:** Compare summary A and summary B for factual coverage and clarity.

## Simple Explanation

Think about checking whether an AI assistant is useful and trustworthy. We need to compare what the assistant produced with what the task actually requires. In this lesson: Compare summary A and summary B for factual coverage and clarity.

## Why It Matters

Pairwise comparison evaluates two candidate outputs against the same input using a preference rubric, often reducing difficulty relative to assigning absolute scores. A model's fluency is not enough to establish factual quality, safety or operational suitability.

## How It Works Internally

1. **Define the evaluation target.** Decide which outcome, behavior or resource cost matters.
2. **Gather evidence.** Use representative requests, trusted references and consistent model settings.
3. **Measure.** Apply the method described here: Pairwise comparison evaluates two candidate outputs against the same input using a preference rubric, often reducing difficulty relative to assigning absolute scores.
4. **Interpret.** Compare against a baseline and investigate errors rather than relying on one score.

## Visual Explanation

Concept map for **What is pairwise comparison?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["LLM Evaluation & Optimization<br/>module: LLM-as-a-Judge"] --> T(["What is pairwise comparison?"])
  T --> D["What it is<br/>Pairwise comparison evaluates two<br/>candidate outputs against the same<br/>input using a preference rubric,<br/>often reducing ..."]
  T --> W["Why it matters<br/>Pairwise comparison evaluates two<br/>candidate outputs against the same<br/>input using a preference ..."]
  D --> E["Real example<br/>Compare summary A and summary B<br/>for factual coverage and clarity."]
  D --> M["Watch out<br/>Reporting a score without<br/>describing its test set and<br/>assumptions."]
```

## Real-World Example

Compare summary A and summary B for factual coverage and clarity.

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

### Q: What is pairwise comparison?
> level: Basic | type: Definition

Pairwise comparison evaluates two candidate outputs against the same input using a preference rubric, often reducing difficulty relative to assigning absolute scores.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Compare summary A and summary B for factual coverage and clarity.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is pairwise comparison?</summary>

**Answer:** Pairwise comparison evaluates two candidate outputs against the same input using a preference rubric, often reducing difficulty relative to assigning absolute scores.

</details>

## Practice

1. Explain the definition without reading it.
2. Create two small test cases and describe expected results.
3. Identify a limitation of the metric or optimization technique.

## Summary

- Pairwise comparison evaluates two candidate outputs against the same input using a preference rubric, often reducing difficulty relative to assigning absolute scores.
- Compare summary A and summary B for factual coverage and clarity.
