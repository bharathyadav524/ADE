---
id: c15-t031
title: "What is throughput?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-evaluation, what-is-throughput]
objectives:
  - Explain the evaluation or optimization concept accurately.
  - Apply a practical example and identify an appropriate metric.
prerequisites: [c15-t030]
related: [c15-t032]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; detailed independent evaluation pending.
---

## Interview Question

**What is throughput?**

## Short Interview Definition

Throughput measures completed work per unit time, such as requests per second or generated tokens per second, under a specified workload and concurrency.

## Technical Definition

Throughput measures completed work per unit time, such as requests per second or generated tokens per second, under a specified workload and concurrency.

## Detailed Explanation

Throughput measures completed work per unit time, such as requests per second or generated tokens per second, under a specified workload and concurrency.

**Practical scenario:** A serving system generates 2,000 output tokens per second across active requests.

## Simple Explanation

Think about checking whether an AI assistant is useful and trustworthy. We need to compare what the assistant produced with what the task actually requires. In this lesson: A serving system generates 2,000 output tokens per second across active requests.

## Why It Matters

Throughput measures completed work per unit time, such as requests per second or generated tokens per second, under a specified workload and concurrency. A model's fluency is not enough to establish factual quality, safety or operational suitability.

## How It Works Internally

1. **Define the evaluation target.** Decide which outcome, behavior or resource cost matters.
2. **Gather evidence.** Use representative requests, trusted references and consistent model settings.
3. **Measure.** Apply the method described here: Throughput measures completed work per unit time, such as requests per second or generated tokens per second, under a specified workload and concurrency.
4. **Interpret.** Compare against a baseline and investigate errors rather than relying on one score.

## Visual Explanation

This diagram shows how **What is throughput?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  R["request"] --> Q["queue wait"] --> PF["prefill: process prompt<br/>(time to first token)"] --> DEC["decode: tokens/sec"] --> DONE["response complete"]
  NOTE["latency = time for one request<br/>throughput = requests or tokens per second overall"] -.-> DEC
```

## Real-World Example

A serving system generates 2,000 output tokens per second across active requests.

## Practical Implementation

```python
tokens,seconds=2000,1
print(tokens/seconds)
```

## Expected Output

```text
2000.0
```

This numerical example was executed locally. It is not a live LLM evaluation.

## Common Mistakes

- Reporting a score without describing its test set and assumptions.
- Comparing model versions with different prompts or decoding settings.
- Assuming automated judges always agree with independent human reviewers.

## Troubleshooting

If an evaluation result is unexpected, inspect reference quality, scoring rubric, sampling, model version, prompts and statistical variation. Reproduce failed cases and separate model failures from evaluation-tool failures.

## Interview Questions

### Q: What is throughput?
> level: Basic | type: Definition

Throughput measures completed work per unit time, such as requests per second or generated tokens per second, under a specified workload and concurrency.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

A serving system generates 2,000 output tokens per second across active requests.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is throughput?</summary>

**Answer:** Throughput measures completed work per unit time, such as requests per second or generated tokens per second, under a specified workload and concurrency.

</details>

## Practice

1. Explain the definition without reading it.
2. Create two small test cases and describe expected results.
3. Identify a limitation of the metric or optimization technique.

## Summary

- Throughput measures completed work per unit time, such as requests per second or generated tokens per second, under a specified workload and concurrency.
- A serving system generates 2,000 output tokens per second across active requests.
