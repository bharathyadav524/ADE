---
id: c15-t035
title: "What is streaming?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-evaluation, what-is-streaming]
objectives:
  - Explain the evaluation or optimization concept accurately.
  - Apply a practical example and identify an appropriate metric.
prerequisites: [c15-t034]
related: [c15-t036]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; detailed independent evaluation pending.
---

## Interview Question

**What is streaming?**

## Short Interview Definition

Streaming transmits generated output incrementally instead of waiting for full completion, improving perceived responsiveness without necessarily reducing total compute.

## Technical Definition

Streaming transmits generated output incrementally instead of waiting for full completion, improving perceived responsiveness without necessarily reducing total compute.

## Detailed Explanation

Streaming transmits generated output incrementally instead of waiting for full completion, improving perceived responsiveness without necessarily reducing total compute.

**Practical scenario:** Display an incident explanation as chunks arrive.

## Simple Explanation

Think about checking whether an AI assistant is useful and trustworthy. We need to compare what the assistant produced with what the task actually requires. In this lesson: Display an incident explanation as chunks arrive.

## Why It Matters

Streaming transmits generated output incrementally instead of waiting for full completion, improving perceived responsiveness without necessarily reducing total compute. A model's fluency is not enough to establish factual quality, safety or operational suitability.

## How It Works Internally

1. **Define the evaluation target.** Decide which outcome, behavior or resource cost matters.
2. **Gather evidence.** Use representative requests, trusted references and consistent model settings.
3. **Measure.** Apply the method described here: Streaming transmits generated output incrementally instead of waiting for full completion, improving perceived responsiveness without necessarily reducing total compute.
4. **Interpret.** Compare against a baseline and investigate errors rather than relying on one score.

## Visual Explanation

Concept map for **What is streaming?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["LLM Evaluation & Optimization<br/>module: Performance Optimization"] --> T(["What is streaming?"])
  T --> D["What it is<br/>Streaming transmits generated<br/>output incrementally instead of<br/>waiting for full completion,<br/>improving perceived ..."]
  T --> W["Why it matters<br/>Streaming transmits generated<br/>output incrementally instead of<br/>waiting for full completion ..."]
  D --> E["Real example<br/>Display an incident explanation as<br/>chunks arrive."]
  D --> M["Watch out<br/>Reporting a score without<br/>describing its test set and<br/>assumptions."]
```

## Real-World Example

Display an incident explanation as chunks arrive.

## Common Mistakes

- Reporting a score without describing its test set and assumptions.
- Comparing model versions with different prompts or decoding settings.
- Assuming automated judges always agree with independent human reviewers.

## Troubleshooting

If an evaluation result is unexpected, inspect reference quality, scoring rubric, sampling, model version, prompts and statistical variation. Reproduce failed cases and separate model failures from evaluation-tool failures.

## Interview Questions

### Q: What is streaming?
> level: Basic | type: Definition

Streaming transmits generated output incrementally instead of waiting for full completion, improving perceived responsiveness without necessarily reducing total compute.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Display an incident explanation as chunks arrive.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is streaming?</summary>

**Answer:** Streaming transmits generated output incrementally instead of waiting for full completion, improving perceived responsiveness without necessarily reducing total compute.

</details>

## Practice

1. Explain the definition without reading it.
2. Create two small test cases and describe expected results.
3. Identify a limitation of the metric or optimization technique.

## Summary

- Streaming transmits generated output incrementally instead of waiting for full completion, improving perceived responsiveness without necessarily reducing total compute.
- Display an incident explanation as chunks arrive.
