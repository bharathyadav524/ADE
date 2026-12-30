---
id: c23-t028
title: "What is Change Data Feed?"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, what-is-change-data-feed]
objectives:
  - "Answer 'What is Change Data Feed?' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t027]
related: [c23-t029, c23-t030, c23-t013]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**What is Change Data Feed?**

## Short Interview Definition

Change Data Feed (CDF) is a Delta feature that records row-level changes (inserts, updates with before and after images, and deletes) for each commit, so downstream jobs can read only what changed between versions.

## Technical Definition

Enable with `delta.enableChangeDataFeed = true`. After enabling, DML operations write change data (in `_change_data` files, or derived from add/remove files for insert-only or full-file changes). Reading uses `table_changes('t', startVersion[, endVersion])` in SQL or `.option('readChangeFeed','true').option('startingVersion', n)` in batch/streaming. Each row adds metadata columns: `_change_type` (`insert`, `update_preimage`, `update_postimage`, `delete`), `_commit_version`, `_commit_timestamp`. CDF is available only for versions after it was enabled and is subject to retention/VACUUM.

## Detailed Explanation

Without CDF, a downstream job that wants 'what changed in Silver since last run' must compare full tables or rely on timestamp columns, which miss deletes and are error-prone.

With CDF:
- An **update** appears as two rows: `update_preimage` (old values) and `update_postimage` (new values).
- A **delete** appears as a `delete` row with the deleted values.
- An **insert** appears as an `insert` row.

This makes Silver-to-Gold incremental processing, audit trails and downstream syncs (search indexes, caches, other databases) simple and reliable.

**Practical situation:** A Gold `customer_360` table refreshes every 15 minutes by reading only CDF rows from `silver.customers` since the last processed version, instead of reprocessing 80 million customers.

## Simple Explanation

CDF is like the 'changes' report your bank sends: not your whole account history, only today's deposits, withdrawals and corrections, with the old and new amounts.

## Why It Matters

CDF is the standard way to build incremental pipelines on Delta. Interviewers ask about `_change_type` values and how CDF differs from CDC and time travel.

## How It Works Internally

1. Enable CDF on the table (before the changes you want to capture).
2. Each INSERT/UPDATE/DELETE/MERGE commit stores change rows.
3. A consumer stores the last processed version.
4. It reads changes from lastVersion + 1 to the latest version.
5. It applies them downstream and saves the new last version.

## Visual Explanation

This diagram shows how **What is Change Data Feed?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC[("source DB")] --> LOG["transaction log / CDC table"]
  LOG --> OPS["insert, update, delete rows + operation"]
  OPS --> APPLY["MERGE into target in order"]
  APPLY --> T[("target in sync")]
```

## Comparison Table

| _change_type | Meaning |
| --- | --- |
| insert | New row |
| update_preimage | Row values before an update |
| update_postimage | Row values after an update |
| delete | Row that was deleted |

## Real-World Example

An e-commerce company syncs product changes from Delta to an Azure AI Search index. A job reads CDF every 5 minutes, upserts postimages and removes deletes from the index.

## Python Syntax and Verified Output

```python
changes = [
    {"id": 7, "city": "Chennai",   "_change_type": "update_preimage",  "_commit_version": 51},
    {"id": 7, "city": "Bengaluru", "_change_type": "update_postimage", "_commit_version": 51},
    {"id": 9, "city": "Pune",      "_change_type": "delete",           "_commit_version": 52},
    {"id": 12, "city": "Hyderabad","_change_type": "insert",           "_commit_version": 52},
]
last_processed = 50
for c in changes:
    if c["_commit_version"] > last_processed and c["_change_type"] != "update_preimage":
        print(c["_commit_version"], c["_change_type"], c["id"], c["city"])
```

```text
51 update_postimage 7 Bengaluru
52 delete 9 Pune
52 insert 12 Hyderabad
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Platform Syntax Reference

```sql
ALTER TABLE main.silver.customers SET TBLPROPERTIES ('delta.enableChangeDataFeed' = 'true');

SELECT id, city, _change_type, _commit_version, _commit_timestamp
FROM table_changes('main.silver.customers', 51)
WHERE _change_type <> 'update_preimage';
```

**Not executed:** Requires Spark with Delta Lake (or Databricks / Unity Catalog) and real tables. Verify against your runtime version.

## Common Mistakes

- Expecting CDF for versions before it was enabled.
- Processing both preimage and postimage as new rows, doubling updates.
- Letting VACUUM remove change files before consumers read them.

## Troubleshooting

If `table_changes` fails with 'Error getting change data for range', either CDF was not enabled for those versions or files were removed by VACUUM/log retention. Enable CDF earlier, ensure consumers run more often than retention, and fall back to a full refresh to recover.

## Interview Questions

### Q: What is Delta Change Data Feed?
> level: Basic | type: Definition

A feature that records row-level inserts, updates (pre/post images) and deletes per commit so consumers can read only changes.

### Q: What values can _change_type have?
> level: Intermediate | type: Definition

insert, update_preimage, update_postimage, delete.

### Q: CDF vs time travel for finding changes?
> level: Advanced | type: Comparison

Time travel needs comparing two full snapshots; CDF gives exact changed rows, including deletes, with version metadata.

### Q: CDF vs CDC?
> level: Intermediate | type: Comparison

CDC captures changes from a source database's log; CDF is Delta's own change log for changes made to Delta tables.

## Check Your Understanding

<details>
<summary>An UPDATE changes one row. How many CDF rows are produced?</summary>

**Answer:** Two: update_preimage and update_postimage.

</details>

## Practice

1. Enable CDF, run insert/update/delete and query table_changes.
2. Write logic that keeps only the latest postimage per key.
3. Explain why consumers must run within retention.

## Summary

- CDF records row-level changes per commit.
- Updates produce pre- and post-images; deletes are explicit.
- Ideal for incremental Silver → Gold and downstream syncs.
