---
id: c23-t021
title: "VACUUM and retention"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, vacuum-and-retention]
objectives:
  - "Answer 'VACUUM and retention' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t020]
related: [c23-t017, c23-t020, c23-t014]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**VACUUM and retention**

## Short Interview Definition

`VACUUM` permanently deletes data files that are no longer referenced by the table and are older than the retention threshold (default 7 days). It saves storage but removes the ability to time travel to versions that need those files.

## Technical Definition

VACUUM lists files in the table directory, finds files not referenced by the current snapshot (removed files and uncommitted orphan files) and deletes those older than the retention period (`delta.deletedFileRetentionDuration`, default `interval 7 days`, or `RETAIN n HOURS`). Retention below 168 hours is blocked unless `spark.databricks.delta.retentionDurationCheck.enabled = false`. VACUUM does not delete log files; log cleanup is governed by `delta.logRetentionDuration` (default 30 days). `VACUUM ... DRY RUN` lists files that would be deleted.

## Detailed Explanation

Why retention matters:

- **Concurrent readers and writers** may still use files from older snapshots. Deleting them too early causes 'file not found' failures in long-running queries and streams.
- **Time travel and RESTORE** need old files.
- **Compliance (GDPR)** needs old files deleted eventually.

So VACUUM is a balance: keep enough history for safety and recovery, but delete old data to control cost and meet erasure rules. Run it regularly (for example weekly) via a maintenance job, or use predictive optimization on Databricks.

**Practical situation:** A weekly maintenance job runs `VACUUM` on all Silver and Gold tables with default 7-day retention. Finance tables have 30-day data retention set in table properties for audit needs.

## Simple Explanation

It is like clearing the 'Recycle Bin' that keeps deleted files for 7 days. After emptying, you can no longer undo those deletes.

## Why It Matters

VACUUM questions test understanding of storage cost, time travel limits, concurrency safety and GDPR.

## How It Works Internally

1. Delta computes the set of files referenced by the current snapshot.
2. It lists all files in the table directory.
3. Unreferenced files older than the retention threshold become candidates.
4. DRY RUN shows them; normal run deletes them.
5. Versions that depended on deleted files can no longer be read or restored.

## Visual Explanation

This diagram shows how **VACUUM and retention** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  Q["WHERE date = '2026-12-01'"] --> STATS["file min/max stats in Delta log"]
  STATS --> SKIP["skip files whose range excludes the date"]
  SKIP --> READ["read 3 of 400 files"]
  ZO["Z-ORDER / liquid clustering co-locates similar values"] -.-> STATS
```

## Comparison Table

| Setting | Default | Affects |
| --- | --- | --- |
| delta.deletedFileRetentionDuration | interval 7 days | Which removed data files VACUUM may delete |
| delta.logRetentionDuration | interval 30 days | How long commit history is kept |
| retentionDurationCheck.enabled | true | Blocks retention below 168 hours |

## Real-World Example

An engineer ran `VACUUM RETAIN 0 HOURS` after disabling the safety check to free space. A running streaming job failed with file-not-found errors and a RESTORE request that afternoon was impossible.

## Python Syntax and Verified Output

```python
from datetime import datetime, timedelta
now = datetime(2026, 12, 8)
files = [
    ("a.parquet", "active", None),
    ("b.parquet", "removed", now - timedelta(days=3)),
    ("c.parquet", "removed", now - timedelta(days=10)),
    ("d.parquet", "orphan", now - timedelta(days=9)),
]
retention = timedelta(days=7)
to_delete = [f for f, state, t in files
             if state != "active" and now - t > retention]
print("VACUUM DRY RUN would delete:", to_delete)
```

```text
VACUUM DRY RUN would delete: ['c.parquet', 'd.parquet']
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Platform Syntax Reference

```sql
VACUUM main.silver.orders DRY RUN;          -- preview
VACUUM main.silver.orders;                  -- default 7 days
VACUUM main.silver.orders RETAIN 720 HOURS; -- keep 30 days

ALTER TABLE main.gold.finance_ledger SET TBLPROPERTIES (
  'delta.deletedFileRetentionDuration' = 'interval 30 days',
  'delta.logRetentionDuration'         = 'interval 90 days');
```

**Not executed:** Requires Spark with Delta Lake (or Databricks / Unity Catalog) and real tables. Verify against your runtime version.

## Common Mistakes

- Disabling the retention check and running RETAIN 0 HOURS in production.
- Never running VACUUM, so storage costs keep growing.
- Assuming VACUUM also deletes old log history.

## Troubleshooting

If jobs fail with 'FileNotFoundException' soon after VACUUM, retention was too short for long-running readers or streams. Restore default 7-day retention, rerun affected jobs, and schedule VACUUM outside heavy processing windows. Use DRY RUN before first-time VACUUM on large tables.

## Interview Questions

### Q: What does VACUUM do?
> level: Basic | type: Definition

Physically deletes unreferenced data files older than the retention threshold (default 7 days).

### Q: Does VACUUM delete transaction log files?
> level: Intermediate | type: Definition

No. Log files are cleaned based on delta.logRetentionDuration (default 30 days) during checkpointing.

### Q: Why is RETAIN 0 HOURS dangerous?
> level: Advanced | type: Troubleshooting

It deletes files still needed by running queries, streams and time travel, causing failures and making RESTORE impossible.

### Q: How do VACUUM and GDPR relate?
> level: Advanced | type: Scenario-based

After DELETE, the person's data remains in old files until VACUUM. Erasure is complete only after VACUUM removes them.

### Q: How would you schedule VACUUM?
> level: Intermediate | type: Scenario-based

A regular maintenance job (for example weekly) per table with retention chosen by business need, or predictive optimization on Databricks.

## Check Your Understanding

<details>
<summary>A file was removed from the table 3 days ago. Will default VACUUM delete it?</summary>

**Answer:** No. Default retention is 7 days.

</details>

## Practice

1. Run VACUUM DRY RUN on a test table.
2. Set 30-day retention on a finance table.
3. Explain to a manager why RETAIN 0 HOURS is not allowed.

## Summary

- VACUUM deletes unreferenced files older than retention (7 days default).
- It limits time travel and RESTORE.
- Log history is controlled separately (30 days default).
