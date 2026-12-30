---
id: c23-t001
title: "What is a lakehouse?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, what-is-a-lakehouse]
objectives:
  - "Answer 'What is a lakehouse?' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: []
related: [c23-t002, c23-t003, c23-t005]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**What is a lakehouse?**

## Short Interview Definition

A lakehouse is a data architecture that stores data in open files on low-cost cloud storage and adds a transactional table layer, so the same data supports BI, SQL, data engineering and machine learning.

## Technical Definition

A lakehouse combines data lake storage (for example ADLS Gen2 or Amazon S3 holding Parquet files) with an open table format such as Delta Lake, Apache Iceberg or Apache Hudi. The table format adds a metadata and transaction log on top of the files, which provides ACID transactions, schema enforcement, versioning and file-level statistics. Compute engines such as Spark, Databricks SQL, Trino or Microsoft Fabric read the same tables directly.

## Detailed Explanation

Before lakehouses, companies kept two copies of data. Raw data sat in a cheap data lake, and a cleaned copy was loaded into an expensive data warehouse for reporting. This meant two pipelines, two security models and reports that could disagree.

A lakehouse keeps **one copy** of the data in the lake. The table format makes those files behave like database tables: writers commit atomically, readers always see a consistent snapshot, bad schemas are rejected, and old versions can be queried. Warehouse-style features such as `MERGE`, `UPDATE`, `DELETE`, indexes-like data skipping and fine-grained access control now work directly on lake files.

**Practical situation:** A retail company lands raw POS files in ADLS Gen2, cleans them into Delta tables with Databricks, and Power BI plus data scientists query the same Gold tables. There is no separate warehouse copy.

## Simple Explanation

Think of a big godown (warehouse store room) full of boxes. A data lake is the godown with no register, so nobody knows which boxes are complete. A lakehouse adds a proper stock register at the gate: every box that comes in or goes out is written down, so everyone sees the same, correct stock.

## Why It Matters

It removes duplicate data copies, lowers storage cost, keeps one security model and lets BI and AI use the same trusted data. Interviewers ask this to check whether you understand why Delta Lake, Iceberg and Microsoft Fabric exist.

## How It Works Internally

1. Raw files land in cloud object storage (ADLS Gen2, S3, GCS).
2. Writers save data as Parquet files and record each change in a transaction log (for Delta, the `_delta_log` folder).
3. The log defines the current table version: which files belong to the table, the schema and table properties.
4. Readers first read the log to get a consistent snapshot, then read only the listed Parquet files, skipping files using min/max statistics.
5. Governance (for example Unity Catalog) controls who can read which catalog, schema, table, row or column.
6. BI tools, SQL warehouses, Spark jobs and ML notebooks all query the same tables.

## Visual Explanation

This diagram shows how **What is a lakehouse?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  ST[("cloud object storage<br/>Parquet files")] --> TL["_delta_log<br/>ACID transaction log"]
  TL --> F1["ACID + time travel"]
  TL --> F2["schema enforcement"]
  TL --> F3["MERGE / UPDATE / DELETE"]
  F1 & F2 & F3 --> E["Spark, SQL warehouse, BI, ML on one copy"]
```

## Comparison Table

| Feature | Data lake | Lakehouse |
| --- | --- | --- |
| Storage | Open files, cheap | Open files, cheap |
| ACID transactions | No | Yes |
| Schema enforcement | No | Yes |
| UPDATE / DELETE / MERGE | Rewrite files manually | Built-in SQL commands |
| Time travel | No | Yes |
| Workloads | Mainly data science | BI, SQL, ETL, ML on one copy |

## Real-World Example

An insurance company keeps 8 years of claims in ADLS Gen2 as Delta tables. Actuaries run SQL, data engineers run nightly MERGE jobs, and a fraud model reads the same Silver table. Auditors use time travel to see the claims table exactly as it was at quarter end.

## Python Syntax and Verified Output

```python
# Simulate the idea: files + a log = a table with versions
files = {"part-0.parquet": [101, 102], "part-1.parquet": [103]}
log = [
    {"version": 0, "add": ["part-0.parquet"]},
    {"version": 1, "add": ["part-1.parquet"]},
]
def snapshot(upto):
    live = []
    for c in log:
        if c["version"] <= upto:
            live += c["add"]
    return sorted(r for f in live for r in files[f])
print("version 0 rows:", snapshot(0))
print("version 1 rows:", snapshot(1))
```

```text
version 0 rows: [101, 102]
version 1 rows: [101, 102, 103]
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Common Mistakes

- Saying a lakehouse is just a data lake with a new name. The transaction log and table format are the difference.
- Thinking a lakehouse needs Databricks. Delta Lake, Iceberg and Hudi are open formats used by many engines.
- Writing plain Parquet files into the same folder as a Delta table, outside the log. Those files are invisible to readers or cause corruption.

## Troubleshooting

If a BI report and a Spark job show different numbers for the same lakehouse table, check that both read the table by name (through the catalog) and not an old folder path or a cached extract. Run `DESCRIBE HISTORY` to confirm which version each tool read.

## Interview Questions

### Q: What is a lakehouse?
> level: Basic | type: Definition

A data architecture that keeps data in open files on cheap cloud storage and adds a transactional table format (Delta, Iceberg, Hudi) so one copy supports BI, ETL and ML with ACID guarantees.

### Q: How is a lakehouse different from a data warehouse?
> level: Intermediate | type: Comparison

A warehouse stores data in a proprietary engine-managed format and mostly serves SQL/BI. A lakehouse keeps open files in object storage, separates storage from compute, and serves SQL, streaming and ML from the same tables.

### Q: What makes ACID possible on object storage that has no transactions?
> level: Advanced | type: Definition

The table format's transaction log. Each commit is a new log entry created atomically (put-if-absent or atomic rename). Readers trust only files listed in committed log entries, so partial writes are never visible.

### Q: When would you still choose a separate warehouse?
> level: Advanced | type: Scenario-based

When the team needs very high-concurrency, low-latency BI on small data, already has heavy investment in a warehouse platform, or needs features the lakehouse engine does not yet support. Many companies run both and share Gold data.

## Check Your Understanding

<details>
<summary>Why can two teams safely read and write the same lakehouse table at the same time?</summary>

**Answer:** Because every change is committed through the transaction log. Readers get a consistent snapshot of one version, and writers either commit fully or not at all.

</details>

## Practice

1. Draw your company's current data flow and mark where a lakehouse would remove a data copy.
2. List three workloads (BI, ETL, ML) that could read the same Gold table.
3. Explain in two sentences why plain Parquet in a folder is not a table.

## Summary

- A lakehouse = open files on object storage + a transactional table format + governance.
- One copy of data serves BI, data engineering and ML.
- The transaction log provides ACID, schema enforcement and time travel.
