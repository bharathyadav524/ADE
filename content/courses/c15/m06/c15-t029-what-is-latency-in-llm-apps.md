---
id: c15-t029
title: "What is latency in LLM apps?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-evaluation, what-is-latency-in-llm-apps]
objectives:
  - Explain the evaluation or optimization concept accurately.
  - Apply a practical example and identify an appropriate metric.
prerequisites: [c15-t028]
related: [c15-t030]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; detailed independent evaluation pending.
---

## Interview Question

**What is latency in LLM apps?**

## Short Interview Definition

Latency is elapsed time from request initiation to a response milestone or completion, including networking, retrieval, queuing and generation as defined by the measurement.

## Technical Definition

Latency is elapsed time from request initiation to a response milestone or completion, including networking, retrieval, queuing and generation as defined by the measurement.

## Detailed Explanation

Latency is elapsed time from request initiation to a response milestone or completion, including networking, retrieval, queuing and generation as defined by the measurement.

**Practical scenario:** A user waits 2.4 seconds from sending a question to receiving the complete answer.

## Simple Explanation

Think about checking whether an AI assistant is useful and trustworthy. We need to compare what the assistant produced with what the task actually requires. In this lesson: A user waits 2.4 seconds from sending a question to receiving the complete answer.

## Why It Matters

Latency is elapsed time from request initiation to a response milestone or completion, including networking, retrieval, queuing and generation as defined by the measurement. A model's fluency is not enough to establish factual quality, safety or operational suitability.

## How It Works Internally

1. **Define the evaluation target.** Decide which outcome, behavior or resource cost matters.
2. **Gather evidence.** Use representative requests, trusted references and consistent model settings.
3. **Measure.** Apply the method described here: Latency is elapsed time from request initiation to a response milestone or completion, including networking, retrieval, queuing and generation as defined by the measurement.
4. **Interpret.** Compare against a baseline and investigate errors rather than relying on one score.

## Visual Explanation

This diagram shows how **What is latency in LLM apps?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  R["request"] --> Q["queue wait"] --> PF["prefill: process prompt<br/>(time to first token)"] --> DEC["decode: tokens/sec"] --> DONE["response complete"]
  NOTE["latency = time for one request<br/>throughput = requests or tokens per second overall"] -.-> DEC
```

## Real-World Example

A user waits 2.4 seconds from sending a question to receiving the complete answer.

## Practical Implementation

```python
start,end=0.0,2.4
print(end-start)
```

## Expected Output

```text
2.4
```

This numerical example was executed locally. It is not a live LLM evaluation.

## Common Mistakes

- Reporting a score without describing its test set and assumptions.
- Comparing model versions with different prompts or decoding settings.
- Assuming automated judges always agree with independent human reviewers.

## Troubleshooting

If an evaluation result is unexpected, inspect reference quality, scoring rubric, sampling, model version, prompts and statistical variation. Reproduce failed cases and separate model failures from evaluation-tool failures.

## Interview Questions

### Q: What is latency in LLM apps?
> level: Basic | type: Definition

Latency is elapsed time from request initiation to a response milestone or completion, including networking, retrieval, queuing and generation as defined by the measurement.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

A user waits 2.4 seconds from sending a question to receiving the complete answer.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is latency in llm apps?</summary>

**Answer:** Latency is elapsed time from request initiation to a response milestone or completion, including networking, retrieval, queuing and generation as defined by the measurement.

</details>

## Practice

1. Explain the definition without reading it.
2. Create two small test cases and describe expected results.
3. Identify a limitation of the metric or optimization technique.

## Summary

- Latency is elapsed time from request initiation to a response milestone or completion, including networking, retrieval, queuing and generation as defined by the measurement.
- A user waits 2.4 seconds from sending a question to receiving the complete answer.
