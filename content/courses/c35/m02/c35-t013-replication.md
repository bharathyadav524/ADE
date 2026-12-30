---
id: c35-t013
title: "Replication"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, replication]
objectives:
  - "Explain Replication in a system design interview."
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

**Replication**

## Short Interview Definition

Replication maintains copies of data for availability, reads or disaster recovery.

## Technical Definition

Synchronous replication waits for replica acknowledgement; asynchronous replication trades potential lag for lower write latency.

## Detailed Explanation

**Concept:** Replication maintains copies of data for availability, reads or disaster recovery.

**Mechanism / architecture:** Synchronous replication waits for replica acknowledgement; asynchronous replication trades potential lag for lower write latency.

**Use case:** Use read replicas for reporting and async geo replica for DR.

**Failure/trade-off:** Assuming replicas are backups or async replication has zero RPO.

## Simple Explanation

Replication maintains copies of data for availability, reads or disaster recovery. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

Use read replicas for reporting and async geo replica for DR. Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. Synchronous replication waits for replica acknowledgement; asynchronous replication trades potential lag for lower write latency.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

This diagram shows how **Replication** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  APP["writes"] --> P[("primary")]
  P -->|"replicate"| R1[("replica 1 - reads")]
  P -->|"replicate"| R2[("replica 2 - other region DR")]
  RD["read traffic"] --> R1
```

## Real-World Example

Use read replicas for reporting and async geo replica for DR.

## Common Mistakes

- Assuming replicas are backups or async replication has zero RPO.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** Assuming replicas are backups or async replication has zero RPO.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: Replication?
> level: Basic | type: Definition

Replication maintains copies of data for availability, reads or disaster recovery.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

Synchronous replication waits for replica acknowledgement; asynchronous replication trades potential lag for lower write latency.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

Use read replicas for reporting and async geo replica for DR. **Risk:** Assuming replicas are backups or async replication has zero RPO.

## Check Your Understanding

<details>
<summary>What is a key design failure for replication?</summary>

**Answer:** Assuming replicas are backups or async replication has zero RPO.

</details>

## Practice

1. Define failover, lag monitoring and restore tests.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- Replication maintains copies of data for availability, reads or disaster recovery.
- Synchronous replication waits for replica acknowledgement; asynchronous replication trades potential lag for lower write latency.
- **Avoid:** Assuming replicas are backups or async replication has zero RPO.
