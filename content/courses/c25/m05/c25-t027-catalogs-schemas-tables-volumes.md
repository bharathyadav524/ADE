---
id: c25-t027
title: "Catalogs, schemas, tables, volumes"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-databricks, catalogs-schemas-tables-volumes]
objectives:
  - "Explain Catalogs, schemas, tables, volumes in an interview."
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

**Catalogs, schemas, tables, volumes**

## Short Interview Definition

Unity Catalog uses catalog.schema.object names; tables store tabular data and volumes store governed files.

## Technical Definition

Managed tables use managed storage; external tables reference external paths; volumes expose files under /Volumes.

## Detailed Explanation

Unity Catalog uses catalog.schema.object names; tables store tabular data and volumes store governed files. Managed tables use managed storage; external tables reference external paths; volumes expose files under /Volumes. In an enterprise implementation, define the owner, permissions, configuration and measurable success criteria before production rollout.

## Simple Explanation

Think of this as one part of a data platform workflow: catalogs, schemas, tables, volumes leads to configure / authorize, then execute / evaluate, and finally observe / verify. Each step has a separate responsibility.

## Why It Matters

Organize prod.sales.orders and prod.reference.files separately. Understanding catalogs, schemas, tables, volumes helps you choose the right implementation and avoid avoidable production failures.

## How It Works Internally

1. Establish the required identity, input and configuration for catalogs, schemas, tables, volumes.
2. Managed tables use managed storage; external tables reference external paths; volumes expose files under /Volumes.
3. Run or query the configured resource and inspect outputs, metrics or permissions.
4. Handle retries, failures and audit evidence before promoting to production.

## Visual Explanation

This diagram shows how **Catalogs, schemas, tables, volumes** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  MS["Metastore (per region)"] --> C1["Catalog: prod"]
  MS --> C2["Catalog: dev"]
  C1 --> S1["Schema: sales"]
  S1 --> T1["Table: orders"]
  S1 --> V1["View / Volume / Function"]
  G["GRANT SELECT ON prod.sales.orders TO analysts"] -.-> T1
```

## Real-World Example

Organize prod.sales.orders and prod.reference.files separately.

## Platform Syntax Reference

```sql
CREATE SCHEMA IF NOT EXISTS prod.sales;
SELECT * FROM prod.sales.orders LIMIT 10;
```

**Not executed:** Reference syntax for Azure Databricks. Adapt workspace names, privileges, runtime version and resource paths before use.

## Common Mistakes

- Putting arbitrary files directly in a managed table location.
- Skipping a representative test with production-like data and permissions.

## Troubleshooting

If catalogs, schemas, tables, volumes behaves unexpectedly, check the exact exception and affected run, verify identities and configuration, then compare the observed output with the expected result. Specifically watch for: putting arbitrary files directly in a managed table location.

## Interview Questions

### Q: Catalogs, schemas, tables, volumes?
> level: Basic | type: Definition

Unity Catalog uses catalog.schema.object names; tables store tabular data and volumes store governed files.

### Q: What happens internally?
> level: Intermediate | type: Definition

Managed tables use managed storage; external tables reference external paths; volumes expose files under /Volumes.

### Q: Describe a production use case and a risk.
> level: Advanced | type: Scenario-based

Use case: Organize prod.sales.orders and prod.reference.files separately. Risk: Putting arbitrary files directly in a managed table location.

## Check Your Understanding

<details>
<summary>What is the key production risk for catalogs, schemas, tables, volumes?</summary>

**Answer:** Putting arbitrary files directly in a managed table location.

</details>

## Practice

1. Sketch the data or control flow for catalogs, schemas, tables, volumes.
2. Explain how you would test this scenario: Organize prod.sales.orders and prod.reference.files separately.

## Summary

- Unity Catalog uses catalog.schema.object names; tables store tabular data and volumes store governed files.
- Managed tables use managed storage; external tables reference external paths; volumes expose files under /Volumes.
- Avoid: Putting arbitrary files directly in a managed table location.
