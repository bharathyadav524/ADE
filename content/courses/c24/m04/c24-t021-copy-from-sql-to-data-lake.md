---
id: c24-t021
title: "Copy from SQL to data lake"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, copy-from-sql-to-data-lake]
objectives:
  - "'Copy from SQL to data lake' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t020]
related: [c24-t018, c24-t090]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Copy from SQL to data lake**

## Short Interview Definition

Copying SQL tables to the data lake usually means SQL source with query → Parquet in ADLS, organized by table and load date.

## Technical Definition

Use Azure SQL/SQL Server source (SHIR for on-prem), query with column list and filters, sink Parquet with snappy compression, folder path like `raw/<system>/<table>/load_date=yyyy-MM-dd/`. For large tables use partition options; for many tables use Lookup + ForEach (metadata-driven).

## Detailed Explanation

Parquet keeps schema and types and compresses well, so it is the common landing format for analytics.

**Practical situation:** `raw/erp/Orders/load_date=2026-12-08/Orders.parquet`.

## Simple Explanation

Taking a photo copy of a register book into a neatly labelled folder.

## Why It Matters

The most typical DE ingestion task.

## How It Works Internally

1. Create SQL linked service (SHIR if on-prem).
2. Create generic SQL and Parquet datasets.
3. Build Copy with query.
4. Set dynamic folder with date.
5. Validate row counts.

## Visual Explanation

Concept map for **Copy from SQL to data lake**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Copy Activity"] --> T(["Copy from SQL to data lake"])
  T --> D["What it is<br/>Use Azure SQL/SQL Server source<br/>(SHIR for on-prem), query with<br/>column list and filters, sink<br/>Parquet with snappy ..."]
  T --> W["Why it matters<br/>The most typical DE ingestion<br/>task."]
  D --> E["Real example<br/>Row counts from Copy output are<br/>written to an audit table and<br/>compared with source COUNT(*)."]
  D --> M["Watch out<br/>SELECT * on wide tables with<br/>unused LOB columns."]
```

## Real-World Example

Row counts from Copy output are written to an audit table and compared with source `COUNT(*)`.

## Platform Syntax Reference

```json
"folder": "@concat('erp/', pipeline().parameters.table, '/load_date=', formatDateTime(utcnow(),'yyyy-MM-dd'))"
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- SELECT * on wide tables with unused LOB columns.
- No date partition in folder path, so reruns overwrite history.

## Troubleshooting

Datetime/decimal type errors writing Parquet → cast in source query or adjust mapping.

## Interview Questions

### Q: Why land SQL data as Parquet?
> level: Basic | type: Definition

Columnar, compressed and keeps schema/types.

### Q: How do you copy 100 tables?
> level: Intermediate | type: Scenario-based

Lookup a control table and ForEach with a parameterized Copy.

### Q: How do you organize landing folders?
> level: Intermediate | type: Definition

By source system, table and load date partition.

## Check Your Understanding

<details>
<summary>Which IR for on-prem SQL source?</summary>

**Answer:** Self-hosted IR.

</details>

## Practice

1. Copy one table to dated Parquet folder and audit row counts.

## Summary

- SQL query → Parquet in ADLS.
- Date-partitioned folders.
- Scale with metadata-driven loops.
