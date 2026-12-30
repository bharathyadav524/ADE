---
id: c35-t003
title: "Scalability"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, scalability]
objectives:
  - "Explain Scalability in a system design interview."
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

**Scalability**

## Short Interview Definition

Scalability is the ability to handle growing workload while maintaining acceptable performance and cost.

## Technical Definition

Vertical scaling increases resource size; horizontal scaling adds replicas/partitions; identify stateless versus stateful bottlenecks.

## Detailed Explanation

**Concept:** Scalability is the ability to handle growing workload while maintaining acceptable performance and cost.

**Mechanism / architecture:** Vertical scaling increases resource size; horizontal scaling adds replicas/partitions; identify stateless versus stateful bottlenecks.

**Use case:** Increase API replicas and Kafka partitions as traffic grows from 100 to 1,000 requests/sec.

**Failure/trade-off:** Scaling compute when the database or hot partition is the bottleneck.

## Simple Explanation

Scalability is the ability to handle growing workload while maintaining acceptable performance and cost. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

Increase API replicas and Kafka partitions as traffic grows from 100 to 1,000 requests/sec. Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. Vertical scaling increases resource size; horizontal scaling adds replicas/partitions; identify stateless versus stateful bottlenecks.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

This diagram shows how **Scalability** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  subgraph V["Vertical scaling"]
    S1["4 vCPU"] --> S2["16 vCPU (bigger machine, limit)"]
  end
  subgraph H["Horizontal scaling"]
    LB["load balancer"] --> A["node 1"]
    LB --> B["node 2"]
    LB --> C["node N"]
  end
```

## Real-World Example

Increase API replicas and Kafka partitions as traffic grows from 100 to 1,000 requests/sec.

## Common Mistakes

- Scaling compute when the database or hot partition is the bottleneck.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** Scaling compute when the database or hot partition is the bottleneck.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: Scalability?
> level: Basic | type: Definition

Scalability is the ability to handle growing workload while maintaining acceptable performance and cost.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

Vertical scaling increases resource size; horizontal scaling adds replicas/partitions; identify stateless versus stateful bottlenecks.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

Increase API replicas and Kafka partitions as traffic grows from 100 to 1,000 requests/sec. **Risk:** Scaling compute when the database or hot partition is the bottleneck.

## Check Your Understanding

<details>
<summary>What is a key design failure for scalability?</summary>

**Answer:** Scaling compute when the database or hot partition is the bottleneck.

</details>

## Practice

1. Calculate throughput per replica and headroom.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- Scalability is the ability to handle growing workload while maintaining acceptable performance and cost.
- Vertical scaling increases resource size; horizontal scaling adds replicas/partitions; identify stateless versus stateful bottlenecks.
- **Avoid:** Scaling compute when the database or hot partition is the bottleneck.
