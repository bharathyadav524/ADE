---
id: c15-t032
title: "What is caching (prompt and semantic caching)?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-evaluation, what-is-caching-prompt-and-semantic-caching]
objectives:
  - Explain the evaluation or optimization concept accurately.
  - Apply a practical example and identify an appropriate metric.
prerequisites: [c15-t031]
related: [c15-t033]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; detailed independent evaluation pending.
---

## Interview Question

**What is caching (prompt and semantic caching)?**

## Short Interview Definition

Prompt caching reuses previously processed identical prefixes or intermediate states, while semantic caching reuses answers for sufficiently similar requests with freshness and authorization safeguards.

## Technical Definition

Prompt caching reuses previously processed identical prefixes or intermediate states, while semantic caching reuses answers for sufficiently similar requests with freshness and authorization safeguards.

## Detailed Explanation

Prompt caching reuses previously processed identical prefixes or intermediate states, while semantic caching reuses answers for sufficiently similar requests with freshness and authorization safeguards.

**Practical scenario:** Reuse an unchanged system-prompt prefix but never share private cached answers across tenants.

## Simple Explanation

Think about checking whether an AI assistant is useful and trustworthy. We need to compare what the assistant produced with what the task actually requires. In this lesson: Reuse an unchanged system-prompt prefix but never share private cached answers across tenants.

## Why It Matters

Prompt caching reuses previously processed identical prefixes or intermediate states, while semantic caching reuses answers for sufficiently similar requests with freshness and authorization safeguards. A model's fluency is not enough to establish factual quality, safety or operational suitability.

## How It Works Internally

1. **Define the evaluation target.** Decide which outcome, behavior or resource cost matters.
2. **Gather evidence.** Use representative requests, trusted references and consistent model settings.
3. **Measure.** Apply the method described here: Prompt caching reuses previously processed identical prefixes or intermediate states, while semantic caching reuses answers for sufficiently similar requests with freshness and authorization safeguards.
4. **Interpret.** Compare against a baseline and investigate errors rather than relying on one score.

## Visual Explanation

This diagram shows how **What is caching (prompt and semantic caching)?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  REQ["request"] --> C{"cache hit?"}
  C -->|"yes"| R1["cached answer (no tokens)"]
  C -->|"no"| RT{"router: easy or hard?"}
  RT -->|"easy"| SM["small model"]
  RT -->|"hard"| LG["large model"]
  SM & LG --> TRIM["short prompts, capped output tokens"]
```

## Real-World Example

Reuse an unchanged system-prompt prefix but never share private cached answers across tenants.

## Common Mistakes

- Reporting a score without describing its test set and assumptions.
- Comparing model versions with different prompts or decoding settings.
- Assuming automated judges always agree with independent human reviewers.

## Troubleshooting

If an evaluation result is unexpected, inspect reference quality, scoring rubric, sampling, model version, prompts and statistical variation. Reproduce failed cases and separate model failures from evaluation-tool failures.

## Interview Questions

### Q: What is caching (prompt and semantic caching)?
> level: Basic | type: Definition

Prompt caching reuses previously processed identical prefixes or intermediate states, while semantic caching reuses answers for sufficiently similar requests with freshness and authorization safeguards.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Reuse an unchanged system-prompt prefix but never share private cached answers across tenants.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is caching (prompt and semantic caching)?</summary>

**Answer:** Prompt caching reuses previously processed identical prefixes or intermediate states, while semantic caching reuses answers for sufficiently similar requests with freshness and authorization safeguards.

</details>

## Practice

1. Explain the definition without reading it.
2. Create two small test cases and describe expected results.
3. Identify a limitation of the metric or optimization technique.

## Summary

- Prompt caching reuses previously processed identical prefixes or intermediate states, while semantic caching reuses answers for sufficiently similar requests with freshness and authorization safeguards.
- Reuse an unchanged system-prompt prefix but never share private cached answers across tenants.
