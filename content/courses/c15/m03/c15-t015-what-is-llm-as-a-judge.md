---
id: c15-t015
title: "What is LLM-as-a-judge?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-evaluation, what-is-llm-as-a-judge]
objectives:
  - Explain the evaluation or optimization concept accurately.
  - Apply a practical example and identify an appropriate metric.
prerequisites: [c15-t014]
related: [c15-t016]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; detailed independent evaluation pending.
---

## Interview Question

**What is LLM-as-a-judge?**

## Short Interview Definition

LLM-as-a-judge uses a language model to score or compare candidate outputs against explicit evaluation criteria, often with reference evidence and structured rubrics.

## Technical Definition

LLM-as-a-judge uses a language model to score or compare candidate outputs against explicit evaluation criteria, often with reference evidence and structured rubrics.

## Detailed Explanation

LLM-as-a-judge uses a language model to score or compare candidate outputs against explicit evaluation criteria, often with reference evidence and structured rubrics.

**Practical scenario:** A judge scores whether an answer cites the runbook supporting each remediation step.

## Simple Explanation

Think about checking whether an AI assistant is useful and trustworthy. We need to compare what the assistant produced with what the task actually requires. In this lesson: A judge scores whether an answer cites the runbook supporting each remediation step.

## Why It Matters

LLM-as-a-judge uses a language model to score or compare candidate outputs against explicit evaluation criteria, often with reference evidence and structured rubrics. A model's fluency is not enough to establish factual quality, safety or operational suitability.

## How It Works Internally

1. **Define the evaluation target.** Decide which outcome, behavior or resource cost matters.
2. **Gather evidence.** Use representative requests, trusted references and consistent model settings.
3. **Measure.** Apply the method described here: LLM-as-a-judge uses a language model to score or compare candidate outputs against explicit evaluation criteria, often with reference evidence and structured rubrics.
4. **Interpret.** Compare against a baseline and investigate errors rather than relying on one score.

## Visual Explanation

This diagram shows how **What is LLM-as-a-judge?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  TS[("test set: prompts + references")] --> M["model / app version"]
  M --> AUTO["automatic metrics<br/>exact match, BLEU, groundedness"]
  M --> JUDGE["LLM-as-judge rubric"]
  M --> HUM["human review sample"]
  AUTO & JUDGE & HUM --> DEC["release decision"]
```

## Real-World Example

A judge scores whether an answer cites the runbook supporting each remediation step.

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

### Q: What is LLM-as-a-judge?
> level: Basic | type: Definition

LLM-as-a-judge uses a language model to score or compare candidate outputs against explicit evaluation criteria, often with reference evidence and structured rubrics.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

A judge scores whether an answer cites the runbook supporting each remediation step.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is llm-as-a-judge?</summary>

**Answer:** LLM-as-a-judge uses a language model to score or compare candidate outputs against explicit evaluation criteria, often with reference evidence and structured rubrics.

</details>

## Practice

1. Explain the definition without reading it.
2. Create two small test cases and describe expected results.
3. Identify a limitation of the metric or optimization technique.

## Summary

- LLM-as-a-judge uses a language model to score or compare candidate outputs against explicit evaluation criteria, often with reference evidence and structured rubrics.
- A judge scores whether an answer cites the runbook supporting each remediation step.
