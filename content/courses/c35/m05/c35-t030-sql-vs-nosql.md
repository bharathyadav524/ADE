---
id: c35-t030
title: "SQL vs NoSQL"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, sql-vs-nosql]
objectives:
  - "Explain SQL vs NoSQL in a system design interview."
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

**SQL vs NoSQL**

## Short Interview Definition

SQL databases favor relational transactions/joins; NoSQL stores offer flexible models and scaling trade-offs.

## Technical Definition

Choose by access patterns, consistency, query complexity, partitioning and operational maturity, not hype.

## Detailed Explanation

**Concept:** SQL databases favor relational transactions/joins; NoSQL stores offer flexible models and scaling trade-offs.

**Mechanism / architecture:** Choose by access patterns, consistency, query complexity, partitioning and operational maturity, not hype.

**Use case:** Use Azure SQL for orders and Cosmos DB for globally distributed user profiles.

**Failure/trade-off:** Using NoSQL for complex cross-partition joins or SQL for massive key-value throughput without sizing.

## Simple Explanation

SQL databases favor relational transactions/joins; NoSQL stores offer flexible models and scaling trade-offs. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

Use Azure SQL for orders and Cosmos DB for globally distributed user profiles. Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. Choose by access patterns, consistency, query complexity, partitioning and operational maturity, not hype.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

This diagram shows how **SQL vs NoSQL** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  subgraph REL["Relational (SQL)"]
    T1["customers table<br/>id | name"] ---|"foreign key"| T2["orders table<br/>id | customer_id | amount"]
  end
  subgraph NOSQL["Non-relational (NoSQL)"]
    D1["Document<br/>{id, name, orders:[...]}"]
    KV["Key-value<br/>user:42 -> session"]
    G["Graph<br/>nodes + edges"]
  end
```

## Real-World Example

Use Azure SQL for orders and Cosmos DB for globally distributed user profiles.

## Common Mistakes

- Using NoSQL for complex cross-partition joins or SQL for massive key-value throughput without sizing.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** Using NoSQL for complex cross-partition joins or SQL for massive key-value throughput without sizing.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: SQL vs NoSQL?
> level: Basic | type: Definition

SQL databases favor relational transactions/joins; NoSQL stores offer flexible models and scaling trade-offs.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

Choose by access patterns, consistency, query complexity, partitioning and operational maturity, not hype.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

Use Azure SQL for orders and Cosmos DB for globally distributed user profiles. **Risk:** Using NoSQL for complex cross-partition joins or SQL for massive key-value throughput without sizing.

## Check Your Understanding

<details>
<summary>What is a key design failure for sql vs nosql?</summary>

**Answer:** Using NoSQL for complex cross-partition joins or SQL for massive key-value throughput without sizing.

</details>

## Practice

1. Compare three workloads and their required queries.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- SQL databases favor relational transactions/joins; NoSQL stores offer flexible models and scaling trade-offs.
- Choose by access patterns, consistency, query complexity, partitioning and operational maturity, not hype.
- **Avoid:** Using NoSQL for complex cross-partition joins or SQL for massive key-value throughput without sizing.
