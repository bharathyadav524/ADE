---
id: c23-t006
title: "What is the transaction log (_delta_log)?"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, what-is-the-transaction-log-delta-log]
objectives:
  - "Answer 'What is the transaction log (_delta_log)?' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t005]
related: [c23-t007, c23-t008, c23-t009]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**What is the transaction log (_delta_log)?**

## Short Interview Definition

The transaction log is the `_delta_log` folder inside a Delta table. It is an ordered record of every committed change, and it is the single source of truth for which data files belong to the table.

## Technical Definition

`_delta_log` contains JSON files named with 20-digit zero-padded version numbers (`00000000000000000000.json`, `00000000000000000001.json`, ...). Each file holds newline-delimited **actions**: `protocol`, `metaData` (schema, partition columns, properties), `add` (new data file with size, partition values and statistics), `remove` (logically deleted file with deletion timestamp), `txn` (idempotent streaming/application IDs), `commitInfo` (operation, user, metrics) and newer actions such as `domainMetadata`. Periodic Parquet checkpoints and a `_last_checkpoint` file speed up state reconstruction.

## Detailed Explanation

A Delta table's **state at version N** = replay of all actions from version 0 to N (or from the latest checkpoint up to N).

- An `add` puts a file into the table.
- A `remove` takes a file out of the table logically. The Parquet file stays on disk until `VACUUM` deletes it, which is why time travel works.
- `metaData` changes when schema or properties change.

Because readers trust **only** the log, a file that exists in storage but is not in an `add` action is invisible. This is why a failed write never corrupts a Delta table: its files were never committed.

**Practical situation:** After a `DELETE FROM orders WHERE country = 'XX'`, the new commit has `remove` actions for the old files that contained XX rows and `add` actions for rewritten files without those rows (or deletion vectors, if enabled).

## Simple Explanation

The `_delta_log` is like a bank passbook. Your balance is not stored as one number; it is calculated from every deposit and withdrawal entry in order. The table's current files are calculated the same way, from every add and remove entry.

## Why It Matters

Almost every advanced Delta question (ACID, time travel, concurrency, VACUUM, checkpoints) depends on understanding the log.

## How It Works Internally

1. Version 0 commit creates the table with `protocol` and `metaData` actions, plus `add` actions for initial files.
2. Each later write creates the next version file with its `add` / `remove` / `commitInfo` actions.
3. Every 10 commits (default in open-source Delta), a Parquet checkpoint summarizes the full state.
4. A reader finds the latest checkpoint (`_last_checkpoint`), loads it, then applies later JSON commits.
5. The resulting set of active `add` files, schema and properties is the snapshot the query uses.

## Visual Explanation

This diagram shows how **What is the transaction log (_delta_log)?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  V0["00000.json<br/>add file A"] --> V1["00001.json<br/>add file B"] --> V2["00002.json<br/>remove A, add C (UPDATE)"]
  V2 --> CP["checkpoint every N commits (.parquet)"]
  Q["SELECT ... VERSION AS OF 1"] -.-> V1
```

## Comparison Table

| Action | Meaning |
| --- | --- |
| protocol | Minimum reader/writer versions and table features |
| metaData | Schema, partition columns, table properties |
| add | Data file added, with size, partition values, stats |
| remove | Data file logically removed (kept for time travel) |
| txn | Application ID + version for idempotent writes |
| commitInfo | Operation, user, time, metrics (informational) |

## Real-World Example

A data engineer opens `00000000000000000012.json` to investigate a sudden row drop. The `commitInfo` shows operation `WRITE` with mode `Overwrite` by a service principal at 02:10, revealing that a job ran with the wrong mode.

## Python Syntax and Verified Output

```python
import json
# Simplified _delta_log commits (newline-delimited JSON actions)
commits = {
 0: ['{"metaData":{"schema":"order_id INT, amount INT"}}',
     '{"add":{"path":"A.parquet"}}', '{"add":{"path":"B.parquet"}}'],
 1: ['{"add":{"path":"C.parquet"}}'],
 2: ['{"remove":{"path":"A.parquet"}}', '{"add":{"path":"D.parquet"}}'],
}
def state(version):
    files = set()
    for v in range(version + 1):
        for line in commits[v]:
            a = json.loads(line)
            if "add" in a: files.add(a["add"]["path"])
            if "remove" in a: files.discard(a["remove"]["path"])
    return sorted(files)
for v in range(3):
    print("version", v, "->", state(v))
```

```text
version 0 -> ['A.parquet', 'B.parquet']
version 1 -> ['A.parquet', 'B.parquet', 'C.parquet']
version 2 -> ['B.parquet', 'C.parquet', 'D.parquet']
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Common Mistakes

- Deleting old JSON files in `_delta_log` to 'save space'. This breaks the table.
- Thinking `remove` deletes the file physically. Only VACUUM does that.
- Assuming the log stores row data. It stores file-level metadata, not rows.

## Troubleshooting

If you see `DeltaFileNotFoundException` or 'file referenced in the transaction log cannot be found', a data file listed in the log was deleted outside Delta (manual delete, aggressive VACUUM or storage lifecycle policy). Restore the file from storage soft-delete if possible; otherwise `FSCK REPAIR TABLE` (Databricks) removes the missing file entries, which loses that data.

## Interview Questions

### Q: What is _delta_log?
> level: Basic | type: Definition

The ordered transaction log folder of a Delta table containing JSON commits and Parquet checkpoints. It is the source of truth for the table's files, schema and versions.

### Q: What actions are stored in a commit file?
> level: Intermediate | type: Definition

protocol, metaData, add, remove, txn, commitInfo (and newer ones such as domainMetadata).

### Q: Why does a removed file still exist on disk?
> level: Intermediate | type: Definition

A remove is logical so older versions can still read the file for time travel. VACUUM physically deletes it after the retention period.

### Q: How does a reader build the current snapshot quickly on a table with 100,000 commits?
> level: Advanced | type: Definition

It reads `_last_checkpoint`, loads that Parquet checkpoint (full state) and replays only the few JSON commits after it.

### Q: What causes 'file referenced in the transaction log cannot be found'?
> level: Advanced | type: Troubleshooting

A committed data file was deleted outside Delta, for example by a manual delete, a storage lifecycle rule or VACUUM with too-short retention while a reader used an old version.

## Check Your Understanding

<details>
<summary>A Parquet file exists in the table folder but is not in any add action. Is it part of the table?</summary>

**Answer:** No. Only files added by committed log entries (and not later removed) are part of the table.

</details>

## Practice

1. Open the first JSON commit of a test table and identify each action.
2. Run UPDATE and find the remove and add actions it created.
3. Simulate the snapshot for versions 0–2 by hand using the diagram.

## Summary

- `_delta_log` holds ordered JSON commits plus Parquet checkpoints.
- Table state = replay of add/remove/metaData actions.
- Never edit or delete log or data files outside Delta.
