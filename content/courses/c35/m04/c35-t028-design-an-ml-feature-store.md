---
id: c35-t028
title: "Design an ML feature store"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, design-an-ml-feature-store]
objectives:
  - "Explain Design an ML feature store in a system design interview."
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

**Design an ML feature store**

## Short Interview Definition

A feature store manages reusable ML features with offline history and online low-latency access.

## Technical Definition

Pipelines compute point-in-time-correct offline features, materialize latest values online and version definitions.

## Detailed Explanation

**Concept:** A feature store manages reusable ML features with offline history and online low-latency access.

**Mechanism / architecture:** Pipelines compute point-in-time-correct offline features, materialize latest values online and version definitions.

**Use case:** Use 30-day transaction count for training and live fraud scoring.

**Failure/trade-off:** Feature leakage from joining future data into historical training.

## Simple Explanation

A feature store manages reusable ML features with offline history and online low-latency access. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

Use 30-day transaction count for training and live fraud scoring. Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. Pipelines compute point-in-time-correct offline features, materialize latest values online and version definitions.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

This diagram shows how **Design an ML feature store** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  P["feature pipelines"] --> OFF[("offline store<br/>history for training")]
  P --> ON[("online store<br/>latest values, ms lookup")]
  OFF --> TR["training (point-in-time joins)"]
  ON --> INF["real-time inference"]
```

## Real-World Example

Use 30-day transaction count for training and live fraud scoring.

## Worked Example / Reference

```text
Offline feature: count of transactions in [t-30d,t); Online feature: same definition updated continuously
```

Illustrative assumptions; verify with workload measurements.

## Common Mistakes

- Feature leakage from joining future data into historical training.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** Feature leakage from joining future data into historical training.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: Design an ML feature store?
> level: Basic | type: Definition

A feature store manages reusable ML features with offline history and online low-latency access.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

Pipelines compute point-in-time-correct offline features, materialize latest values online and version definitions.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

Use 30-day transaction count for training and live fraud scoring. **Risk:** Feature leakage from joining future data into historical training.

## Check Your Understanding

<details>
<summary>What is a key design failure for design an ml feature store?</summary>

**Answer:** Feature leakage from joining future data into historical training.

</details>

## Practice

1. Design offline/online consistency and point-in-time join tests.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- A feature store manages reusable ML features with offline history and online low-latency access.
- Pipelines compute point-in-time-correct offline features, materialize latest values online and version definitions.
- **Avoid:** Feature leakage from joining future data into historical training.
