---
id: c23-t019
title: "DESCRIBE HISTORY"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, describe-history]
objectives:
  - "Answer 'DESCRIBE HISTORY' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t018]
related: [c23-t018, c23-t020, c23-t042]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**DESCRIBE HISTORY**

## Short Interview Definition

`DESCRIBE HISTORY` shows the commit history of a Delta table: version, timestamp, user, operation, parameters and metrics for each commit, newest first.

## Technical Definition

Output columns include `version`, `timestamp`, `userId`, `userName`, `operation` (WRITE, MERGE, UPDATE, DELETE, OPTIMIZE, VACUUM START/END, RESTORE, CREATE TABLE, SET TBLPROPERTIES ...), `operationParameters` (mode, predicates), `job`, `notebook`, `clusterId`, `readVersion`, `isolationLevel`, `isBlindAppend` and `operationMetrics` (numOutputRows, numTargetRowsUpdated, numTargetFilesRemoved, executionTimeMs ...). It reads `commitInfo` actions from the retained log.

## Detailed Explanation

Think of DESCRIBE HISTORY as the **audit trail and debugging tool** of a Delta table. Use it to answer:

- Who changed this table and when?
- Which job or notebook ran the change?
- How many rows did the last MERGE update, insert or delete?
- When did the schema or properties change?
- What version should I restore to?

History is available only as long as log retention keeps the entries (default 30 days).

**Practical situation:** A Gold table suddenly has 40% fewer rows. `DESCRIBE HISTORY` shows a `WRITE` with `mode: Overwrite` at 02:14 by a new pipeline, which had a filter bug.

## Simple Explanation

It is the CCTV record of your table: it shows who came in, what they did and at what time.

## Why It Matters

Production support for Delta tables starts with DESCRIBE HISTORY. Interviewers expect you to use it for root-cause analysis.

## How It Works Internally

1. Delta reads the commitInfo action from each retained JSON commit.
2. It returns one row per version, newest first.
3. You filter or limit (for example `LIMIT 10`).
4. You inspect operation, parameters and metrics to understand each change.

## Visual Explanation

This diagram shows how **DESCRIBE HISTORY** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  V0["00000.json<br/>add file A"] --> V1["00001.json<br/>add file B"] --> V2["00002.json<br/>remove A, add C (UPDATE)"]
  V2 --> CP["checkpoint every N commits (.parquet)"]
  Q["SELECT ... VERSION AS OF 1"] -.-> V1
```

## Comparison Table

| Column | Use |
| --- | --- |
| version / timestamp | When the change happened |
| userName / job / notebook | Who or what made it |
| operation | WRITE, MERGE, DELETE, OPTIMIZE, RESTORE ... |
| operationParameters | Mode, predicate, merge conditions |
| operationMetrics | Rows and files added, updated, removed |

## Real-World Example

A support engineer uses `operationMetrics.numTargetRowsInserted` from the last MERGE to confirm that yesterday's CDC batch inserted 12,431 rows, matching the source count.

## Python Syntax and Verified Output

```python
history = [
    {"version": 57, "operation": "WRITE", "mode": "Overwrite", "rows": 6000, "user": "svc-new-pipeline"},
    {"version": 56, "operation": "MERGE", "mode": None, "rows": 10000, "user": "svc-silver"},
    {"version": 55, "operation": "OPTIMIZE", "mode": None, "rows": 0, "user": "svc-maint"},
]
suspects = [h for h in history if h["operation"] == "WRITE" and h["mode"] == "Overwrite"]
for h in suspects:
    print(f"v{h['version']} {h['operation']} {h['mode']} by {h['user']} rows={h['rows']}")
```

```text
v57 WRITE Overwrite by svc-new-pipeline rows=6000
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Platform Syntax Reference

```sql
DESCRIBE HISTORY main.gold.sales LIMIT 10;

-- Filter history with SQL (Databricks)
SELECT version, timestamp, userName, operation, operationMetrics
FROM (DESCRIBE HISTORY main.gold.sales)
WHERE operation IN ('WRITE', 'MERGE', 'DELETE');
```

**Not executed:** Requires Spark with Delta Lake (or Databricks / Unity Catalog) and real tables. Verify against your runtime version.

## Common Mistakes

- Relying on history for audit beyond 30 days without changing log retention.
- Ignoring operationMetrics and comparing only row counts manually.
- Running jobs under personal accounts, so history does not show the real pipeline owner.

## Troubleshooting

If DESCRIBE HISTORY shows fewer versions than expected, log retention removed old entries. For permanent auditing, export history regularly to an audit table (for example a scheduled job that appends DESCRIBE HISTORY output).

## Interview Questions

### Q: What does DESCRIBE HISTORY show?
> level: Basic | type: Definition

Per-commit version, timestamp, user, operation, parameters and metrics for a Delta table.

### Q: How do you find who deleted rows from a table yesterday?
> level: Intermediate | type: Scenario-based

Run DESCRIBE HISTORY, filter operation = 'DELETE' (or MERGE/WRITE) around that time and read userName, job and operationParameters.

### Q: Where does history data come from?
> level: Advanced | type: Definition

From the commitInfo action in each JSON commit in _delta_log, limited by log retention.

### Q: How would you keep a long-term audit trail?
> level: Advanced | type: Scenario-based

Schedule a job to copy DESCRIBE HISTORY output into an audit Delta table, and/or raise log retention for critical tables.

## Check Your Understanding

<details>
<summary>Which column tells you how many rows a MERGE updated?</summary>

**Answer:** operationMetrics (for example numTargetRowsUpdated).

</details>

## Practice

1. Run DESCRIBE HISTORY on a table after INSERT, MERGE and OPTIMIZE and compare operations.
2. Find the version before a suspicious overwrite.
3. Build a daily job that saves history to an audit table.

## Summary

- DESCRIBE HISTORY = audit trail of every commit.
- Use operation, parameters and metrics for root-cause analysis.
- History is limited by log retention unless exported.
