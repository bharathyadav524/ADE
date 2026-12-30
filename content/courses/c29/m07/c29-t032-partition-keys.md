---
id: c29-t032
title: "Partition keys"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-storage, databases, partition-keys]
objectives:
  - "Explain Partition keys clearly in an interview."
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

**Partition keys**

## Short Interview Definition

A Cosmos DB partition key distributes items and determines efficient logical partition queries.

## Technical Definition

Items with same key share logical partition; hot keys overload partitions and cross-partition queries cost more RUs.

## Detailed Explanation

**What it means:** A Cosmos DB partition key distributes items and determines efficient logical partition queries.

**What happens under the hood:** Items with same key share logical partition; hot keys overload partitions and cross-partition queries cost more RUs.

**When to use it:** Use tenant_id when tenant distribution is balanced and most queries are tenant-scoped.

**Design trade-off:** Choosing a constant or highly skewed key that creates hot partitions.

## Simple Explanation

Think about the job the service must do. A Cosmos DB partition key distributes items and determines efficient logical partition queries. The important choice is whether its performance, access pattern and failure behavior match your application.

## Why It Matters

Use tenant_id when tenant distribution is balanced and most queries are tenant-scoped. A wrong storage or database choice can increase latency, costs or recovery risk.

## How It Works Internally

1. Select the service, region, tier and identity based on workload requirements.
2. Items with same key share logical partition; hot keys overload partitions and cross-partition queries cost more RUs.
3. Read or write data using the supported API and verify the access pattern.
4. Test failures, monitor performance/cost and confirm recovery behavior.

## Visual Explanation

Concept map for **Partition keys**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Storage & Databases<br/>module: Cosmos DB"] --> T(["Partition keys"])
  T --> D["What it is<br/>Items with same key share logical<br/>partition, hot keys overload<br/>partitions and cross-partition<br/>queries cost more RUs."]
  T --> W["Why it matters<br/>Use tenant_id when tenant<br/>distribution is balanced and most<br/>queries are tenant-scoped."]
  D --> E["Real example<br/>Use tenant_id when tenant<br/>distribution is balanced and most<br/>queries are tenant-scoped."]
  D --> M["Watch out<br/>Choosing a constant or highly<br/>skewed key that creates hot<br/>partitions."]
```

## Real-World Example

Use tenant_id when tenant distribution is balanced and most queries are tenant-scoped.

## Platform Syntax Reference

```text
Partition key = tenant_id; point read requires (id, tenant_id); avoid skewed keys
```

**Reference only, not executed:** Adapt account names, endpoints, permissions and versions.

## Common Mistakes

- Choosing a constant or highly skewed key that creates hot partitions.
- Ignoring service limits, recovery objectives or least-privilege access.

## Troubleshooting

**Symptom to investigate:** Choosing a constant or highly skewed key that creates hot partitions.

Check the selected SKU/region, effective RBAC and network access, request error/status, and service metrics. Reproduce with a minimal request, then compare the result with expected data and recovery behavior.

## Interview Questions

### Q: Partition keys?
> level: Basic | type: Definition

A Cosmos DB partition key distributes items and determines efficient logical partition queries.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Items with same key share logical partition; hot keys overload partitions and cross-partition queries cost more RUs.

### Q: When would you use it and what could go wrong?
> level: Advanced | type: Scenario-based

Use tenant_id when tenant distribution is balanced and most queries are tenant-scoped. **Risk:** Choosing a constant or highly skewed key that creates hot partitions.

## Check Your Understanding

<details>
<summary>What is the key pitfall with partition keys?</summary>

**Answer:** Choosing a constant or highly skewed key that creates hot partitions.

</details>

## Practice

1. Estimate cardinality, query patterns and hot-key risk for 1M events/day.
2. Describe how to validate security, performance and failure recovery for this scenario.

## Summary

- A Cosmos DB partition key distributes items and determines efficient logical partition queries.
- Items with same key share logical partition; hot keys overload partitions and cross-partition queries cost more RUs.
- **Avoid:** Choosing a constant or highly skewed key that creates hot partitions.
