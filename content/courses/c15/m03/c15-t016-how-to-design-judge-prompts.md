---
id: c15-t016
title: "How to design judge prompts?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-evaluation, how-to-design-judge-prompts]
objectives:
  - Explain the evaluation or optimization concept accurately.
  - Apply a practical example and identify an appropriate metric.
prerequisites: [c15-t015]
related: [c15-t017]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; detailed independent evaluation pending.
---

## Interview Question

**How to design judge prompts?**

## Short Interview Definition

A judge prompt defines the evaluation task, scoring rubric, source evidence, candidate output and structured response format while discouraging unsupported assumptions.

## Technical Definition

A judge prompt defines the evaluation task, scoring rubric, source evidence, candidate output and structured response format while discouraging unsupported assumptions.

## Detailed Explanation

A judge prompt defines the evaluation task, scoring rubric, source evidence, candidate output and structured response format while discouraging unsupported assumptions.

**Practical scenario:** Ask a judge to return score 0–2 and one evidence-based reason for groundedness.

## Simple Explanation

Think about checking whether an AI assistant is useful and trustworthy. We need to compare what the assistant produced with what the task actually requires. In this lesson: Ask a judge to return score 0–2 and one evidence-based reason for groundedness.

## Why It Matters

A judge prompt defines the evaluation task, scoring rubric, source evidence, candidate output and structured response format while discouraging unsupported assumptions. A model's fluency is not enough to establish factual quality, safety or operational suitability.

## How It Works Internally

1. **Define the evaluation target.** Decide which outcome, behavior or resource cost matters.
2. **Gather evidence.** Use representative requests, trusted references and consistent model settings.
3. **Measure.** Apply the method described here: A judge prompt defines the evaluation task, scoring rubric, source evidence, candidate output and structured response format while discouraging unsupported assumptions.
4. **Interpret.** Compare against a baseline and investigate errors rather than relying on one score.

## Visual Explanation

Concept map for **How to design judge prompts?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["LLM Evaluation & Optimization<br/>module: LLM-as-a-Judge"] --> T(["How to design judge prompts?"])
  T --> D["What it is<br/>A judge prompt defines the<br/>evaluation task, scoring rubric,<br/>source evidence, candidate output<br/>and structured response ..."]
  T --> W["Why it matters<br/>A judge prompt defines the<br/>evaluation task, scoring rubric,<br/>source evidence, candidate output<br/>and ..."]
  D --> E["Real example<br/>Ask a judge to return score 0–2<br/>and one evidence-based reason for<br/>groundedness."]
  D --> M["Watch out<br/>Reporting a score without<br/>describing its test set and<br/>assumptions."]
```

## Real-World Example

Ask a judge to return score 0–2 and one evidence-based reason for groundedness.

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

### Q: How to design judge prompts?
> level: Basic | type: Definition

A judge prompt defines the evaluation task, scoring rubric, source evidence, candidate output and structured response format while discouraging unsupported assumptions.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Ask a judge to return score 0–2 and one evidence-based reason for groundedness.

## Check Your Understanding

<details>
<summary>What is the key idea behind how to design judge prompts?</summary>

**Answer:** A judge prompt defines the evaluation task, scoring rubric, source evidence, candidate output and structured response format while discouraging unsupported assumptions.

</details>

## Practice

1. Explain the definition without reading it.
2. Create two small test cases and describe expected results.
3. Identify a limitation of the metric or optimization technique.

## Summary

- A judge prompt defines the evaluation task, scoring rubric, source evidence, candidate output and structured response format while discouraging unsupported assumptions.
- Ask a judge to return score 0–2 and one evidence-based reason for groundedness.
