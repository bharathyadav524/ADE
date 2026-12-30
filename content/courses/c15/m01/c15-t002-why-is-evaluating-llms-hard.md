---
id: c15-t002
title: "Why is evaluating LLMs hard?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-evaluation, why-is-evaluating-llms-hard]
objectives:
  - Explain the evaluation or optimization concept accurately.
  - Apply a practical example and identify an appropriate metric.
prerequisites: [c15-t001]
related: [c15-t003]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; detailed independent evaluation pending.
---

## Interview Question

**Why is evaluating LLMs hard?**

## Short Interview Definition

LLM evaluation is difficult because natural language admits multiple valid answers, model outputs can vary, reference answers may be incomplete and fluent responses may still be false.

## Technical Definition

LLM evaluation is difficult because natural language admits multiple valid answers, model outputs can vary, reference answers may be incomplete and fluent responses may still be false.

## Detailed Explanation

LLM evaluation is difficult because natural language admits multiple valid answers, model outputs can vary, reference answers may be incomplete and fluent responses may still be false.

**Practical scenario:** Two different incident summaries can both be correct even if they use different words.

## Simple Explanation

Think about checking whether an AI assistant is useful and trustworthy. We need to compare what the assistant produced with what the task actually requires. In this lesson: Two different incident summaries can both be correct even if they use different words.

## Why It Matters

LLM evaluation is difficult because natural language admits multiple valid answers, model outputs can vary, reference answers may be incomplete and fluent responses may still be false. A model's fluency is not enough to establish factual quality, safety or operational suitability.

## How It Works Internally

1. **Define the evaluation target.** Decide which outcome, behavior or resource cost matters.
2. **Gather evidence.** Use representative requests, trusted references and consistent model settings.
3. **Measure.** Apply the method described here: LLM evaluation is difficult because natural language admits multiple valid answers, model outputs can vary, reference answers may be incomplete and fluent responses may still be false.
4. **Interpret.** Compare against a baseline and investigate errors rather than relying on one score.

## Visual Explanation

Concept map for **Why is evaluating LLMs hard?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["LLM Evaluation & Optimization<br/>module: Evaluation Fundamentals"] --> T(["Why is evaluating LLMs hard?"])
  T --> D["What it is<br/>LLM evaluation is difficult<br/>because natural language admits<br/>multiple valid answers, model<br/>outputs can vary, reference ..."]
  T --> W["Why it matters<br/>LLM evaluation is difficult<br/>because natural language admits<br/>multiple valid answers, model<br/>outputs ..."]
  D --> E["Real example<br/>Two different incident summaries<br/>can both be correct even if they<br/>use different words."]
  D --> M["Watch out<br/>Reporting a score without<br/>describing its test set and<br/>assumptions."]
```

## Real-World Example

Two different incident summaries can both be correct even if they use different words.

## Common Mistakes

- Reporting a score without describing its test set and assumptions.
- Comparing model versions with different prompts or decoding settings.
- Assuming automated judges always agree with independent human reviewers.

## Troubleshooting

If an evaluation result is unexpected, inspect reference quality, scoring rubric, sampling, model version, prompts and statistical variation. Reproduce failed cases and separate model failures from evaluation-tool failures.

## Interview Questions

### Q: Why is evaluating LLMs hard?
> level: Basic | type: Definition

LLM evaluation is difficult because natural language admits multiple valid answers, model outputs can vary, reference answers may be incomplete and fluent responses may still be false.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Two different incident summaries can both be correct even if they use different words.

## Check Your Understanding

<details>
<summary>What is the key idea behind why is evaluating llms hard?</summary>

**Answer:** LLM evaluation is difficult because natural language admits multiple valid answers, model outputs can vary, reference answers may be incomplete and fluent responses may still be false.

</details>

## Practice

1. Explain the definition without reading it.
2. Create two small test cases and describe expected results.
3. Identify a limitation of the metric or optimization technique.

## Summary

- LLM evaluation is difficult because natural language admits multiple valid answers, model outputs can vary, reference answers may be incomplete and fluent responses may still be false.
- Two different incident summaries can both be correct even if they use different words.
