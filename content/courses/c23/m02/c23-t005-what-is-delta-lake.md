---
id: c23-t005
title: "What is Delta Lake?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, what-is-delta-lake]
objectives:
  - "Answer 'What is Delta Lake?' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t004]
related: [c23-t006, c23-t009, c23-t004]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**What is Delta Lake?**

## Short Interview Definition

Delta Lake is an open-source storage layer that stores table data as Parquet files and records every change in a transaction log, giving ACID transactions, schema enforcement, time travel and DML on data lakes.

## Technical Definition

Delta Lake is an open table format and protocol (a Linux Foundation project). A Delta table is a directory containing Parquet data files plus a `_delta_log` subdirectory of ordered JSON commit files and periodic Parquet checkpoints. Engines such as Apache Spark, Databricks, Microsoft Fabric, Trino, Flink and delta-rs implement the protocol to read and write tables with snapshot isolation and optimistic concurrency control.

## Detailed Explanation

Delta Lake is **not a database and not a separate server**. It is a set of rules for how files and logs are written in your storage account, plus libraries that follow those rules.

Key capabilities:
- **ACID transactions** through the transaction log.
- **Schema enforcement and evolution.**
- **DML:** `UPDATE`, `DELETE`, `MERGE`.
- **Time travel:** query older versions and `RESTORE`.
- **Unified batch and streaming:** the same table can be a streaming source and sink.
- **Performance:** file statistics for data skipping, `OPTIMIZE`, Z-ordering, liquid clustering, deletion vectors.
- **Change Data Feed** for incremental downstream processing.

**Practical situation:** In Azure, a typical setup is ADLS Gen2 for storage, Azure Databricks for compute and Unity Catalog for governance. Every Bronze, Silver and Gold table is a Delta table.

## Simple Explanation

Parquet files are like loose pages. Delta Lake adds a bound register that lists which pages belong to the book right now, who changed what, and when. Without the register you only have loose pages.

## Why It Matters

Delta Lake is the default table format in Databricks and Microsoft Fabric. Almost every Azure data engineering interview includes Delta questions.

## How It Works Internally

1. A write creates new Parquet files in the table folder.
2. The writer then creates the next numbered JSON file in `_delta_log` listing added and removed files.
3. If that log file is created successfully, the transaction is committed.
4. Readers reconstruct the current table state from the latest checkpoint plus later JSON commits.
5. Readers scan only files in that state, using stored min/max statistics to skip files.

## Visual Explanation

This diagram shows how **What is Delta Lake?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  ST[("cloud object storage<br/>Parquet files")] --> TL["_delta_log<br/>ACID transaction log"]
  TL --> F1["ACID + time travel"]
  TL --> F2["schema enforcement"]
  TL --> F3["MERGE / UPDATE / DELETE"]
  F1 & F2 & F3 --> E["Spark, SQL warehouse, BI, ML on one copy"]
```

## Comparison Table

| Plain Parquet folder | Delta table |
| --- | --- |
| No commits | Atomic commits in _delta_log |
| No schema check | Schema enforcement |
| No UPDATE/DELETE | UPDATE, DELETE, MERGE |
| No history | Time travel, DESCRIBE HISTORY |
| Folder listing for every read | File list from the log |

## Real-World Example

An e-commerce company writes clickstream events into a Delta Bronze table with Structured Streaming every minute, while a batch job MERGEs order updates into a Silver table. Both tables live in the same ADLS account.

## Platform Syntax Reference

```python
# PySpark with Delta (Databricks or Spark + delta-spark)
df = spark.createDataFrame([(1, "Asha", 500.0)], ["order_id", "customer", "amount"])
df.write.format("delta").mode("overwrite").save("/lake/silver/orders")

spark.read.format("delta").load("/lake/silver/orders").show()
spark.sql("DESCRIBE HISTORY delta.`/lake/silver/orders`").show()
```

**Not executed:** Requires a Spark session with Delta Lake (or Databricks) and real tables. Verify against your runtime version.

## Common Mistakes

- Deleting or copying files inside a Delta folder with storage tools. Always change data through Delta commands.
- Calling Delta Lake a 'Databricks-only' feature. It is open source.
- Reading a Delta folder as plain Parquet (`spark.read.parquet`). This ignores the log and returns removed files too.

## Troubleshooting

If a query returns old or duplicate rows, check whether someone read the folder as Parquet instead of Delta. Use `spark.read.format('delta')` or the catalog table name. If the error says the path is not a Delta table, confirm that `_delta_log` exists in that exact folder.

## Interview Questions

### Q: What is Delta Lake?
> level: Basic | type: Definition

An open-source storage layer that adds a transaction log over Parquet files, providing ACID transactions, schema enforcement, DML, time travel and unified batch/streaming.

### Q: Is Delta Lake a database?
> level: Intermediate | type: Definition

No. It is a file format and protocol. Compute engines like Spark or Databricks SQL read and write it; storage is your object store.

### Q: What happens if you read a Delta folder with spark.read.parquet?
> level: Advanced | type: Troubleshooting

Spark ignores the log and reads every Parquet file, including files logically removed by updates, deletes and overwrites, so you get wrong results.

### Q: Name five Delta Lake features.
> level: Basic | type: Definition

ACID transactions, schema enforcement/evolution, time travel, MERGE/UPDATE/DELETE, Change Data Feed (also OPTIMIZE, Z-order, liquid clustering).

## Check Your Understanding

<details>
<summary>What two things make up a Delta table on disk?</summary>

**Answer:** Parquet data files and the `_delta_log` transaction log folder.

</details>

## Practice

1. Create a small Delta table and list its folder contents.
2. Run an UPDATE and observe the new JSON commit file.
3. Explain why reading as Parquet gives wrong results after an update.

## Summary

- Delta Lake = Parquet files + `_delta_log` transaction log.
- It adds ACID, schema control, DML, time travel and streaming support.
- Always access Delta tables through Delta APIs or the catalog.
