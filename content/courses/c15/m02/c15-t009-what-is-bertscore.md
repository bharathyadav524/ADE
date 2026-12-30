---
id: c15-t009
title: "What is BERTScore?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-evaluation, what-is-bertscore]
objectives:
  - Explain the evaluation or optimization concept accurately.
  - Apply a practical example and identify an appropriate metric.
prerequisites: [c15-t008]
related: [c15-t010]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; detailed independent evaluation pending.
---

## Interview Question

**What is BERTScore?**

## Short Interview Definition

BERTScore compares candidate and reference text using contextual token embeddings and similarity-based precision, recall and F1 rather than exact word overlap.

## Technical Definition

BERTScore compares candidate and reference text using contextual token embeddings and similarity-based precision, recall and F1 rather than exact word overlap.

## Detailed Explanation

BERTScore compares candidate and reference text using contextual token embeddings and similarity-based precision, recall and F1 rather than exact word overlap.

**Practical scenario:** “The device failed” and “The equipment stopped working” may score as semantically related.

## Simple Explanation

Think about checking whether an AI assistant is useful and trustworthy. We need to compare what the assistant produced with what the task actually requires. In this lesson: “The device failed” and “The equipment stopped working” may score as semantically related.

## Why It Matters

BERTScore compares candidate and reference text using contextual token embeddings and similarity-based precision, recall and F1 rather than exact word overlap. A model's fluency is not enough to establish factual quality, safety or operational suitability.

## How It Works Internally

1. **Define the evaluation target.** Decide which outcome, behavior or resource cost matters.
2. **Gather evidence.** Use representative requests, trusted references and consistent model settings.
3. **Measure.** Apply the method described here: BERTScore compares candidate and reference text using contextual token embeddings and similarity-based precision, recall and F1 rather than exact word overlap.
4. **Interpret.** Compare against a baseline and investigate errors rather than relying on one score.

## Visual Explanation

This diagram shows how **What is BERTScore?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  REF["reference: 'the cat sat on the mat'"] --> CMP["n-gram overlap"]
  GEN["generated: 'the cat is on the mat'"] --> CMP
  CMP --> B["BLEU (precision of n-grams)"]
  CMP --> R["ROUGE (recall of n-grams)"]
```

## Real-World Example

“The device failed” and “The equipment stopped working” may score as semantically related.

## Common Mistakes

- Reporting a score without describing its test set and assumptions.
- Comparing model versions with different prompts or decoding settings.
- Assuming automated judges always agree with independent human reviewers.

## Troubleshooting

If an evaluation result is unexpected, inspect reference quality, scoring rubric, sampling, model version, prompts and statistical variation. Reproduce failed cases and separate model failures from evaluation-tool failures.

## Interview Questions

### Q: What is BERTScore?
> level: Basic | type: Definition

BERTScore compares candidate and reference text using contextual token embeddings and similarity-based precision, recall and F1 rather than exact word overlap.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

“The device failed” and “The equipment stopped working” may score as semantically related.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is bertscore?</summary>

**Answer:** BERTScore compares candidate and reference text using contextual token embeddings and similarity-based precision, recall and F1 rather than exact word overlap.

</details>

## Practice

1. Explain the definition without reading it.
2. Create two small test cases and describe expected results.
3. Identify a limitation of the metric or optimization technique.

## Summary

- BERTScore compares candidate and reference text using contextual token embeddings and similarity-based precision, recall and F1 rather than exact word overlap.
- “The device failed” and “The equipment stopped working” may score as semantically related.
