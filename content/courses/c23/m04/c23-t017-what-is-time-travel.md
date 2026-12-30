---
id: c23-t017
title: "What is time travel?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, what-is-time-travel]
objectives:
  - "Answer 'What is time travel?' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t016]
related: [c23-t018, c23-t019, c23-t020]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**What is time travel?**

## Short Interview Definition

Time travel lets you query a Delta table as it was at an earlier version or timestamp, because old data files and log entries are kept until retention cleanup.

## Technical Definition

Each commit creates a new table version. Because removed files are only logically removed, Delta can rebuild any earlier snapshot from the log as long as the needed JSON/checkpoint files (kept for `delta.logRetentionDuration`, default 30 days) and data files (kept until VACUUM, default retention 7 days via `delta.deletedFileRetentionDuration`) still exist. Queries use `VERSION AS OF` / `TIMESTAMP AS OF` in SQL or `versionAsOf` / `timestampAsOf` reader options.

## Detailed Explanation

Time travel is used for:

- **Debugging:** compare today's table with yesterday's to see what changed.
- **Recovery:** read or restore data before a bad job.
- **Reproducibility:** train an ML model on an exact table version and record that version.
- **Auditing:** show regulators the data as it was on a reporting date.

It is **not** a long-term backup. Retention settings decide how far back you can go, and VACUUM permanently removes old files.

**Practical situation:** A bad deployment overwrote `silver.prices` at 03:00. The team queried `VERSION AS OF 211` (the last good version) to confirm the correct prices before restoring.

## Simple Explanation

It is like the 'Version history' in Google Docs or OneDrive. You can open the file as it was last Tuesday, check it, and copy back what you need.

## Why It Matters

Time travel is one of Delta's most asked-about features, especially how it works internally and what limits it.

## How It Works Internally

1. Every commit creates version N+1.
2. Old data files are marked `remove` but stay on storage.
3. A time travel query picks a version (or the latest version at a timestamp).
4. Delta rebuilds that snapshot from the log and reads its files.
5. If VACUUM or log cleanup removed needed files, the query fails.

## Visual Explanation

This diagram shows how **What is time travel?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  V0["00000.json<br/>add file A"] --> V1["00001.json<br/>add file B"] --> V2["00002.json<br/>remove A, add C (UPDATE)"]
  V2 --> CP["checkpoint every N commits (.parquet)"]
  Q["SELECT ... VERSION AS OF 1"] -.-> V1
```

## Comparison Table

| Limit | Default | Controlled by |
| --- | --- | --- |
| Data files for old versions | 7 days after removal | delta.deletedFileRetentionDuration + VACUUM |
| Log history | 30 days | delta.logRetentionDuration |

## Real-World Example

A data science team records `table_version = 845` in MLflow when training a churn model, so six weeks later they can retrain on exactly the same data (after raising retention for that table).

## Python Syntax and Verified Output

```python
history = {
    210: {"tomato": 30, "onion": 40},
    211: {"tomato": 32, "onion": 41},
    212: {"tomato": 0, "onion": 0},     # bad job
}
def read(version_as_of=None):
    v = max(history) if version_as_of is None else version_as_of
    return v, history[v]
print("latest:", read())
print("time travel to 211:", read(211))
```

```text
latest: (212, {'tomato': 0, 'onion': 0})
time travel to 211: (211, {'tomato': 32, 'onion': 41})
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Platform Syntax Reference

```sql
SELECT * FROM main.silver.prices VERSION AS OF 211;
SELECT * FROM main.silver.prices TIMESTAMP AS OF '2026-12-07 02:00:00';
```

**Not executed:** Requires Spark with Delta Lake (or Databricks / Unity Catalog) and real tables. Verify against your runtime version.

## Common Mistakes

- Treating time travel as a backup strategy for months of history.
- Running VACUUM with very short retention and then expecting old versions to work.
- Using timestamps without remembering they map to the commit time, not business date.

## Troubleshooting

'Cannot time travel Delta table to version X. Available versions: [Y, Z]' means the log or data files for X were cleaned up. You cannot recover them through Delta. For the future, raise `delta.logRetentionDuration` and `delta.deletedFileRetentionDuration` on tables that need longer history, or take explicit deep clones as snapshots.

## Interview Questions

### Q: What is Delta time travel?
> level: Basic | type: Definition

Querying a Delta table as of an earlier version or timestamp, using retained log entries and data files.

### Q: How does time travel work internally?
> level: Intermediate | type: Definition

Delta rebuilds the snapshot for the requested version from the transaction log and reads the data files listed there, which still exist because removals are logical.

### Q: What limits how far back you can time travel?
> level: Intermediate | type: Definition

Log retention (default 30 days) and VACUUM of removed data files (default 7 days retention).

### Q: Should time travel replace backups?
> level: Advanced | type: Scenario-based

No. It is short-term recovery. Use deep clones, storage replication or backups for long-term disaster recovery.

## Check Your Understanding

<details>
<summary>A table was VACUUMed with 7-day retention. Can you read a version from 20 days ago?</summary>

**Answer:** Probably not. Data files removed more than 7 days ago may be deleted, so that version cannot be read.

</details>

## Practice

1. Update a test table three times and query each version.
2. Find the version that was current at a specific timestamp.
3. Decide retention settings for a finance table that needs 90 days of history.

## Summary

- Time travel reads older table versions.
- It works because removed files and log entries are retained.
- Retention and VACUUM decide how far back it works.
