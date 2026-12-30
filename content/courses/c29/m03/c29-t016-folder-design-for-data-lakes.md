---
id: c29-t016
title: "Folder design for data lakes"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-storage, databases, folder-design-for-data-lakes]
objectives:
  - "Explain Folder design for data lakes clearly in an interview."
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

**Folder design for data lakes**

## Short Interview Definition

A lake folder design organizes data by lifecycle, source, entity and partition so it can be secured and queried efficiently.

## Technical Definition

Use raw/bronze/silver/gold or separate containers; partition by sensible dates, avoid high-cardinality tiny folders and maintain clear ownership.

## Detailed Explanation

**What it means:** A lake folder design organizes data by lifecycle, source, entity and partition so it can be secured and queried efficiently.

**What happens under the hood:** Use raw/bronze/silver/gold or separate containers; partition by sensible dates, avoid high-cardinality tiny folders and maintain clear ownership.

**When to use it:** raw/erp/orders/ingest_date=2026-12-30 and curated/sales/date=2026-12-30.

**Design trade-off:** Partitioning by customer_id when there are millions of small customer folders.

## Simple Explanation

Think about the job the service must do. A lake folder design organizes data by lifecycle, source, entity and partition so it can be secured and queried efficiently. The important choice is whether its performance, access pattern and failure behavior match your application.

## Why It Matters

raw/erp/orders/ingest_date=2026-12-30 and curated/sales/date=2026-12-30. A wrong storage or database choice can increase latency, costs or recovery risk.

## How It Works Internally

1. Select the service, region, tier and identity based on workload requirements.
2. Use raw/bronze/silver/gold or separate containers; partition by sensible dates, avoid high-cardinality tiny folders and maintain clear ownership.
3. Read or write data using the supported API and verify the access pattern.
4. Test failures, monitor performance/cost and confirm recovery behavior.

## Visual Explanation

Concept map for **Folder design for data lakes**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Storage & Databases<br/>module: ADLS Gen2"] --> T(["Folder design for data lakes"])
  T --> D["What it is<br/>Use raw/bronze/silver/gold or<br/>separate containers, partition by<br/>sensible dates, avoid<br/>high-cardinality tiny folders and<br/>..."]
  T --> W["Why it matters<br/>raw/erp/orders/ingest_date=2026-12-30<br/>and curated/sales/date=2026-12-30."]
  D --> E["Real example<br/>raw/erp/orders/ingest_date=2026-12-30<br/>and curated/sales/date=2026-12-30."]
  D --> M["Watch out<br/>Partitioning by customer_id when<br/>there are millions of small<br/>customer folders."]
```

## Real-World Example

raw/erp/orders/ingest_date=2026-12-30 and curated/sales/date=2026-12-30.

## Platform Syntax Reference

```text
raw/erp/orders/ingest_date=2026-12-30/part-0001.parquet
```

**Reference only, not executed:** Adapt account names, endpoints, permissions and versions.

## Common Mistakes

- Partitioning by customer_id when there are millions of small customer folders.
- Ignoring service limits, recovery objectives or least-privilege access.

## Troubleshooting

**Symptom to investigate:** Partitioning by customer_id when there are millions of small customer folders.

Check the selected SKU/region, effective RBAC and network access, request error/status, and service metrics. Reproduce with a minimal request, then compare the result with expected data and recovery behavior.

## Interview Questions

### Q: Folder design for data lakes?
> level: Basic | type: Definition

A lake folder design organizes data by lifecycle, source, entity and partition so it can be secured and queried efficiently.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Use raw/bronze/silver/gold or separate containers; partition by sensible dates, avoid high-cardinality tiny folders and maintain clear ownership.

### Q: When would you use it and what could go wrong?
> level: Advanced | type: Scenario-based

raw/erp/orders/ingest_date=2026-12-30 and curated/sales/date=2026-12-30. **Risk:** Partitioning by customer_id when there are millions of small customer folders.

## Check Your Understanding

<details>
<summary>What is the key pitfall with folder design for data lakes?</summary>

**Answer:** Partitioning by customer_id when there are millions of small customer folders.

</details>

## Practice

1. Propose paths, ACL boundaries and retention for a three-layer sales lake.
2. Describe how to validate security, performance and failure recovery for this scenario.

## Summary

- A lake folder design organizes data by lifecycle, source, entity and partition so it can be secured and queried efficiently.
- Use raw/bronze/silver/gold or separate containers; partition by sensible dates, avoid high-cardinality tiny folders and maintain clear ownership.
- **Avoid:** Partitioning by customer_id when there are millions of small customer folders.
