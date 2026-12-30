---
id: c21-t044
title: "Batch ETL from SQL to data lake"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, batch-etl-from-sql-to-data-lake]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t043]
related: [c21-t045]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Batch ETL from SQL to data lake**

## Short Interview Definition

A batch SQL-to-lake project extracts bounded records from a relational database, validates and serializes them into a lake format, and records counts and lineage.

## Technical Definition

A batch SQL-to-lake project extracts bounded records from a relational database, validates and serializes them into a lake format, and records counts and lineage.

## Detailed Explanation

A batch SQL-to-lake project extracts bounded records from a relational database, validates and serializes them into a lake format, and records counts and lineage.

**Practical situation:** Extract yesterday's orders to partitioned Parquet with a batch audit.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, Extract yesterday's orders to partitioned Parquet with a batch audit.

## Why It Matters

A batch SQL-to-lake project extracts bounded records from a relational database, validates and serializes them into a lake format, and records counts and lineage. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: A batch SQL-to-lake project extracts bounded records from a relational database, validates and serializes them into a lake format, and records counts and lineage.
3. **Output.** Extract yesterday's orders to partitioned Parquet with a batch audit.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

This diagram shows how **Batch ETL from SQL to data lake** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  subgraph ETL["ETL"]
    E1["Extract"] --> T1["Transform on ETL server"] --> L1["Load clean data"]
  end
  subgraph ELT["ELT"]
    E2["Extract"] --> L2["Load raw into lake/warehouse"] --> T2["Transform with SQL / Spark there"]
  end
```

## Real-World Example

Extract yesterday's orders to partitioned Parquet with a batch audit.

## Python Syntax and Verified Output

```python
rows=[{"id":1,"amount":20},{"id":2,"amount":30}]
print(sum(r["amount"] for r in rows))
```

```text
50
```

This local example was executed with Python.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: Batch ETL from SQL to data lake
> level: Basic | type: Definition

A batch SQL-to-lake project extracts bounded records from a relational database, validates and serializes them into a lake format, and records counts and lineage.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Extract yesterday's orders to partitioned Parquet with a batch audit.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** A batch SQL-to-lake project extracts bounded records from a relational database, validates and serializes them into a lake format, and records counts and lineage. **Example:** Extract yesterday's orders to partitioned Parquet with a batch audit.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- A batch SQL-to-lake project extracts bounded records from a relational database, validates and serializes them into a lake format, and records counts and lineage.
- Extract yesterday's orders to partitioned Parquet with a batch audit.
