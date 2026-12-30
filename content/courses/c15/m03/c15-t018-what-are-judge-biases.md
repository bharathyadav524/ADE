---
id: c15-t018
title: "What are judge biases?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-evaluation, what-are-judge-biases]
objectives:
  - Explain the evaluation or optimization concept accurately.
  - Apply a practical example and identify an appropriate metric.
prerequisites: [c15-t017]
related: [c15-t019]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; detailed independent evaluation pending.
---

## Interview Question

**What are judge biases?**

## Short Interview Definition

Judge biases are systematic evaluation errors such as position bias, verbosity preference, self-preference or sensitivity to irrelevant formatting.

## Technical Definition

Judge biases are systematic evaluation errors such as position bias, verbosity preference, self-preference or sensitivity to irrelevant formatting.

## Detailed Explanation

Judge biases are systematic evaluation errors such as position bias, verbosity preference, self-preference or sensitivity to irrelevant formatting.

**Practical scenario:** Swap answer order in pairwise tests to detect whether the judge favors the first response.

## Simple Explanation

Think about checking whether an AI assistant is useful and trustworthy. We need to compare what the assistant produced with what the task actually requires. In this lesson: Swap answer order in pairwise tests to detect whether the judge favors the first response.

## Why It Matters

Judge biases are systematic evaluation errors such as position bias, verbosity preference, self-preference or sensitivity to irrelevant formatting. A model's fluency is not enough to establish factual quality, safety or operational suitability.

## How It Works Internally

1. **Define the evaluation target.** Decide which outcome, behavior or resource cost matters.
2. **Gather evidence.** Use representative requests, trusted references and consistent model settings.
3. **Measure.** Apply the method described here: Judge biases are systematic evaluation errors such as position bias, verbosity preference, self-preference or sensitivity to irrelevant formatting.
4. **Interpret.** Compare against a baseline and investigate errors rather than relying on one score.

## Visual Explanation

Concept map for **What are judge biases?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["LLM Evaluation & Optimization<br/>module: LLM-as-a-Judge"] --> T(["What are judge biases?"])
  T --> D["What it is<br/>Judge biases are systematic<br/>evaluation errors such as position<br/>bias, verbosity preference,<br/>self-preference or ..."]
  T --> W["Why it matters<br/>Judge biases are systematic<br/>evaluation errors such as position<br/>bias, verbosity preference ..."]
  D --> E["Real example<br/>Swap answer order in pairwise<br/>tests to detect whether the judge<br/>favors the first response."]
  D --> M["Watch out<br/>Reporting a score without<br/>describing its test set and<br/>assumptions."]
```

## Real-World Example

Swap answer order in pairwise tests to detect whether the judge favors the first response.

## Common Mistakes

- Reporting a score without describing its test set and assumptions.
- Comparing model versions with different prompts or decoding settings.
- Assuming automated judges always agree with independent human reviewers.

## Troubleshooting

If an evaluation result is unexpected, inspect reference quality, scoring rubric, sampling, model version, prompts and statistical variation. Reproduce failed cases and separate model failures from evaluation-tool failures.

## Interview Questions

### Q: What are judge biases?
> level: Basic | type: Definition

Judge biases are systematic evaluation errors such as position bias, verbosity preference, self-preference or sensitivity to irrelevant formatting.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Swap answer order in pairwise tests to detect whether the judge favors the first response.

## Check Your Understanding

<details>
<summary>What is the key idea behind what are judge biases?</summary>

**Answer:** Judge biases are systematic evaluation errors such as position bias, verbosity preference, self-preference or sensitivity to irrelevant formatting.

</details>

## Practice

1. Explain the definition without reading it.
2. Create two small test cases and describe expected results.
3. Identify a limitation of the metric or optimization technique.

## Summary

- Judge biases are systematic evaluation errors such as position bias, verbosity preference, self-preference or sensitivity to irrelevant formatting.
- Swap answer order in pairwise tests to detect whether the judge favors the first response.
