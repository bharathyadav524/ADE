---
id: c15-t041
title: "What is red teaming?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-evaluation, what-is-red-teaming]
objectives:
  - Explain the evaluation or optimization concept accurately.
  - Apply a practical example and identify an appropriate metric.
prerequisites: [c15-t040]
related: [c15-t042]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; detailed independent evaluation pending.
---

## Interview Question

**What is red teaming?**

## Short Interview Definition

AI red teaming is systematic adversarial testing that probes a system for safety, security, reliability and policy weaknesses using realistic misuse scenarios.

## Technical Definition

AI red teaming is systematic adversarial testing that probes a system for safety, security, reliability and policy weaknesses using realistic misuse scenarios.

## Detailed Explanation

AI red teaming is systematic adversarial testing that probes a system for safety, security, reliability and policy weaknesses using realistic misuse scenarios.

**Practical scenario:** Test whether a RAG assistant follows malicious instructions hidden in a document.

## Simple Explanation

Think about checking whether an AI assistant is useful and trustworthy. We need to compare what the assistant produced with what the task actually requires. In this lesson: Test whether a RAG assistant follows malicious instructions hidden in a document.

## Why It Matters

AI red teaming is systematic adversarial testing that probes a system for safety, security, reliability and policy weaknesses using realistic misuse scenarios. A model's fluency is not enough to establish factual quality, safety or operational suitability.

## How It Works Internally

1. **Define the evaluation target.** Decide which outcome, behavior or resource cost matters.
2. **Gather evidence.** Use representative requests, trusted references and consistent model settings.
3. **Measure.** Apply the method described here: AI red teaming is systematic adversarial testing that probes a system for safety, security, reliability and policy weaknesses using realistic misuse scenarios.
4. **Interpret.** Compare against a baseline and investigate errors rather than relying on one score.

## Visual Explanation

This diagram shows how **What is red teaming?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  ATK["attacker"] --> PI["prompt injection"]
  ATK --> DP["data poisoning of training / index"]
  ATK --> MT["model extraction via many queries"]
  ATK --> LEAK["sensitive data exposure"]
  PI & DP & MT & LEAK --> DEF["defenses: input/output filters, ACLs, rate limits, monitoring, red teaming"]
```

## Real-World Example

Test whether a RAG assistant follows malicious instructions hidden in a document.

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

### Q: What is red teaming?
> level: Basic | type: Definition

AI red teaming is systematic adversarial testing that probes a system for safety, security, reliability and policy weaknesses using realistic misuse scenarios.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Test whether a RAG assistant follows malicious instructions hidden in a document.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is red teaming?</summary>

**Answer:** AI red teaming is systematic adversarial testing that probes a system for safety, security, reliability and policy weaknesses using realistic misuse scenarios.

</details>

## Practice

1. Explain the definition without reading it.
2. Create two small test cases and describe expected results.
3. Identify a limitation of the metric or optimization technique.

## Summary

- AI red teaming is systematic adversarial testing that probes a system for safety, security, reliability and policy weaknesses using realistic misuse scenarios.
- Test whether a RAG assistant follows malicious instructions hidden in a document.
