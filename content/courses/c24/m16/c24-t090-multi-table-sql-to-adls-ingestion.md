---
id: c24-t090
title: "Multi-table SQL to ADLS ingestion"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, multi-table-sql-to-adls-ingestion]
objectives:
  - "'Multi-table SQL to ADLS ingestion' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t089]
related: [c24-t021, c24-t048]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Multi-table SQL to ADLS ingestion**

## Short Interview Definition

Project: copy many SQL tables to ADLS Gen2 as Parquet using one parameterized pipeline driven by a table list.

## Technical Definition

Design: control table (schema, table, active) → Lookup → ForEach (batchCount 8) → Copy (generic SQL dataset → generic Parquet dataset, path `raw/<system>/<table>/load_date=`) → audit proc success/failure → final Fail if errors. SHIR for on-prem.

## Detailed Explanation

Deliverables: control/audit DDL, datasets, pipeline, trigger, runbook.

## Simple Explanation

One clerk photocopies every register on a list into labelled folders.

## Why It Matters

Classic interview project explanation.

## How It Works Internally

1. Create control/audit tables.
2. Generic datasets.
3. Lookup + ForEach + Copy.
4. Audit logging.
5. Daily trigger + alert.

## Visual Explanation

This diagram shows how **Multi-table SQL to ADLS ingestion** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  SA["Storage account (HNS enabled)"] --> C["container: datalake"]
  C --> B["/bronze/sales/2026/12/"]
  C --> S["/silver/sales/"]
  C --> G["/gold/"]
  ACL["POSIX ACLs per folder + RBAC"] -.-> B
```

## Real-World Example

40 ERP tables loaded nightly in 25 minutes.

## Common Mistakes

- No per-table logging.
- Hard-coded table list in pipeline.

## Troubleshooting

One table fails → check its iteration input and audit error.

## Interview Questions

### Q: Explain your multi-table ingestion.
> level: Intermediate | type: Scenario-based

Control table → Lookup → ForEach → generic Copy → audit → alerts.

### Q: How to make it fail visibly?
> level: Intermediate | type: Scenario-based

Count failures from audit and Fail activity.

### Q: How to add tables?
> level: Basic | type: Scenario-based

Insert into control table.

## Check Your Understanding

<details>
<summary>Which activities form the core?</summary>

**Answer:** Lookup, ForEach, Copy.

</details>

## Practice

1. Build the project for 3 tables.

## Summary

- Control-driven.
- Generic datasets.
- Audit + alerts.
