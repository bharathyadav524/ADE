---
id: c29-t031
title: "APIs (NoSQL, MongoDB, Cassandra, Gremlin, Table)"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-storage, databases, apis-nosql-mongodb-cassandra-gremlin-table]
objectives:
  - "Explain APIs (NoSQL, MongoDB, Cassandra, Gremlin, Table) clearly in an interview."
  - "Choose the right Azure service and validate it in production."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Topic-specific course review draft.
---
## Interview Question

**APIs (NoSQL, MongoDB, Cassandra, Gremlin, Table)**

## Short Interview Definition

Cosmos DB offers APIs such as NoSQL, MongoDB, Cassandra, Gremlin and Table, with compatibility and feature differences.

## Technical Definition

API choice determines wire protocol, data model, query behavior and migration approach; API availability varies by account type.

## Detailed Explanation

**What it means:** Cosmos DB offers APIs such as NoSQL, MongoDB, Cassandra, Gremlin and Table, with compatibility and feature differences.

**What happens under the hood:** API choice determines wire protocol, data model, query behavior and migration approach; API availability varies by account type.

**When to use it:** Use NoSQL API for JSON documents or MongoDB API for compatible applications.

**Design trade-off:** Assuming all APIs support identical SQL syntax, throughput and features.

## Simple Explanation

Think about the job the service must do. Cosmos DB offers APIs such as NoSQL, MongoDB, Cassandra, Gremlin and Table, with compatibility and feature differences. The important choice is whether its performance, access pattern and failure behavior match your application.

## Why It Matters

Use NoSQL API for JSON documents or MongoDB API for compatible applications. A wrong storage or database choice can increase latency, costs or recovery risk.

## How It Works Internally

1. Select the service, region, tier and identity based on workload requirements.
2. API choice determines wire protocol, data model, query behavior and migration approach; API availability varies by account type.
3. Read or write data using the supported API and verify the access pattern.
4. Test failures, monitor performance/cost and confirm recovery behavior.

## Visual Explanation

This diagram shows how **APIs (NoSQL, MongoDB, Cassandra, Gremlin, Table)** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

Use NoSQL API for JSON documents or MongoDB API for compatible applications.

## Common Mistakes

- Assuming all APIs support identical SQL syntax, throughput and features.
- Ignoring service limits, recovery objectives or least-privilege access.

## Troubleshooting

**Symptom to investigate:** Assuming all APIs support identical SQL syntax, throughput and features.

Check the selected SKU/region, effective RBAC and network access, request error/status, and service metrics. Reproduce with a minimal request, then compare the result with expected data and recovery behavior.

## Interview Questions

### Q: APIs (NoSQL, MongoDB, Cassandra, Gremlin, Table)?
> level: Basic | type: Definition

Cosmos DB offers APIs such as NoSQL, MongoDB, Cassandra, Gremlin and Table, with compatibility and feature differences.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

API choice determines wire protocol, data model, query behavior and migration approach; API availability varies by account type.

### Q: When would you use it and what could go wrong?
> level: Advanced | type: Scenario-based

Use NoSQL API for JSON documents or MongoDB API for compatible applications. **Risk:** Assuming all APIs support identical SQL syntax, throughput and features.

## Check Your Understanding

<details>
<summary>What is the key pitfall with apis (nosql, mongodb, cassandra, gremlin, table)?</summary>

**Answer:** Assuming all APIs support identical SQL syntax, throughput and features.

</details>

## Practice

1. Match a graph, document and wide-column workload to an API.
2. Describe how to validate security, performance and failure recovery for this scenario.

## Summary

- Cosmos DB offers APIs such as NoSQL, MongoDB, Cassandra, Gremlin and Table, with compatibility and feature differences.
- API choice determines wire protocol, data model, query behavior and migration approach; API availability varies by account type.
- **Avoid:** Assuming all APIs support identical SQL syntax, throughput and features.
