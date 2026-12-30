---
id: c15-t038
title: "Choosing smaller models"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-evaluation, choosing-smaller-models]
objectives:
  - Explain the evaluation or optimization concept accurately.
  - Apply a practical example and identify an appropriate metric.
prerequisites: [c15-t037]
related: [c15-t039]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; detailed independent evaluation pending.
---

## Interview Question

**Choosing smaller models**

## Short Interview Definition

Smaller models may reduce cost and latency for simpler tasks, but should be selected only after measuring quality and reliability against task-specific requirements.

## Technical Definition

Smaller models may reduce cost and latency for simpler tasks, but should be selected only after measuring quality and reliability against task-specific requirements.

## Detailed Explanation

Smaller models may reduce cost and latency for simpler tasks, but should be selected only after measuring quality and reliability against task-specific requirements.

**Practical scenario:** Use a compact model for ticket-label classification if its error rate meets the target.

## Simple Explanation

Think about checking whether an AI assistant is useful and trustworthy. We need to compare what the assistant produced with what the task actually requires. In this lesson: Use a compact model for ticket-label classification if its error rate meets the target.

## Why It Matters

Smaller models may reduce cost and latency for simpler tasks, but should be selected only after measuring quality and reliability against task-specific requirements. A model's fluency is not enough to establish factual quality, safety or operational suitability.

## How It Works Internally

1. **Define the evaluation target.** Decide which outcome, behavior or resource cost matters.
2. **Gather evidence.** Use representative requests, trusted references and consistent model settings.
3. **Measure.** Apply the method described here: Smaller models may reduce cost and latency for simpler tasks, but should be selected only after measuring quality and reliability against task-specific requirements.
4. **Interpret.** Compare against a baseline and investigate errors rather than relying on one score.

## Visual Explanation

Concept map for **Choosing smaller models**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["LLM Evaluation & Optimization<br/>module: Cost Optimization"] --> T(["Choosing smaller models"])
  T --> D["What it is<br/>Smaller models may reduce cost and<br/>latency for simpler tasks, but<br/>should be selected only after<br/>measuring quality and ..."]
  T --> W["Why it matters<br/>Smaller models may reduce cost and<br/>latency for simpler tasks, but<br/>should be selected only after ..."]
  D --> E["Real example<br/>Use a compact model for<br/>ticket-label classification if its<br/>error rate meets the target."]
  D --> M["Watch out<br/>Reporting a score without<br/>describing its test set and<br/>assumptions."]
```

## Real-World Example

Use a compact model for ticket-label classification if its error rate meets the target.

## Common Mistakes

- Reporting a score without describing its test set and assumptions.
- Comparing model versions with different prompts or decoding settings.
- Assuming automated judges always agree with independent human reviewers.

## Troubleshooting

If an evaluation result is unexpected, inspect reference quality, scoring rubric, sampling, model version, prompts and statistical variation. Reproduce failed cases and separate model failures from evaluation-tool failures.

## Interview Questions

### Q: Choosing smaller models
> level: Basic | type: Definition

Smaller models may reduce cost and latency for simpler tasks, but should be selected only after measuring quality and reliability against task-specific requirements.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

Use a compact model for ticket-label classification if its error rate meets the target.

## Check Your Understanding

<details>
<summary>What is the key idea behind choosing smaller models?</summary>

**Answer:** Smaller models may reduce cost and latency for simpler tasks, but should be selected only after measuring quality and reliability against task-specific requirements.

</details>

## Practice

1. Explain the definition without reading it.
2. Create two small test cases and describe expected results.
3. Identify a limitation of the metric or optimization technique.

## Summary

- Smaller models may reduce cost and latency for simpler tasks, but should be selected only after measuring quality and reliability against task-specific requirements.
- Use a compact model for ticket-label classification if its error rate meets the target.
