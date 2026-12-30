---
id: c24-t038
title: "What is Lookup activity?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, what-is-lookup-activity]
objectives:
  - "'What is Lookup activity?' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t037]
related: [c24-t037, c24-t049, c24-t057]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**What is Lookup activity?**

## Short Interview Definition

Lookup reads data from a dataset or query and returns it to the pipeline, as one row or a list of rows.

## Technical Definition

`firstRowOnly: true` → `output.firstRow`; false → `output.value` array and `output.count`. Limits: max 5,000 rows and about 4 MB output. Works with SQL queries, stored procedures and files. Common uses: read watermark, read control table, read config.

## Detailed Explanation

For more than 5,000 rows, page with a loop or move logic into a child pipeline/SQL.

## Simple Explanation

Looking up a value in a register before starting work.

## Why It Matters

Used in nearly every metadata-driven and incremental pattern.

## How It Works Internally

1. Set dataset/query.
2. Choose firstRowOnly.
3. Run; output returned.
4. Use output in next activity.

## Visual Explanation

Concept map for **What is Lookup activity?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Control Flow"] --> T(["What is Lookup activity?"])
  T --> D["What it is<br/>firstRowOnly: true →<br/>output.firstRow, false →<br/>output.value array and<br/>output.count."]
  T --> W["Why it matters<br/>Used in nearly every<br/>metadata-driven and incremental<br/>pattern."]
  D --> E["Real example<br/>Lookup reads 180 active tables<br/>from a control table and passes<br/>them to ForEach."]
  D --> M["Watch out<br/>Expecting more than 5,000 rows."]
```

## Real-World Example

Lookup reads 180 active tables from a control table and passes them to ForEach.

## Platform Syntax Reference

```json
{ "name": "GetTables", "type": "Lookup",
  "typeProperties": { "source": { "type": "AzureSqlSource",
      "sqlReaderQuery": "SELECT schema_name, table_name FROM etl.control WHERE active = 1" },
    "dataset": { "referenceName": "ds_sql_generic", "type": "DatasetReference" },
    "firstRowOnly": false } }
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Expecting more than 5,000 rows.
- Using firstRow when the query returns many rows.

## Troubleshooting

Output truncated or error on size → reduce columns/rows or split into batches.

## Interview Questions

### Q: What is Lookup activity?
> level: Basic | type: Definition

Reads rows from a source and returns them to the pipeline.

### Q: Lookup limits?
> level: Intermediate | type: Definition

5,000 rows and about 4 MB output.

### Q: Need 20,000 rows in a loop. Approach?
> level: Advanced | type: Scenario-based

Batch with paging/ranges in an outer loop or child pipelines, or let SQL/Databricks handle it.

## Check Your Understanding

<details>
<summary>Where is the array when firstRowOnly=false?</summary>

**Answer:** output.value

</details>

## Practice

1. Lookup a control table and print output.count.

## Summary

- Reads small data.
- firstRow vs value.
- 5,000-row limit.
