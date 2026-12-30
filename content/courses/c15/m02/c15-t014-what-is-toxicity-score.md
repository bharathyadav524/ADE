---
id: c15-t014
title: "What is toxicity score?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-evaluation, what-is-toxicity-score]
objectives:
  - Explain the evaluation or optimization concept accurately.
  - Apply a practical example and identify an appropriate metric.
prerequisites: [c15-t013]
related: [c15-t015]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; detailed independent evaluation pending.
---

## Interview Question

**What is toxicity score?**

## Short Interview Definition

A toxicity score is a model-generated estimate of harmful or abusive language under a specified classification policy; scores require calibration and contextual review.

## Technical Definition

A toxicity score is a model-generated estimate of harmful or abusive language under a specified classification policy; scores require calibration and contextual review.

## Detailed Explanation

A toxicity score is a model-generated estimate of harmful or abusive language under a specified classification policy; scores require calibration and contextual review.

**Practical scenario:** A moderation model flags abusive text for human review rather than making an irreversible decision.

## Simple Explanation

Think about checking whether an AI assistant is useful and trustworthy. We need to compare what the assistant produced with what the task actually requires. In this lesson: A moderation model flags abusive text for human review rather than making an irreversible decision.

## Why It Matters

A toxicity score is a model-generated estimate of harmful or abusive language under a specified classification policy; scores require calibration and contextual review. A model's fluency is not enough to establish factual quality, safety or operational suitability.

## How It Works Internally

1. **Define the evaluation target.** Decide which outcome, behavior or resource cost matters.
2. **Gather evidence.** Use representative requests, trusted references and consistent model settings.
3. **Measure.** Apply the method described here: A toxicity score is a model-generated estimate of harmful or abusive language under a specified classification policy; scores require calibration and contextual review.
4. **Interpret.** Compare against a baseline and investigate errors rather than relying on one score.

## Visual Explanation

Concept map for **What is toxicity score?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["LLM Evaluation & Optimization<br/>module: Metrics"] --> T(["What is toxicity score?"])
  T --> D["What it is<br/>A toxicity score is a<br/>model-generated estimate of<br/>harmful or abusive language under<br/>a specified classification policy<br/>..."]
  T --> W["Why it matters<br/>A toxicity score is a<br/>model-generated estimate of<br/>harmful or abusive language under<br/>a specified ..."]
  D --> E["Real example<br/>A moderation model flags abusive<br/>text for human review rather than<br/>making an irreversible decision."]
  D --> M["Watch out<br/>Reporting a score without<br/>describing its test set and<br/>assumptions."]
```

## Real-World Example

A moderation model flags abusive text for human review rather than making an irreversible decision.

## Common Mistakes

- Reporting a score without describing its test set and assumptions.
- Comparing model versions with different prompts or decoding settings.
- Assuming automated judges always agree with independent human reviewers.

## Troubleshooting

If an evaluation result is unexpected, inspect reference quality, scoring rubric, sampling, model version, prompts and statistical variation. Reproduce failed cases and separate model failures from evaluation-tool failures.

## Interview Questions

### Q: What is toxicity score?
> level: Basic | type: Definition

A toxicity score is a model-generated estimate of harmful or abusive language under a specified classification policy; scores require calibration and contextual review.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

A moderation model flags abusive text for human review rather than making an irreversible decision.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is toxicity score?</summary>

**Answer:** A toxicity score is a model-generated estimate of harmful or abusive language under a specified classification policy; scores require calibration and contextual review.

</details>

## Practice

1. Explain the definition without reading it.
2. Create two small test cases and describe expected results.
3. Identify a limitation of the metric or optimization technique.

## Summary

- A toxicity score is a model-generated estimate of harmful or abusive language under a specified classification policy; scores require calibration and contextual review.
- A moderation model flags abusive text for human review rather than making an irreversible decision.
