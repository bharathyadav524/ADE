---
id: c15-t030
title: "What is time to first token?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [llm-evaluation, what-is-time-to-first-token]
objectives:
  - Explain the evaluation or optimization concept accurately.
  - Apply a practical example and identify an appropriate metric.
prerequisites: [c15-t029]
related: [c15-t031]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide review draft; detailed independent evaluation pending.
---

## Interview Question

**What is time to first token?**

## Short Interview Definition

Time to first token (TTFT) is elapsed time from request initiation to the first generated output token or chunk, indicating initial responsiveness for streaming interfaces.

## Technical Definition

Time to first token (TTFT) is elapsed time from request initiation to the first generated output token or chunk, indicating initial responsiveness for streaming interfaces.

## Detailed Explanation

Time to first token (TTFT) is elapsed time from request initiation to the first generated output token or chunk, indicating initial responsiveness for streaming interfaces.

**Practical scenario:** A streaming chatbot displays its first token after 0.6 seconds.

## Simple Explanation

Think about checking whether an AI assistant is useful and trustworthy. We need to compare what the assistant produced with what the task actually requires. In this lesson: A streaming chatbot displays its first token after 0.6 seconds.

## Why It Matters

Time to first token (TTFT) is elapsed time from request initiation to the first generated output token or chunk, indicating initial responsiveness for streaming interfaces. A model's fluency is not enough to establish factual quality, safety or operational suitability.

## How It Works Internally

1. **Define the evaluation target.** Decide which outcome, behavior or resource cost matters.
2. **Gather evidence.** Use representative requests, trusted references and consistent model settings.
3. **Measure.** Apply the method described here: Time to first token (TTFT) is elapsed time from request initiation to the first generated output token or chunk, indicating initial responsiveness for streaming interfaces.
4. **Interpret.** Compare against a baseline and investigate errors rather than relying on one score.

## Visual Explanation

This diagram shows how **What is time to first token?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  R["request"] --> Q["queue wait"] --> PF["prefill: process prompt<br/>(time to first token)"] --> DEC["decode: tokens/sec"] --> DONE["response complete"]
  NOTE["latency = time for one request<br/>throughput = requests or tokens per second overall"] -.-> DEC
```

## Real-World Example

A streaming chatbot displays its first token after 0.6 seconds.

## Practical Implementation

```python
request_time,first_token=1.0,1.6
print(round(first_token-request_time,2))
```

## Expected Output

```text
0.6
```

This numerical example was executed locally. It is not a live LLM evaluation.

## Common Mistakes

- Reporting a score without describing its test set and assumptions.
- Comparing model versions with different prompts or decoding settings.
- Assuming automated judges always agree with independent human reviewers.

## Troubleshooting

If an evaluation result is unexpected, inspect reference quality, scoring rubric, sampling, model version, prompts and statistical variation. Reproduce failed cases and separate model failures from evaluation-tool failures.

## Interview Questions

### Q: What is time to first token?
> level: Basic | type: Definition

Time to first token (TTFT) is elapsed time from request initiation to the first generated output token or chunk, indicating initial responsiveness for streaming interfaces.

### Q: Give a practical example.
> level: Intermediate | type: Scenario-based

A streaming chatbot displays its first token after 0.6 seconds.

## Check Your Understanding

<details>
<summary>What is the key idea behind what is time to first token?</summary>

**Answer:** Time to first token (TTFT) is elapsed time from request initiation to the first generated output token or chunk, indicating initial responsiveness for streaming interfaces.

</details>

## Practice

1. Explain the definition without reading it.
2. Create two small test cases and describe expected results.
3. Identify a limitation of the metric or optimization technique.

## Summary

- Time to first token (TTFT) is elapsed time from request initiation to the first generated output token or chunk, indicating initial responsiveness for streaming interfaces.
- A streaming chatbot displays its first token after 0.6 seconds.
