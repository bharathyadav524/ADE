---
id: c24-t063
title: "Source and sink transformations"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, source-and-sink-transformations]
objectives:
  - "'Source and sink transformations' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t062]
related: [c24-t061, c24-t069]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Source and sink transformations**

## Short Interview Definition

Source and sink transformations define where a data flow reads from and writes to, with schema, partitioning and write options.

## Technical Definition

Source: dataset or inline (Delta, Parquet, CSV, SQL...), allow schema drift, wildcard, partition root, CDC options. Sink: dataset/inline, table action (none/recreate/truncate), update method (insert/update/upsert/delete with keys), partitioning, file name options, error row handling.

## Detailed Explanation

Inline datasets are useful for Delta Lake and flexible formats.

## Simple Explanation

The entry and exit doors of the transformation hall.

## Why It Matters

Basic data flow configuration.

## How It Works Internally

1. Add source and settings.
2. Transform.
3. Add sink and write settings.
4. Run.

## Visual Explanation

Concept map for **Source and sink transformations**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Mapping Data Flows"] --> T(["Source and sink<br/>transformations"])
  T --> D["What it is<br/>Source: dataset or inline (Delta,<br/>Parquet, CSV, SQL...), allow<br/>schema drift, wildcard, partition<br/>root, CDC options."]
  T --> W["Why it matters<br/>Basic data flow configuration."]
  D --> E["Real example<br/>Sink to Delta with upsert keyed on<br/>customer_id."]
  D --> M["Watch out<br/>Update method allowed but no Alter<br/>Row."]
```

## Real-World Example

Sink to Delta with upsert keyed on customer_id.

## Common Mistakes

- Update method allowed but no Alter Row.
- Truncate on wrong sink.

## Troubleshooting

Sink fails on keys → check key columns exist and Alter Row policies set.

## Interview Questions

### Q: What is inline dataset?
> level: Intermediate | type: Definition

Source/sink format defined inside the data flow without a separate dataset.

### Q: How to upsert in data flow sink?
> level: Intermediate | type: Scenario-based

Alter Row upsert policy + sink upsert with keys.

### Q: What is schema drift?
> level: Intermediate | type: Definition

Handling columns that change without fixed schema.

## Check Your Understanding

<details>
<summary>What is needed for sink updates?</summary>

**Answer:** Alter Row + key columns.

</details>

## Practice

1. Write data flow output to Delta.

## Summary

- Source/sink settings.
- Inline datasets.
- Update methods need Alter Row.
