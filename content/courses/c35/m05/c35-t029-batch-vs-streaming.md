---
id: c35-t029
title: "Batch vs streaming"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, batch-vs-streaming]
objectives:
  - "Explain Batch vs streaming in a system design interview."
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

**Batch vs streaming**

## Short Interview Definition

Batch is efficient for bounded periodic work; streaming reduces freshness delay but adds state and operational complexity.

## Technical Definition

Compare freshness SLA, volume, late events, recovery and cost; micro-batch may be sufficient for minute-level needs.

## Detailed Explanation

**Concept:** Batch is efficient for bounded periodic work; streaming reduces freshness delay but adds state and operational complexity.

**Mechanism / architecture:** Compare freshness SLA, volume, late events, recovery and cost; micro-batch may be sufficient for minute-level needs.

**Use case:** Nightly finance reconciliation uses batch; fraud alerts use streaming.

**Failure/trade-off:** Choosing streaming for a report updated once daily.

## Simple Explanation

Batch is efficient for bounded periodic work; streaming reduces freshness delay but adds state and operational complexity. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

Nightly finance reconciliation uses batch; fraud alerts use streaming. Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. Compare freshness SLA, volume, late events, recovery and cost; micro-batch may be sufficient for minute-level needs.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

This diagram shows how **Batch vs streaming** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  subgraph B["Batch"]
    F[("files for the day")] --> J["job at 02:00"] --> R1["report ready next morning"]
  end
  subgraph S["Streaming"]
    E["events continuously"] --> P["stream processor"] --> R2["dashboard updated in seconds"]
  end
```

## Real-World Example

Nightly finance reconciliation uses batch; fraud alerts use streaming.

## Common Mistakes

- Choosing streaming for a report updated once daily.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** Choosing streaming for a report updated once daily.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: Batch vs streaming?
> level: Basic | type: Definition

Batch is efficient for bounded periodic work; streaming reduces freshness delay but adds state and operational complexity.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

Compare freshness SLA, volume, late events, recovery and cost; micro-batch may be sufficient for minute-level needs.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

Nightly finance reconciliation uses batch; fraud alerts use streaming. **Risk:** Choosing streaming for a report updated once daily.

## Check Your Understanding

<details>
<summary>What is a key design failure for batch vs streaming?</summary>

**Answer:** Choosing streaming for a report updated once daily.

</details>

## Practice

1. Create decision matrix for 1s, 5m and 24h SLAs.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- Batch is efficient for bounded periodic work; streaming reduces freshness delay but adds state and operational complexity.
- Compare freshness SLA, volume, late events, recovery and cost; micro-batch may be sufficient for minute-level needs.
- **Avoid:** Choosing streaming for a report updated once daily.
