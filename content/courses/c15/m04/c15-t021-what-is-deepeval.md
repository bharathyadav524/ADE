---
id: c15-t021
title: "What is DeepEval?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-evaluation, what-is-deepeval]
objectives:
  - Explain the evaluation or optimization concept accurately.
  - Apply a practical example and identify an appropriate metric.
prerequisites: [c15-t020]
related: [c15-t022]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; detailed independent evaluation pending.
---

## Interview Question

**What is DeepEval?**

## Short Interview Definition

DeepEval is an LLM evaluation framework for writing test cases and applying metrics to model outputs, including custom and model-based evaluators.

## Technical Definition

DeepEval is an LLM evaluation framework for writing test cases and applying metrics to model outputs, including custom and model-based evaluators.

## Detailed Explanation

DeepEval is an LLM evaluation framework for writing test cases and applying metrics to model outputs, including custom and model-based evaluators.

**Practical scenario:** Add regression tests for answer correctness and hallucination risk.

## Simple Explanation

Think about checking whether an AI assistant is useful and trustworthy. We need to compare what the assistant produced with what the task actually requires. In this lesson: Add regression tests for answer correctness and hallucination risk.

## Why It Matters

DeepEval is an LLM evaluation framework for writing test cases and applying metrics to model outputs, including custom and model-based evaluators. A model's fluency is not enough to establish factual quality, safety or operational suitability.

## How It Works Internally

1. **Define the evaluation target.** Decide which outcome, behavior or resource cost matters.
2. **Gather evidence.** Use representative requests, trusted references and consistent model settings.
3. **Measure.** Apply the method described here: DeepEval is an LLM evaluation framework for writing test cases and applying metrics to model outputs, including custom and model-based evaluators.
4. **Interpret.** Compare against a baseline and investigate errors rather than relying on one score.

## Visual Explanation

Concept map for **What is DeepEval?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["LLM Evaluation & Optimization<br/>module: Evaluation Tools"] --> T(["What is DeepEval?"])
  T --> D["What it is<br/>DeepEval is an LLM evaluation<br/>framework for writing test cases<br/>and applying metrics to model<br/>outputs, including custom ..."]
  T --> W["Why it matters<br/>DeepEval is an LLM evaluation<br/>framework for writing test cases<br/>and applying metrics to model ..."]
  D --> E["Real example<br/>Add regression tests for answer<br/>correctness and hallucination<br/>risk."]
  D --> M["Watch out<br/>Reporting a score without<br/>describing its test set and<br/>assumptions."]
```

## Real-World Example

Add regression tests for answer correctness and hallucination risk.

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

### Q: What is DeepEval?
> level: Basic | type: Definition

DeepEval is an LLM evaluation framework for writing test cases and applying metrics to model outputs, including custom and model-based evaluators.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Add regression tests for answer correctness and hallucination risk.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is deepeval?</summary>

**Answer:** DeepEval is an LLM evaluation framework for writing test cases and applying metrics to model outputs, including custom and model-based evaluators.

</details>

## Practice

1. Explain the definition without reading it.
2. Create two small test cases and describe expected results.
3. Identify a limitation of the metric or optimization technique.

## Summary

- DeepEval is an LLM evaluation framework for writing test cases and applying metrics to model outputs, including custom and model-based evaluators.
- Add regression tests for answer correctness and hallucination risk.
