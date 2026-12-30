---
id: c35-t005
title: "Reliability"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, reliability]
objectives:
  - "Explain Reliability in a system design interview."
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

**Reliability**

## Short Interview Definition

Reliability means consistently producing correct results despite failures, not merely staying online.

## Technical Definition

Use durable queues, retries with backoff, idempotency, checkpoints, reconciliation and data-quality gates.

## Detailed Explanation

**Concept:** Reliability means consistently producing correct results despite failures, not merely staying online.

**Mechanism / architecture:** Use durable queues, retries with backoff, idempotency, checkpoints, reconciliation and data-quality gates.

**Use case:** A payments pipeline replays events after failure without double charging.

**Failure/trade-off:** Equating HTTP 200 with correct business results.

## Simple Explanation

Reliability means consistently producing correct results despite failures, not merely staying online. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

A payments pipeline replays events after failure without double charging. Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. Use durable queues, retries with backoff, idempotency, checkpoints, reconciliation and data-quality gates.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

This diagram shows how **Reliability** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SLI["SLI: % successful requests < 300 ms"] --> SLO["SLO: 99.9% per 30 days"]
  SLO --> EB["error budget: 43 min downtime/month"]
  SLO --> SLA["SLA: contract with penalties (looser than SLO)"]
```

## Real-World Example

A payments pipeline replays events after failure without double charging.

## Common Mistakes

- Equating HTTP 200 with correct business results.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** Equating HTTP 200 with correct business results.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: Reliability?
> level: Basic | type: Definition

Reliability means consistently producing correct results despite failures, not merely staying online.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

Use durable queues, retries with backoff, idempotency, checkpoints, reconciliation and data-quality gates.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

A payments pipeline replays events after failure without double charging. **Risk:** Equating HTTP 200 with correct business results.

## Check Your Understanding

<details>
<summary>What is a key design failure for reliability?</summary>

**Answer:** Equating HTTP 200 with correct business results.

</details>

## Practice

1. Design a retry and deduplication failure test.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- Reliability means consistently producing correct results despite failures, not merely staying online.
- Use durable queues, retries with backoff, idempotency, checkpoints, reconciliation and data-quality gates.
- **Avoid:** Equating HTTP 200 with correct business results.
