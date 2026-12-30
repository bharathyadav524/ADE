---
id: c15-t013
title: "What is relevance?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-evaluation, what-is-relevance]
objectives:
  - Explain the evaluation or optimization concept accurately.
  - Apply a practical example and identify an appropriate metric.
prerequisites: [c15-t012]
related: [c15-t014]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; detailed independent evaluation pending.
---

## Interview Question

**What is relevance?**

## Short Interview Definition

Relevance measures how well a response addresses the user's request or how well retrieved material matches a query, independent of whether every claim is true.

## Technical Definition

Relevance measures how well a response addresses the user's request or how well retrieved material matches a query, independent of whether every claim is true.

## Detailed Explanation

Relevance measures how well a response addresses the user's request or how well retrieved material matches a query, independent of whether every claim is true.

**Practical scenario:** An accurate explanation of networking is irrelevant to a question about payroll policy.

## Simple Explanation

Think about checking whether an AI assistant is useful and trustworthy. We need to compare what the assistant produced with what the task actually requires. In this lesson: An accurate explanation of networking is irrelevant to a question about payroll policy.

## Why It Matters

Relevance measures how well a response addresses the user's request or how well retrieved material matches a query, independent of whether every claim is true. A model's fluency is not enough to establish factual quality, safety or operational suitability.

## How It Works Internally

1. **Define the evaluation target.** Decide which outcome, behavior or resource cost matters.
2. **Gather evidence.** Use representative requests, trusted references and consistent model settings.
3. **Measure.** Apply the method described here: Relevance measures how well a response addresses the user's request or how well retrieved material matches a query, independent of whether every claim is true.
4. **Interpret.** Compare against a baseline and investigate errors rather than relying on one score.

## Visual Explanation

Concept map for **What is relevance?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["LLM Evaluation & Optimization<br/>module: Metrics"] --> T(["What is relevance?"])
  T --> D["What it is<br/>Relevance measures how well a<br/>response addresses the user's<br/>request or how well retrieved<br/>material matches a query ..."]
  T --> W["Why it matters<br/>Relevance measures how well a<br/>response addresses the user's<br/>request or how well retrieved<br/>material ..."]
  D --> E["Real example<br/>An accurate explanation of<br/>networking is irrelevant to a<br/>question about payroll policy."]
  D --> M["Watch out<br/>Reporting a score without<br/>describing its test set and<br/>assumptions."]
```

## Real-World Example

An accurate explanation of networking is irrelevant to a question about payroll policy.

## Common Mistakes

- Reporting a score without describing its test set and assumptions.
- Comparing model versions with different prompts or decoding settings.
- Assuming automated judges always agree with independent human reviewers.

## Troubleshooting

If an evaluation result is unexpected, inspect reference quality, scoring rubric, sampling, model version, prompts and statistical variation. Reproduce failed cases and separate model failures from evaluation-tool failures.

## Interview Questions

### Q: What is relevance?
> level: Basic | type: Definition

Relevance measures how well a response addresses the user's request or how well retrieved material matches a query, independent of whether every claim is true.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

An accurate explanation of networking is irrelevant to a question about payroll policy.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is relevance?</summary>

**Answer:** Relevance measures how well a response addresses the user's request or how well retrieved material matches a query, independent of whether every claim is true.

</details>

## Practice

1. Explain the definition without reading it.
2. Create two small test cases and describe expected results.
3. Identify a limitation of the metric or optimization technique.

## Summary

- Relevance measures how well a response addresses the user's request or how well retrieved material matches a query, independent of whether every claim is true.
- An accurate explanation of networking is irrelevant to a question about payroll policy.
