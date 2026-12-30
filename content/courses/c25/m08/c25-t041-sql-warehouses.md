---
id: c25-t041
title: "SQL warehouses"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-databricks, sql-warehouses]
objectives:
  - "Explain SQL warehouses in an interview."
  - "Describe the implementation and operational risks."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Initial topic-specific review draft.
---

## Interview Question

**SQL warehouses**

## Short Interview Definition

SQL warehouses provide compute for Databricks SQL queries and BI workloads.

## Technical Definition

Serverless or classic/pro warehouses execute SQL independently of notebook clusters; scale and auto-stop control cost.

## Detailed Explanation

SQL warehouses provide compute for Databricks SQL queries and BI workloads. Serverless or classic/pro warehouses execute SQL independently of notebook clusters; scale and auto-stop control cost. In an enterprise implementation, define the owner, permissions, configuration and measurable success criteria before production rollout.

## Simple Explanation

Think of this as one part of a data platform workflow: sql warehouses leads to configure / authorize, then execute / evaluate, and finally observe / verify. Each step has a separate responsibility.

## Why It Matters

Connect Power BI to a SQL warehouse serving Gold Delta tables. Understanding sql warehouses helps you choose the right implementation and avoid avoidable production failures.

## How It Works Internally

1. Establish the required identity, input and configuration for sql warehouses.
2. Serverless or classic/pro warehouses execute SQL independently of notebook clusters; scale and auto-stop control cost.
3. Run or query the configured resource and inspect outputs, metrics or permissions.
4. Handle retries, failures and audit evidence before promoting to production.

## Visual Explanation

Concept map for **SQL warehouses**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Databricks<br/>module: Databricks SQL"] --> T(["SQL warehouses"])
  T --> D["What it is<br/>Serverless or classic/pro<br/>warehouses execute SQL<br/>independently of notebook<br/>clusters, scale and auto-stop<br/>control cost."]
  T --> W["Why it matters<br/>Connect Power BI to a SQL<br/>warehouse serving Gold Delta<br/>tables."]
  D --> E["Real example<br/>Connect Power BI to a SQL<br/>warehouse serving Gold Delta<br/>tables."]
  D --> M["Watch out<br/>Running BI queries on an<br/>interactive engineering cluster."]
```

## Real-World Example

Connect Power BI to a SQL warehouse serving Gold Delta tables.

## Platform Syntax Reference

```sql
SELECT order_date, SUM(amount) AS revenue FROM prod.gold.sales GROUP BY order_date ORDER BY order_date DESC;
```

**Not executed:** Reference syntax for Azure Databricks. Adapt workspace names, privileges, runtime version and resource paths before use.

## Common Mistakes

- Running BI queries on an interactive engineering cluster.
- Skipping a representative test with production-like data and permissions.

## Troubleshooting

If sql warehouses behaves unexpectedly, check the exact exception and affected run, verify identities and configuration, then compare the observed output with the expected result. Specifically watch for: running bi queries on an interactive engineering cluster.

## Interview Questions

### Q: SQL warehouses?
> level: Basic | type: Definition

SQL warehouses provide compute for Databricks SQL queries and BI workloads.

### Q: What happens internally?
> level: Intermediate | type: Scenario-based

Serverless or classic/pro warehouses execute SQL independently of notebook clusters; scale and auto-stop control cost.

### Q: Describe a production use case and a risk.
> level: Advanced | type: Scenario-based

Use case: Connect Power BI to a SQL warehouse serving Gold Delta tables. Risk: Running BI queries on an interactive engineering cluster.

## Check Your Understanding

<details>
<summary>What is the key production risk for sql warehouses?</summary>

**Answer:** Running BI queries on an interactive engineering cluster.

</details>

## Practice

1. Sketch the data or control flow for sql warehouses.
2. Explain how you would test this scenario: Connect Power BI to a SQL warehouse serving Gold Delta tables.

## Summary

- SQL warehouses provide compute for Databricks SQL queries and BI workloads.
- Serverless or classic/pro warehouses execute SQL independently of notebook clusters; scale and auto-stop control cost.
- Avoid: Running BI queries on an interactive engineering cluster.
