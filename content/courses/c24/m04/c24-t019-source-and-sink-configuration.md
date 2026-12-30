---
id: c24-t019
title: "Source and sink configuration"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, source-and-sink-configuration]
objectives:
  - "'Source and sink configuration' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t018]
related: [c24-t018, c24-t060]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Source and sink configuration**

## Short Interview Definition

Source settings decide what to read (table, query, files, filters); sink settings decide how to write (format, write behavior, pre-copy script, table options).

## Technical Definition

Source options: table or query, stored procedure, partition option (physical/dynamic range for SQL), wildcard paths, modified datetime filters, recursive. Sink options: write behavior (insert/upsert/stored procedure), pre-copy script (e.g., truncate), table option (auto-create), batch size, copy behavior for files (preserve hierarchy, flatten, merge files), max rows per file.

## Detailed Explanation

Pick source query over full table to reduce data; use pre-copy script carefully (it runs every retry).

**Practical situation:** Source: `SELECT ... WHERE ModifiedDate > watermark`; Sink: Azure SQL upsert with key `OrderId`.

## Simple Explanation

Source is the shopping list (what to pick), sink is how you arrange items at home.

## Why It Matters

Configuration questions often ask about upsert, truncate and partitioning.

## How It Works Internally

1. Choose source dataset, then query/filter options.
2. Choose sink dataset and write behavior.
3. Set pre-copy script if required.
4. Set partition options for large tables.

## Visual Explanation

Concept map for **Source and sink configuration**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Copy Activity"] --> T(["Source and sink<br/>configuration"])
  T --> D["What it is<br/>Source options: table or query,<br/>stored procedure, partition option<br/>(physical/dynamic range for SQL),<br/>wildcard paths ..."]
  T --> W["Why it matters<br/>Configuration questions often ask<br/>about upsert, truncate and<br/>partitioning."]
  D --> E["Real example<br/>Using SQL dynamic range<br/>partitioning on OrderId cut a 200<br/>GB table copy from 3 hours to 40<br/>minutes."]
  D --> M["Watch out<br/>Pre-copy TRUNCATE on the final<br/>table (data lost if copy fails)."]
```

## Comparison Table

| Setting | Example |
| --- | --- |
| Wildcard path | raw/sales/*.csv |
| Partition option | Dynamic range on OrderId |
| Pre-copy script | TRUNCATE TABLE stg.Orders |
| Write behavior | Upsert with keys OrderId |

## Real-World Example

Using SQL dynamic range partitioning on `OrderId` cut a 200 GB table copy from 3 hours to 40 minutes.

## Common Mistakes

- Pre-copy TRUNCATE on the final table (data lost if copy fails).
- Auto-create tables in production without review.

## Troubleshooting

If target has duplicates after rerun, check write behavior (insert vs upsert) and idempotency (truncate staging first).

## Interview Questions

### Q: How do you do upsert in Copy?
> level: Intermediate | type: Definition

Set sink write behavior to Upsert with key columns (supported for SQL sinks).

### Q: What is a pre-copy script?
> level: Basic | type: Definition

A SQL script run on the sink before copy, e.g., truncate staging.

### Q: Large SQL table copies slowly. Source option?
> level: Advanced | type: Scenario-based

Use physical or dynamic range partition options to read in parallel.

## Check Your Understanding

<details>
<summary>Where do you filter files by last modified time?</summary>

**Answer:** In the source settings (modified datetime start/end).

</details>

## Practice

1. Configure a wildcard source and an upsert sink.

## Summary

- Source = what to read.
- Sink = how to write.
- Partitioning and upsert are key options.
