---
id: c15-t007
title: "What is BLEU?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-evaluation, what-is-bleu]
objectives:
  - Explain the evaluation or optimization concept accurately.
  - Apply a practical example and identify an appropriate metric.
prerequisites: [c15-t006]
related: [c15-t008]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; detailed independent evaluation pending.
---

## Interview Question

**What is BLEU?**

## Short Interview Definition

BLEU is a machine-translation metric combining clipped n-gram precision with a brevity penalty, traditionally computed at corpus level.

## Technical Definition

BLEU is a machine-translation metric combining clipped n-gram precision with a brevity penalty, traditionally computed at corpus level.

## Detailed Explanation

BLEU is a machine-translation metric combining clipped n-gram precision with a brevity penalty, traditionally computed at corpus level.

**Practical scenario:** A translation sharing more reference n-grams usually receives a higher BLEU score.

## Simple Explanation

Think about checking whether an AI assistant is useful and trustworthy. We need to compare what the assistant produced with what the task actually requires. In this lesson: A translation sharing more reference n-grams usually receives a higher BLEU score.

## Why It Matters

BLEU is a machine-translation metric combining clipped n-gram precision with a brevity penalty, traditionally computed at corpus level. A model's fluency is not enough to establish factual quality, safety or operational suitability.

## How It Works Internally

1. **Define the evaluation target.** Decide which outcome, behavior or resource cost matters.
2. **Gather evidence.** Use representative requests, trusted references and consistent model settings.
3. **Measure.** Apply the method described here: BLEU is a machine-translation metric combining clipped n-gram precision with a brevity penalty, traditionally computed at corpus level.
4. **Interpret.** Compare against a baseline and investigate errors rather than relying on one score.

## Visual Explanation

This diagram shows how **What is BLEU?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  REF["reference: 'the cat sat on the mat'"] --> CMP["n-gram overlap"]
  GEN["generated: 'the cat is on the mat'"] --> CMP
  CMP --> B["BLEU (precision of n-grams)"]
  CMP --> R["ROUGE (recall of n-grams)"]
```

## Real-World Example

A translation sharing more reference n-grams usually receives a higher BLEU score.

## Common Mistakes

- Reporting a score without describing its test set and assumptions.
- Comparing model versions with different prompts or decoding settings.
- Assuming automated judges always agree with independent human reviewers.

## Troubleshooting

If an evaluation result is unexpected, inspect reference quality, scoring rubric, sampling, model version, prompts and statistical variation. Reproduce failed cases and separate model failures from evaluation-tool failures.

## Interview Questions

### Q: What is BLEU?
> level: Basic | type: Definition

BLEU is a machine-translation metric combining clipped n-gram precision with a brevity penalty, traditionally computed at corpus level.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

A translation sharing more reference n-grams usually receives a higher BLEU score.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is bleu?</summary>

**Answer:** BLEU is a machine-translation metric combining clipped n-gram precision with a brevity penalty, traditionally computed at corpus level.

</details>

## Practice

1. Explain the definition without reading it.
2. Create two small test cases and describe expected results.
3. Identify a limitation of the metric or optimization technique.

## Summary

- BLEU is a machine-translation metric combining clipped n-gram precision with a brevity penalty, traditionally computed at corpus level.
- A translation sharing more reference n-grams usually receives a higher BLEU score.
