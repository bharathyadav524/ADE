---
id: c15-t008
title: "What is ROUGE?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-evaluation, what-is-rouge]
objectives:
  - Explain the evaluation or optimization concept accurately.
  - Apply a practical example and identify an appropriate metric.
prerequisites: [c15-t007]
related: [c15-t009]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; detailed independent evaluation pending.
---

## Interview Question

**What is ROUGE?**

## Short Interview Definition

ROUGE is a family of text-overlap metrics, including ROUGE-N for n-gram overlap and ROUGE-L for longest-common-subsequence overlap, commonly used in summarization.

## Technical Definition

ROUGE is a family of text-overlap metrics, including ROUGE-N for n-gram overlap and ROUGE-L for longest-common-subsequence overlap, commonly used in summarization.

## Detailed Explanation

ROUGE is a family of text-overlap metrics, including ROUGE-N for n-gram overlap and ROUGE-L for longest-common-subsequence overlap, commonly used in summarization.

**Practical scenario:** A summary containing three of four reference unigrams has unigram recall 0.75.

## Simple Explanation

Think about checking whether an AI assistant is useful and trustworthy. We need to compare what the assistant produced with what the task actually requires. In this lesson: A summary containing three of four reference unigrams has unigram recall 0.75.

## Why It Matters

ROUGE is a family of text-overlap metrics, including ROUGE-N for n-gram overlap and ROUGE-L for longest-common-subsequence overlap, commonly used in summarization. A model's fluency is not enough to establish factual quality, safety or operational suitability.

## How It Works Internally

1. **Define the evaluation target.** Decide which outcome, behavior or resource cost matters.
2. **Gather evidence.** Use representative requests, trusted references and consistent model settings.
3. **Measure.** Apply the method described here: ROUGE is a family of text-overlap metrics, including ROUGE-N for n-gram overlap and ROUGE-L for longest-common-subsequence overlap, commonly used in summarization.
4. **Interpret.** Compare against a baseline and investigate errors rather than relying on one score.

## Visual Explanation

This diagram shows how **What is ROUGE?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  REF["reference: 'the cat sat on the mat'"] --> CMP["n-gram overlap"]
  GEN["generated: 'the cat is on the mat'"] --> CMP
  CMP --> B["BLEU (precision of n-grams)"]
  CMP --> R["ROUGE (recall of n-grams)"]
```

## Real-World Example

A summary containing three of four reference unigrams has unigram recall 0.75.

## Practical Implementation

```python
reference="server down now".split();candidate="server down".split()
print(len(set(reference)&set(candidate))/len(reference))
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

### Q: What is ROUGE?
> level: Basic | type: Definition

ROUGE is a family of text-overlap metrics, including ROUGE-N for n-gram overlap and ROUGE-L for longest-common-subsequence overlap, commonly used in summarization.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

A summary containing three of four reference unigrams has unigram recall 0.75.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is rouge?</summary>

**Answer:** ROUGE is a family of text-overlap metrics, including ROUGE-N for n-gram overlap and ROUGE-L for longest-common-subsequence overlap, commonly used in summarization.

</details>

## Practice

1. Explain the definition without reading it.
2. Create two small test cases and describe expected results.
3. Identify a limitation of the metric or optimization technique.

## Summary

- ROUGE is a family of text-overlap metrics, including ROUGE-N for n-gram overlap and ROUGE-L for longest-common-subsequence overlap, commonly used in summarization.
- A summary containing three of four reference unigrams has unigram recall 0.75.
