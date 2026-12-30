---
id: c35-t012
title: "Databases and sharding"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, databases-and-sharding]
objectives:
  - "Explain Databases and sharding in a system design interview."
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

**Databases and sharding**

## Short Interview Definition

Sharding splits data across partitions to scale storage and write throughput.

## Technical Definition

A shard key maps records to nodes; cross-shard joins and rebalancing become harder; skew creates hot shards.

## Detailed Explanation

**Concept:** Sharding splits data across partitions to scale storage and write throughput.

**Mechanism / architecture:** A shard key maps records to nodes; cross-shard joins and rebalancing become harder; skew creates hot shards.

**Use case:** Shard multi-tenant events by tenant_id when distribution is balanced.

**Failure/trade-off:** Choosing a low-cardinality or skewed shard key.

## Simple Explanation

Sharding splits data across partitions to scale storage and write throughput. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

Shard multi-tenant events by tenant_id when distribution is balanced. Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. A shard key maps records to nodes; cross-shard joins and rebalancing become harder; skew creates hot shards.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

This diagram shows how **Databases and sharding** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  K["customer_id"] --> H["hash(id) % 3"]
  H --> S0[("shard 0")]
  H --> S1[("shard 1")]
  H --> S2[("shard 2")]
```

## Real-World Example

Shard multi-tenant events by tenant_id when distribution is balanced.

## Common Mistakes

- Choosing a low-cardinality or skewed shard key.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** Choosing a low-cardinality or skewed shard key.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: Databases and sharding?
> level: Basic | type: Definition

Sharding splits data across partitions to scale storage and write throughput.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

A shard key maps records to nodes; cross-shard joins and rebalancing become harder; skew creates hot shards.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

Shard multi-tenant events by tenant_id when distribution is balanced. **Risk:** Choosing a low-cardinality or skewed shard key.

## Check Your Understanding

<details>
<summary>What is a key design failure for databases and sharding?</summary>

**Answer:** Choosing a low-cardinality or skewed shard key.

</details>

## Practice

1. Estimate shard count and rebalancing strategy.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- Sharding splits data across partitions to scale storage and write throughput.
- A shard key maps records to nodes; cross-shard joins and rebalancing become harder; skew creates hot shards.
- **Avoid:** Choosing a low-cardinality or skewed shard key.
