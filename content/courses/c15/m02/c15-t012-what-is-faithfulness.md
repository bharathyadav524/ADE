---
id: c15-t012
title: "What is faithfulness?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-evaluation, what-is-faithfulness]
objectives:
  - Explain the evaluation or optimization concept accurately.
  - Apply a practical example and identify an appropriate metric.
prerequisites: [c15-t011]
related: [c15-t013]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; detailed independent evaluation pending.
---

## Interview Question

**What is faithfulness?**

## Short Interview Definition

Faithfulness measures whether claims in an answer are supported by the supplied source context; an answer can be relevant but unfaithful.

## Technical Definition

Faithfulness measures whether claims in an answer are supported by the supplied source context; an answer can be relevant but unfaithful.

## Detailed Explanation

Faithfulness measures whether claims in an answer are supported by the supplied source context; an answer can be relevant but unfaithful.

**Practical scenario:** A summary inventing a server restart is unfaithful when the source mentions only a timeout.

## Simple Explanation

Think about checking whether an AI assistant is useful and trustworthy. We need to compare what the assistant produced with what the task actually requires. In this lesson: A summary inventing a server restart is unfaithful when the source mentions only a timeout.

## Why It Matters

Faithfulness measures whether claims in an answer are supported by the supplied source context; an answer can be relevant but unfaithful. A model's fluency is not enough to establish factual quality, safety or operational suitability.

## How It Works Internally

1. **Define the evaluation target.** Decide which outcome, behavior or resource cost matters.
2. **Gather evidence.** Use representative requests, trusted references and consistent model settings.
3. **Measure.** Apply the method described here: Faithfulness measures whether claims in an answer are supported by the supplied source context; an answer can be relevant but unfaithful.
4. **Interpret.** Compare against a baseline and investigate errors rather than relying on one score.

## Visual Explanation

This diagram shows how **What is faithfulness?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  CH["retrieved chunks with IDs"] --> LLM["LLM: answer only from chunks"]
  LLM --> A["answer sentence + [doc 3, p.4]"]
  A --> CHK{"claim supported by cited chunk?"}
  CHK -->|"yes"| OK["return"]
  CHK -->|"no"| NA["'I could not find this in the documents'"]
```

## Real-World Example

A summary inventing a server restart is unfaithful when the source mentions only a timeout.

## Common Mistakes

- Reporting a score without describing its test set and assumptions.
- Comparing model versions with different prompts or decoding settings.
- Assuming automated judges always agree with independent human reviewers.

## Troubleshooting

If an evaluation result is unexpected, inspect reference quality, scoring rubric, sampling, model version, prompts and statistical variation. Reproduce failed cases and separate model failures from evaluation-tool failures.

## Interview Questions

### Q: What is faithfulness?
> level: Basic | type: Definition

Faithfulness measures whether claims in an answer are supported by the supplied source context; an answer can be relevant but unfaithful.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

A summary inventing a server restart is unfaithful when the source mentions only a timeout.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is faithfulness?</summary>

**Answer:** Faithfulness measures whether claims in an answer are supported by the supplied source context; an answer can be relevant but unfaithful.

</details>

## Practice

1. Explain the definition without reading it.
2. Create two small test cases and describe expected results.
3. Identify a limitation of the metric or optimization technique.

## Summary

- Faithfulness measures whether claims in an answer are supported by the supplied source context; an answer can be relevant but unfaithful.
- A summary inventing a server restart is unfaithful when the source mentions only a timeout.
