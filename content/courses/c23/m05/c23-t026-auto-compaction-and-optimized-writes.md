---
id: c23-t026
title: "Auto-compaction and optimized writes"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, auto-compaction-and-optimized-writes]
objectives:
  - "Answer 'Auto-compaction and optimized writes' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t025]
related: [c23-t022, c23-t024, c23-t012]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**Auto-compaction and optimized writes**

## Short Interview Definition

Optimized writes reduce small files while writing by shuffling data into fewer, larger files; auto-compaction runs a small compaction after a write when a table has too many small files. Both reduce the need for manual OPTIMIZE.

## Technical Definition

Table properties (Databricks and Delta Lake 3.x): `delta.autoOptimize.optimizeWrite = true` adds an adaptive shuffle before writing so each partition writes files near a target size (commonly ~128 MB for this feature). `delta.autoOptimize.autoCompact = true` triggers a synchronous mini-OPTIMIZE after a successful write when enough small files exist in the touched partitions. Session-level settings exist too. On recent Databricks runtimes, optimized writes are on by default for MERGE/UPDATE/DELETE and some table types, and predictive optimization can manage OPTIMIZE/VACUUM automatically for Unity Catalog managed tables.

## Detailed Explanation

| Feature | When it runs | Cost |
| --- | --- | --- |
| Optimized writes | During the write | Extra shuffle |
| Auto-compaction | Right after the write | Extra short job |
| OPTIMIZE | Scheduled / manual | Separate job |

Use optimized writes for partitioned tables and frequent small appends. Use auto-compaction for streaming or many small batch writes. Keep scheduled OPTIMIZE (or predictive optimization) for clustering and larger compaction work.

**Practical situation:** A streaming Silver table writing every 30 seconds enables both properties. File counts stay manageable without a separate hourly OPTIMIZE job, and a nightly OPTIMIZE only handles clustering.

## Simple Explanation

Optimized writes are like packing a truck properly before it leaves, so it carries a few full boxes instead of many half-empty ones. Auto-compaction is like a helper who repacks the small boxes right after each delivery.

## Why It Matters

Interviewers ask how to prevent small files proactively, not only fix them later.

## How It Works Internally

1. Optimized write: before writing, Spark shuffles rows so each output partition has enough data.
2. Each task writes fewer, larger files.
3. The write commits normally.
4. Auto-compaction: after the commit, Delta checks small-file counts in touched partitions.
5. If above a threshold, it compacts them in an extra commit with dataChange = false.

## Visual Explanation

This diagram shows how **Auto-compaction and optimized writes** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SF["10,000 x 100 KB files"] --> OPT["compaction / OPTIMIZE"]
  OPT --> BF["~1,000 x 128 MB-1 GB files"]
  BF --> FAST["fewer tasks, faster reads"]
```

## Comparison Table

| Property | Purpose |
| --- | --- |
| delta.autoOptimize.optimizeWrite | Write fewer, larger files |
| delta.autoOptimize.autoCompact | Compact small files after writes |
| Predictive optimization (Databricks UC) | Platform schedules OPTIMIZE/VACUUM |

## Real-World Example

A food-delivery platform's order-events table had 300,000 files after a month of streaming. Enabling both properties and running a one-time OPTIMIZE brought it under a few thousand files and kept it there.

## Python Syntax and Verified Output

```python
import math
rows_per_batch, batches, tasks = 20_000, 60, 200
rows_per_file_target = 100_000
without = batches * tasks                                   # each task writes a file
with_ow = batches * max(1, math.ceil(rows_per_batch / rows_per_file_target))
print("files without optimized writes:", without)
print("files with optimized writes:", with_ow)
```

```text
files without optimized writes: 12000
files with optimized writes: 60
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Platform Syntax Reference

```sql
ALTER TABLE main.silver.order_events SET TBLPROPERTIES (
  'delta.autoOptimize.optimizeWrite' = 'true',
  'delta.autoOptimize.autoCompact'   = 'true');

-- Databricks: let the platform manage maintenance for UC managed tables
ALTER CATALOG main ENABLE PREDICTIVE OPTIMIZATION;
```

**Not executed:** Requires Spark with Delta Lake (or Databricks / Unity Catalog) and real tables. Verify against your runtime version.

## Common Mistakes

- Enabling optimized writes on very large batch jobs that already write big files, paying for an unnecessary shuffle.
- Assuming auto-compaction replaces clustering or Z-ordering.
- Expecting auto-compaction to help concurrent writers; it can add commits that conflict.

## Troubleshooting

If writes become slower after enabling optimized writes, the extra shuffle may be expensive for already-large batches; disable it for that table. If auto-compaction causes concurrency conflicts with other writers, disable it and use scheduled OPTIMIZE instead.

## Interview Questions

### Q: What are optimized writes?
> level: Basic | type: Definition

An adaptive shuffle before writing so each partition writes fewer, larger files.

### Q: What is auto-compaction?
> level: Basic | type: Definition

A small automatic compaction after a write when touched partitions have many small files.

### Q: When would you not use optimized writes?
> level: Advanced | type: Scenario-based

For large batch writes that already produce well-sized files, because the extra shuffle adds cost.

### Q: How do these relate to OPTIMIZE?
> level: Intermediate | type: Comparison

They prevent or reduce small files automatically; OPTIMIZE remains for larger compaction and clustering.

## Check Your Understanding

<details>
<summary>Which feature runs during the write: optimized writes or auto-compaction?</summary>

**Answer:** Optimized writes. Auto-compaction runs after the write commits.

</details>

## Practice

1. Enable both properties on a streaming test table and compare file counts.
2. Measure write time with and without optimized writes.
3. Decide which tables in your project need each feature.

## Summary

- Optimized writes: fewer, bigger files at write time.
- Auto-compaction: quick compaction after writes.
- Keep OPTIMIZE or predictive optimization for clustering.
