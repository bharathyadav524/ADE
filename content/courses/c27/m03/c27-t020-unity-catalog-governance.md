---
id: c27-t020
title: "Unity Catalog governance"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [data-governance, unity-catalog-governance]
objectives:
  - "Explain Unity Catalog governance in an interview."
  - "Apply it in a governed production data platform."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Course 27 review draft.
---
## Interview Question

**Unity Catalog governance**

## Short Interview Definition

Unity Catalog centrally governs Databricks catalogs, schemas, tables, volumes and related assets.

## Technical Definition

Metastore policies and privileges enforce USE/SELECT/MODIFY; storage credentials and external locations govern cloud access; lineage records supported workloads.

## Detailed Explanation

Unity Catalog centrally governs Databricks catalogs, schemas, tables, volumes and related assets.

**How it works:** Metastore policies and privileges enforce USE/SELECT/MODIFY; storage credentials and external locations govern cloud access; lineage records supported workloads.

**Example:** Grant analysts SELECT on curated Gold tables and mask sensitive columns.

## Simple Explanation

The core idea of unity catalog governance is to make data trustworthy or appropriately protected through explicit rules rather than assumptions.

## Why It Matters

Grant analysts SELECT on curated Gold tables and mask sensitive columns.

## How It Works Internally

1. Identify the dataset, owner, business requirement and risk.
2. Metastore policies and privileges enforce USE/SELECT/MODIFY; storage credentials and external locations govern cloud access; lineage records supported workloads.
3. Apply the check or policy to the relevant storage/query path.
4. Log evidence, review exceptions and remediate violations.

## Visual Explanation

This diagram shows how **Unity Catalog governance** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

Grant analysts SELECT on curated Gold tables and mask sensitive columns.

## Platform Syntax Reference

```sql
GRANT USE CATALOG ON CATALOG prod TO `analysts`;
GRANT USE SCHEMA ON SCHEMA prod.gold TO `analysts`;
GRANT SELECT ON TABLE prod.gold.sales TO `analysts`;
```

**Not executed:** Reference only; adapt to your environment and permissions.

## Common Mistakes

- Confusing UC privileges with Azure RBAC; both must be correct.
- Treating a policy or test as complete without verifying enforcement and monitoring.

## Troubleshooting

When a rule, permission or catalog entry behaves unexpectedly, check the exact affected identity/dataset, evaluated configuration, and audit evidence. **Specific issue:** Confusing UC privileges with Azure RBAC; both must be correct. Reproduce with an authorized and an unauthorized test identity where applicable.

## Interview Questions

### Q: Unity Catalog governance?
> level: Basic | type: Definition

Unity Catalog centrally governs Databricks catalogs, schemas, tables, volumes and related assets.

### Q: How is it implemented?
> level: Intermediate | type: Definition

Metastore policies and privileges enforce USE/SELECT/MODIFY; storage credentials and external locations govern cloud access; lineage records supported workloads.

### Q: Give a production scenario and risk.
> level: Advanced | type: Scenario-based

Grant analysts SELECT on curated Gold tables and mask sensitive columns. Watch for: Confusing UC privileges with Azure RBAC; both must be correct.

## Check Your Understanding

<details>
<summary>What is a key risk in unity catalog governance?</summary>

**Answer:** Confusing UC privileges with Azure RBAC; both must be correct.

</details>

## Practice

1. Identify the owner, test evidence and acceptance criteria for unity catalog governance.
2. Design a validation or access test for: Grant analysts SELECT on curated Gold tables and mask sensitive columns.

## Summary

- Unity Catalog centrally governs Databricks catalogs, schemas, tables, volumes and related assets.
- Metastore policies and privileges enforce USE/SELECT/MODIFY; storage credentials and external locations govern cloud access; lineage records supported workloads.
- **Avoid:** Confusing UC privileges with Azure RBAC; both must be correct.
