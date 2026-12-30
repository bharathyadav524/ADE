---
id: c23-t022
title: "What is OPTIMIZE?"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, what-is-optimize]
objectives:
  - "Answer 'What is OPTIMIZE?' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t021]
related: [c23-t023, c23-t026, c23-t025]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**What is OPTIMIZE?**

## Short Interview Definition

`OPTIMIZE` compacts many small files in a Delta table into fewer, larger files (bin-packing), which makes reads faster. It can also apply Z-ordering or liquid clustering.

## Technical Definition

OPTIMIZE reads small files, rewrites their rows into larger files (target size around 1 GB by default on Databricks, configurable with `delta.targetFileSize` or `spark.databricks.delta.optimize.maxFileSize`), and commits `remove` for old files and `add` for new ones with `dataChange = false`, so streaming readers ignore it. It can be limited with a `WHERE` on partition columns. It is idempotent: running it again on already compacted files does little. Old small files are deleted later by VACUUM.

## Detailed Explanation

Small files are the most common Delta performance problem. They come from streaming micro-batches, frequent small appends and over-partitioning. Every file adds overhead: listing, opening, reading footers and scheduling a task.

OPTIMIZE fixes this by rewriting data into right-sized files. Because the commit marks `dataChange = false`, it does not change table content, so downstream streams and Change Data Feed do not reprocess it.

Run it on a schedule (for example nightly on recent partitions), or let Databricks predictive optimization decide.

**Practical situation:** A streaming Bronze table writing every minute produced 1,440 files per day of about 2 MB each. A nightly `OPTIMIZE ... WHERE event_date = current_date() - 1` reduced each day to a handful of large files, and queries got several times faster.

## Simple Explanation

Imagine 1,000 tiny slips of paper with customer orders. Finding something means opening every slip. OPTIMIZE copies them neatly into a few thick notebooks, so reading is much faster.

## Why It Matters

Interviewers ask about small-file problems in almost every Spark/Delta interview. OPTIMIZE is the standard answer, with its trade-offs.

## How It Works Internally

1. Find candidate files smaller than the target size (optionally only in a WHERE range).
2. Group them into bins up to the target size.
3. Rewrite each bin into one larger file (applying Z-order or clustering if requested).
4. Commit removes for old files and adds for new files with dataChange = false.
5. VACUUM later deletes the old small files.

## Visual Explanation

This diagram shows how **What is OPTIMIZE?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SF["10,000 x 100 KB files"] --> OPT["compaction / OPTIMIZE"]
  OPT --> BF["~1,000 x 128 MB-1 GB files"]
  BF --> FAST["fewer tasks, faster reads"]
```

## Comparison Table

|  | Before OPTIMIZE | After OPTIMIZE |
| --- | --- | --- |
| Files per day | 1,440 | 2-4 |
| Avg file size | 2 MB | ~1 GB |
| Tasks to scan | Very many | Few |
| Table content | Same | Same (dataChange = false) |

## Real-World Example

A logistics company scheduled OPTIMIZE on the last 7 days of partitions every night. Average dashboard query time on their shipment events dropped noticeably and cluster costs fell because fewer tasks were needed.

## Python Syntax and Verified Output

```python
sizes_mb = [2, 3, 1, 4, 2, 5, 3, 2, 1, 4, 3, 2]
target = 16                                # small target to show bin-packing
bins, cur = [], []
for s in sorted(sizes_mb, reverse=True):
    if sum(cur) + s > target:
        bins.append(cur); cur = []
    cur.append(s)
if cur: bins.append(cur)
print("files before:", len(sizes_mb))
print("files after:", len(bins), [sum(b) for b in bins])
```

```text
files before: 12
files after: 2 [16, 16]
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Platform Syntax Reference

```sql
OPTIMIZE main.bronze.events WHERE event_date >= current_date() - INTERVAL 7 DAYS;
OPTIMIZE main.silver.orders ZORDER BY (customer_id);   -- partitioned/non-clustered table
OPTIMIZE main.silver.orders_lc;                        -- liquid clustered table
DESCRIBE HISTORY main.silver.orders LIMIT 1;           -- check numFilesAdded/Removed
```

**Not executed:** Requires Spark with Delta Lake (or Databricks / Unity Catalog) and real tables. Verify against your runtime version.

## Common Mistakes

- Running OPTIMIZE on the full multi-terabyte table every hour.
- Expecting OPTIMIZE to free storage immediately (VACUUM does that later).
- Fixing small files with repartition-and-overwrite, which loses history semantics and is risky.

## Troubleshooting

If OPTIMIZE runs long, limit it with WHERE on recent partitions, run on a dedicated job cluster, and check `operationMetrics` (numFilesRemoved, numFilesAdded). If it conflicts with concurrent DML, schedule it outside write windows.

## Interview Questions

### Q: What does OPTIMIZE do?
> level: Basic | type: Definition

Compacts small files into larger ones (bin-packing) to improve read performance, optionally with Z-order or clustering.

### Q: Does OPTIMIZE change table data?
> level: Intermediate | type: Definition

No. It rewrites the same rows into new files and commits with dataChange = false.

### Q: What causes small files?
> level: Intermediate | type: Definition

Frequent small appends, streaming micro-batches, too many partitions, and high shuffle partition counts on write.

### Q: How do streaming readers treat OPTIMIZE commits?
> level: Advanced | type: Definition

They skip them because dataChange = false, so data is not reprocessed.

### Q: How would you schedule OPTIMIZE on a 20 TB table?
> level: Advanced | type: Scenario-based

Run it on recent partitions/new data with a WHERE clause on a schedule, or enable predictive optimization/auto-compaction, not full-table runs.

## Check Your Understanding

<details>
<summary>After OPTIMIZE, why does storage usage increase at first?</summary>

**Answer:** The old small files remain (logically removed) until VACUUM deletes them after retention.

</details>

## Practice

1. Create 50 tiny appends and run OPTIMIZE; compare file counts.
2. Read numFilesAdded/numFilesRemoved in history.
3. Write a maintenance schedule: OPTIMIZE then VACUUM.

## Summary

- OPTIMIZE = small-file compaction (bin-packing).
- Commits with dataChange = false; content unchanged.
- Run on recent data on a schedule; VACUUM cleans up later.
