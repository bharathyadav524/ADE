---
id: c24-t018
title: "What is Copy activity?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, what-is-copy-activity]
objectives:
  - "'What is Copy activity?' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t017]
related: [c24-t019, c24-t025]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**What is Copy activity?**

## Short Interview Definition

Copy activity moves data from a source store to a sink store, optionally converting format, mapping columns and handling bad rows.

## Technical Definition

Copy reads via a source dataset, serializes/deserializes formats, applies column mapping, and writes via a sink dataset, running on an IR. Settings: source query/filter, sink write behavior (insert, upsert, stored procedure), staging (for example PolyBase/COPY into Synapse), parallelism (DIU, parallelCopies), fault tolerance, logging, and data consistency verification. Output includes rowsRead, rowsCopied, throughput and duration.

## Detailed Explanation

Copy is for **movement**, not complex transformation. Light changes such as column mapping and format conversion are fine.

**Practical situation:** Copy `SELECT * FROM dbo.Orders WHERE OrderDate >= '@{...}'` from SQL to ADLS Parquet.

## Simple Explanation

A courier: pick up, pack in a different box (format), deliver.

## Why It Matters

Most used activity; deep questions on performance and fault tolerance follow.

## How It Works Internally

1. Set source dataset and query.
2. Set sink dataset and write behavior.
3. Map columns.
4. Tune DIU/parallel copies.
5. Enable fault tolerance/logging if needed.
6. Read output metrics.

## Visual Explanation

Concept map for **What is Copy activity?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Copy Activity"] --> T(["What is Copy activity?"])
  T --> D["What it is<br/>Copy reads via a source dataset,<br/>serializes/deserializes formats,<br/>applies column mapping, and writes<br/>via a sink ..."]
  T --> W["Why it matters<br/>Most used activity, deep questions<br/>on performance and fault tolerance<br/>follow."]
  D --> E["Real example<br/>A Copy output showed rowsRead<br/>1,000,000 and rowsCopied 999,950<br/>with 50 skipped — the team found<br/>bad dates in ..."]
  D --> M["Watch out<br/>Doing transformation logic in<br/>Copy."]
```

## Real-World Example

A Copy output showed rowsRead 1,000,000 and rowsCopied 999,950 with 50 skipped — the team found bad dates in the source.

## Platform Syntax Reference

```json
{
  "name": "CopyOrders", "type": "Copy",
  "typeProperties": {
    "source": { "type": "AzureSqlSource", "sqlReaderQuery": "SELECT * FROM dbo.Orders" },
    "sink":   { "type": "ParquetSink" },
    "enableStaging": false
  },
  "inputs":  [ { "referenceName": "ds_sql_table", "type": "DatasetReference" } ],
  "outputs": [ { "referenceName": "ds_adls_parquet", "type": "DatasetReference" } ]
}
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Doing transformation logic in Copy.
- Not checking rowsRead vs rowsCopied.

## Troubleshooting

Low throughput → check DIU used, source query speed, and IR bottlenecks in the Copy monitoring details (queue vs transfer time).

## Interview Questions

### Q: What is Copy activity?
> level: Basic | type: Definition

An activity that moves data from source to sink, with format conversion and mapping.

### Q: Which metrics do you check after Copy?
> level: Intermediate | type: Definition

rowsRead, rowsCopied, rowsSkipped, throughput, duration, DIU used.

### Q: Can Copy transform data?
> level: Intermediate | type: Comparison

Only lightly (mapping, format); use Data Flows or Databricks for real transformations.

## Check Your Understanding

<details>
<summary>Which output fields confirm completeness?</summary>

**Answer:** rowsRead and rowsCopied (and rowsSkipped).

</details>

## Practice

1. Copy a SQL table to Parquet and read the output JSON.

## Summary

- Source → IR → sink.
- Mapping, format, fault tolerance, performance settings.
- Check output metrics.
