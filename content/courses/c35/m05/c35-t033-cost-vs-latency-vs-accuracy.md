---
id: c35-t033
title: "Cost vs latency vs accuracy"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, cost-vs-latency-vs-accuracy]
objectives:
  - "Explain Cost vs latency vs accuracy in a system design interview."
  - "Evaluate scale, reliability, security and cost trade-offs."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Course 35 review draft.
---
## Interview Question

**Cost vs latency vs accuracy**

## Short Interview Definition

AI design balances latency, cost and accuracy through model choice, retrieval depth, caching and request budgets.

## Technical Definition

Measure p95 latency, tokens per request, retrieval recall and answer quality; use small model first and escalate hard queries.

## Detailed Explanation

**Concept:** AI design balances latency, cost and accuracy through model choice, retrieval depth, caching and request budgets.

**Mechanism / architecture:** Measure p95 latency, tokens per request, retrieval recall and answer quality; use small model first and escalate hard queries.

**Use case:** Use a small model for routine summaries and larger model for complex analysis.

**Failure/trade-off:** Optimizing token cost while hallucination rate increases.

## Simple Explanation

AI design balances latency, cost and accuracy through model choice, retrieval depth, caching and request budgets. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

Use a small model for routine summaries and larger model for complex analysis. Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. Measure p95 latency, tokens per request, retrieval recall and answer quality; use small model first and escalate hard queries.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

This diagram shows how **Cost vs latency vs accuracy** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  R["request"] --> Q["queue wait"] --> PF["prefill: process prompt<br/>(time to first token)"] --> DEC["decode: tokens/sec"] --> DONE["response complete"]
  NOTE["latency = time for one request<br/>throughput = requests or tokens per second overall"] -.-> DEC
```

## Real-World Example

Use a small model for routine summaries and larger model for complex analysis.

## Worked Example / Reference

```text
SLO example: p95<4s, groundedness>=0.9, cost<0.02 USD/request (illustrative, not a quoted price)
```

Illustrative assumptions; verify with workload measurements.

## Common Mistakes

- Optimizing token cost while hallucination rate increases.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** Optimizing token cost while hallucination rate increases.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: Cost vs latency vs accuracy?
> level: Basic | type: Definition

AI design balances latency, cost and accuracy through model choice, retrieval depth, caching and request budgets.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

Measure p95 latency, tokens per request, retrieval recall and answer quality; use small model first and escalate hard queries.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

Use a small model for routine summaries and larger model for complex analysis. **Risk:** Optimizing token cost while hallucination rate increases.

## Check Your Understanding

<details>
<summary>What is a key design failure for cost vs latency vs accuracy?</summary>

**Answer:** Optimizing token cost while hallucination rate increases.

</details>

## Practice

1. Plot three model configurations against SLO thresholds.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- AI design balances latency, cost and accuracy through model choice, retrieval depth, caching and request budgets.
- Measure p95 latency, tokens per request, retrieval recall and answer quality; use small model first and escalate hard queries.
- **Avoid:** Optimizing token cost while hallucination rate increases.
