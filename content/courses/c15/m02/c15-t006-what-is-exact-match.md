---
id: c15-t006
title: "What is exact match?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-evaluation, what-is-exact-match]
objectives:
  - Explain the evaluation or optimization concept accurately.
  - Apply a practical example and identify an appropriate metric.
prerequisites: [c15-t005]
related: [c15-t007]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; detailed independent evaluation pending.
---

## Interview Question

**What is exact match?**

## Short Interview Definition

Exact match is the fraction of predictions identical to reference strings or labels under a specified normalization procedure.

## Technical Definition

Exact match is the fraction of predictions identical to reference strings or labels under a specified normalization procedure.

## Detailed Explanation

Exact match is the fraction of predictions identical to reference strings or labels under a specified normalization procedure.

**Practical scenario:** Predictions [A,B,C] against [A,X,C] yield exact match 2/3.

## Simple Explanation

Think about checking whether an AI assistant is useful and trustworthy. We need to compare what the assistant produced with what the task actually requires. In this lesson: Predictions [A,B,C] against [A,X,C] yield exact match 2/3.

## Why It Matters

Exact match is the fraction of predictions identical to reference strings or labels under a specified normalization procedure. A model's fluency is not enough to establish factual quality, safety or operational suitability.

## How It Works Internally

1. **Define the evaluation target.** Decide which outcome, behavior or resource cost matters.
2. **Gather evidence.** Use representative requests, trusted references and consistent model settings.
3. **Measure.** Apply the method described here: Exact match is the fraction of predictions identical to reference strings or labels under a specified normalization procedure.
4. **Interpret.** Compare against a baseline and investigate errors rather than relying on one score.

## Visual Explanation

Concept map for **What is exact match?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["LLM Evaluation & Optimization<br/>module: Metrics"] --> T(["What is exact match?"])
  T --> D["What it is<br/>Exact match is the fraction of<br/>predictions identical to reference<br/>strings or labels under a<br/>specified normalization ..."]
  T --> W["Why it matters<br/>Exact match is the fraction of<br/>predictions identical to reference<br/>strings or labels under a ..."]
  D --> E["Real example<br/>Predictions A,B,C against A,X,C<br/>yield exact match 2/3."]
  D --> M["Watch out<br/>Reporting a score without<br/>describing its test set and<br/>assumptions."]
```

## Real-World Example

Predictions [A,B,C] against [A,X,C] yield exact match 2/3.

## Practical Implementation

```python
pred=["A","B","C"]; gold=["A","X","C"]
print(sum(a==b for a,b in zip(pred,gold))/len(gold))
```

## Expected Output

```text
0.6666666666666666
```

This numerical example was executed locally. It is not a live LLM evaluation.

## Common Mistakes

- Reporting a score without describing its test set and assumptions.
- Comparing model versions with different prompts or decoding settings.
- Assuming automated judges always agree with independent human reviewers.

## Troubleshooting

If an evaluation result is unexpected, inspect reference quality, scoring rubric, sampling, model version, prompts and statistical variation. Reproduce failed cases and separate model failures from evaluation-tool failures.

## Interview Questions

### Q: What is exact match?
> level: Basic | type: Definition

Exact match is the fraction of predictions identical to reference strings or labels under a specified normalization procedure.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Predictions [A,B,C] against [A,X,C] yield exact match 2/3.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is exact match?</summary>

**Answer:** Exact match is the fraction of predictions identical to reference strings or labels under a specified normalization procedure.

</details>

## Practice

1. Explain the definition without reading it.
2. Create two small test cases and describe expected results.
3. Identify a limitation of the metric or optimization technique.

## Summary

- Exact match is the fraction of predictions identical to reference strings or labels under a specified normalization procedure.
- Predictions [A,B,C] against [A,X,C] yield exact match 2/3.
