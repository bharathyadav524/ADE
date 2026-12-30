---
id: c15-t001
title: "What is LLM evaluation?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-evaluation, what-is-llm-evaluation]
objectives:
  - Explain the evaluation or optimization concept accurately.
  - Apply a practical example and identify an appropriate metric.
prerequisites: []
related: [c15-t002]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; detailed independent evaluation pending.
---

## Interview Question

**What is LLM evaluation?**

## Short Interview Definition

LLM evaluation is the systematic measurement of model or application outputs against defined requirements for correctness, relevance, safety, latency and cost.

## Technical Definition

LLM evaluation is the systematic measurement of model or application outputs against defined requirements for correctness, relevance, safety, latency and cost.

## Detailed Explanation

LLM evaluation is the systematic measurement of model or application outputs against defined requirements for correctness, relevance, safety, latency and cost.

**Practical scenario:** Evaluate 100 support questions using reference answers and source documents.

## Simple Explanation

Think about checking whether an AI assistant is useful and trustworthy. We need to compare what the assistant produced with what the task actually requires. In this lesson: Evaluate 100 support questions using reference answers and source documents.

## Why It Matters

LLM evaluation is the systematic measurement of model or application outputs against defined requirements for correctness, relevance, safety, latency and cost. A model's fluency is not enough to establish factual quality, safety or operational suitability.

## How It Works Internally

1. **Define the evaluation target.** Decide which outcome, behavior or resource cost matters.
2. **Gather evidence.** Use representative requests, trusted references and consistent model settings.
3. **Measure.** Apply the method described here: LLM evaluation is the systematic measurement of model or application outputs against defined requirements for correctness, relevance, safety, latency and cost.
4. **Interpret.** Compare against a baseline and investigate errors rather than relying on one score.

## Visual Explanation

This diagram shows how **What is LLM evaluation?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  TS[("test set: prompts + references")] --> M["model / app version"]
  M --> AUTO["automatic metrics<br/>exact match, BLEU, groundedness"]
  M --> JUDGE["LLM-as-judge rubric"]
  M --> HUM["human review sample"]
  AUTO & JUDGE & HUM --> DEC["release decision"]
```

## Real-World Example

Evaluate 100 support questions using reference answers and source documents.

## Common Mistakes

- Reporting a score without describing its test set and assumptions.
- Comparing model versions with different prompts or decoding settings.
- Assuming automated judges always agree with independent human reviewers.

## Troubleshooting

If an evaluation result is unexpected, inspect reference quality, scoring rubric, sampling, model version, prompts and statistical variation. Reproduce failed cases and separate model failures from evaluation-tool failures.

## Interview Questions

### Q: What is LLM evaluation?
> level: Basic | type: Definition

LLM evaluation is the systematic measurement of model or application outputs against defined requirements for correctness, relevance, safety, latency and cost.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Evaluate 100 support questions using reference answers and source documents.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is llm evaluation?</summary>

**Answer:** LLM evaluation is the systematic measurement of model or application outputs against defined requirements for correctness, relevance, safety, latency and cost.

</details>

## Practice

1. Explain the definition without reading it.
2. Create two small test cases and describe expected results.
3. Identify a limitation of the metric or optimization technique.

## Summary

- LLM evaluation is the systematic measurement of model or application outputs against defined requirements for correctness, relevance, safety, latency and cost.
- Evaluate 100 support questions using reference answers and source documents.
