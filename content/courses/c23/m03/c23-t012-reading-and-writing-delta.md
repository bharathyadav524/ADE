---
id: c23-t012
title: "Reading and writing Delta"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, reading-and-writing-delta]
objectives:
  - "Answer 'Reading and writing Delta' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t011]
related: [c23-t011, c23-t013, c23-t017]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**Reading and writing Delta**

## Short Interview Definition

You read Delta with `spark.read.format('delta')` or SQL on the table name, and write with `df.write.format('delta')` using save modes such as `append` and `overwrite`, including selective overwrite with `replaceWhere`. Delta also works as a streaming source and sink.

## Technical Definition

Batch reads resolve the latest snapshot (or a time-travel version). Batch writes support `append`, `overwrite` (logical replace in one commit), `replaceWhere` (overwrite only rows matching a predicate), and dynamic partition overwrite. Options include `mergeSchema`, `overwriteSchema`, `txnAppId`/`txnVersion` for idempotent writes. Streaming: `spark.readStream.format('delta')` reads new commits; `writeStream.format('delta')` with a checkpoint location gives exactly-once sinks.

## Detailed Explanation

Important write modes:

- **append:** adds new files; existing data untouched.
- **overwrite:** removes all current files logically and adds new ones in one commit. Old data stays available through time travel until VACUUM.
- **replaceWhere:** overwrites only the matching slice, for example one day, which is ideal for idempotent daily reloads.
- **errorifexists / ignore:** for table creation flows.

Because overwrite is a single atomic commit, readers never see an empty table during the overwrite, unlike plain Parquet.

**Practical situation:** A daily job reloads only `sale_date = '2026-12-07'` with `replaceWhere`, so rerunning the job for that date never duplicates rows and never touches other days.

## Simple Explanation

Append is adding new pages at the end of the register. Overwrite is replacing the whole register in one go. replaceWhere is replacing only the pages for one date.

## Why It Matters

Choosing the wrong write mode is a common cause of duplicates and data loss. Interviewers often ask how you make a daily load rerunnable.

## How It Works Internally

1. Read: Delta loads the snapshot from the log and scans the listed files.
2. Append: new files are written, then one commit adds them.
3. Overwrite: new files are written, then one commit removes all old files and adds new ones.
4. replaceWhere: Delta checks the new data matches the predicate, then removes only matching old files/rows and adds new ones.
5. Streaming: each micro-batch becomes one commit, tracked by the stream's checkpoint.

## Visual Explanation

```mermaid
flowchart TB
  DF["DataFrame for date 2026-12-07"] --> M{"Write mode"}
  M -->|"append"| A["Add files<br/>risk: duplicates on rerun"]
  M -->|"overwrite"| O["Replace whole table<br/>in one commit"]
  M -->|"replaceWhere date = 2026-12-07"| R["Replace only that day<br/>safe rerun"]
```

## Comparison Table

| Mode | Effect | Rerun safe? |
| --- | --- | --- |
| append | Add rows | No, unless deduplicated |
| overwrite | Replace whole table | Yes, but rewrites everything |
| replaceWhere | Replace a predicate slice | Yes, for that slice |
| MERGE (next lesson) | Upsert by key | Yes, if keys are unique |

## Real-World Example

A retailer's daily sales job used append, and a retry after a network timeout doubled one day's revenue in Power BI. Switching to replaceWhere on `sale_date` made retries safe.

## Platform Syntax Reference

```python
# Read
df = spark.read.table("main.silver.orders")              # by name (preferred)
df = spark.read.format("delta").load("/lake/silver/orders")

# Append
new_df.write.format("delta").mode("append").saveAsTable("main.silver.orders")

# Overwrite one day only (idempotent daily load)
(day_df.write.format("delta").mode("overwrite")
   .option("replaceWhere", "order_date = '2026-12-07'")
   .saveAsTable("main.silver.orders"))

# Streaming read and write
(spark.readStream.table("main.bronze.events")
   .writeStream.format("delta")
   .option("checkpointLocation", "/chk/silver_events")
   .toTable("main.silver.events"))
```

**Not executed:** Requires a Spark session with Delta Lake (or Databricks) and real tables. Verify against your runtime version.

## Common Mistakes

- Using append for daily reloads without deduplication.
- Using full overwrite to fix one day, rewriting terabytes unnecessarily.
- Reusing one streaming checkpoint location for two different streams.

## Troubleshooting

If replaceWhere fails with 'data does not match replaceWhere condition', the DataFrame contains rows outside the predicate (for example a late record from another date). Filter the DataFrame to the same predicate first, or fix the upstream date logic.

## Interview Questions

### Q: Which save modes does Delta support?
> level: Basic | type: Definition

append, overwrite, errorifexists, ignore, plus selective overwrite with replaceWhere and dynamic partition overwrite.

### Q: How do you make a daily load idempotent?
> level: Intermediate | type: Scenario-based

Use replaceWhere for that day's slice or MERGE on a unique key, so reruns replace instead of duplicate.

### Q: Does overwrite make the table empty for readers during the write?
> level: Intermediate | type: Definition

No. The overwrite is one commit; readers see the old version until the new one is committed.

### Q: How does Delta give exactly-once streaming writes?
> level: Advanced | type: Definition

Each micro-batch is one atomic commit, and the stream checkpoint plus the txn action (app ID and batch ID) stop the same batch from being committed twice.

## Check Your Understanding

<details>
<summary>A daily job for 2026-12-07 is run twice using replaceWhere. How many copies of that day exist?</summary>

**Answer:** One. The second run replaces the first run's rows for that date.

</details>

## Practice

1. Load one day twice with append, then fix it with replaceWhere.
2. Write a streaming job from Bronze to Silver with a checkpoint.
3. Explain why overwrite is safe for concurrent readers in Delta.

## Summary

- Read by table name; write with append, overwrite or replaceWhere.
- Every write is one atomic commit.
- Use replaceWhere or MERGE for rerunnable loads.
