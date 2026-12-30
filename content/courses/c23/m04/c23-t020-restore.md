---
id: c23-t020
title: "RESTORE"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, restore]
objectives:
  - "Answer 'RESTORE' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t019]
related: [c23-t017, c23-t019, c23-t021]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**RESTORE**

## Short Interview Definition

`RESTORE TABLE` rolls a Delta table back to an earlier version or timestamp by creating a new commit that makes the table's active files match that older version.

## Technical Definition

`RESTORE TABLE t TO VERSION AS OF n` (or `TO TIMESTAMP AS OF ts`) computes the difference between the current snapshot and version n, then commits `add` actions for files in n that are not current and `remove` actions for current files not in n. History is not erased: the restore itself becomes a new version with operation RESTORE and metrics such as `num_restored_files` and `removed_files_size`. It fails if the needed data files were VACUUMed.

## Detailed Explanation

RESTORE is **forward-moving**: if the current version is 212 and you restore to 211, the result is version **213**, whose content equals version 211. Version 212 still exists in history.

Things to know:
- Downstream streaming readers may see the restore as a large change; check them after a restore.
- RESTORE changes data, not table permissions.
- Prefer RESTORE over manually copying files.

**Practical situation:** After a bad overwrite at 03:00 (v212), the on-call engineer runs `RESTORE TABLE silver.prices TO VERSION AS OF 211`. The table becomes v213 with the good data, and the fixed job is rerun later.

## Simple Explanation

It is like 'Restore this version' in OneDrive version history. The file goes back to the old content, but OneDrive keeps a record that you restored it.

## Why It Matters

RESTORE is the fastest recovery tool in a Delta lakehouse and a common scenario question.

## How It Works Internally

1. Choose the target version using DESCRIBE HISTORY.
2. Delta compares the current file list with the target version's file list.
3. It commits re-adds for missing old files and removes for extra current files.
4. The table now matches the target version as a new version number.
5. History keeps both the bad version and the restore.

## Visual Explanation

```mermaid
flowchart LR
  V211["v211 good"] --> V212["v212 bad overwrite"]
  V212 --> R["RESTORE TO VERSION AS OF 211"]
  R --> V213["v213 = content of v211<br/>operation RESTORE"]
  V211 -.->|"files re-added"| V213
```

## Comparison Table

| Option | Effect |
| --- | --- |
| RESTORE ... TO VERSION AS OF n | Match exact version n |
| RESTORE ... TO TIMESTAMP AS OF ts | Match the version current at ts |
| Time travel SELECT | Read old data without changing the table |

## Real-World Example

A retailer's price table was wiped by a faulty pipeline during Diwali sale hours. RESTORE brought prices back within two minutes, while the pipeline fix went through testing.

## Python Syntax and Verified Output

```python
history = {211: {"f1", "f2"}, 212: {"f9"}}   # active files per version
current_v = 212
def restore(to_v):
    global current_v
    target, now = history[to_v], history[current_v]
    adds, removes = sorted(target - now), sorted(now - target)
    current_v += 1
    history[current_v] = set(target)
    return current_v, adds, removes
v, adds, removes = restore(211)
print("new version:", v, "re-added:", adds, "removed:", removes)
print("versions in history:", sorted(history))
```

```text
new version: 213 re-added: ['f1', 'f2'] removed: ['f9']
versions in history: [211, 212, 213]
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Platform Syntax Reference

```sql
DESCRIBE HISTORY main.silver.prices LIMIT 5;
RESTORE TABLE main.silver.prices TO VERSION AS OF 211;
-- or
RESTORE TABLE main.silver.prices TO TIMESTAMP AS OF '2026-12-07 02:55:00';
```

**Not executed:** Requires Spark with Delta Lake (or Databricks / Unity Catalog) and real tables. Verify against your runtime version.

## Common Mistakes

- Thinking RESTORE deletes the bad version from history.
- Restoring without stopping the faulty job, so it overwrites again.
- Forgetting downstream tables built from the bad version.

## Troubleshooting

If RESTORE fails with missing files, the target version's files were VACUUMed. Pick a newer available version or rebuild from the source. After a successful restore, rerun downstream Gold jobs and check streaming consumers.

## Interview Questions

### Q: What does RESTORE do?
> level: Basic | type: Definition

Rolls a Delta table back to an earlier version or timestamp by committing a new version whose content matches the old one.

### Q: Current version is 50, you restore to 45. What is the new version number?
> level: Intermediate | type: Definition

51. RESTORE adds a new commit; history is preserved.

### Q: When can RESTORE fail?
> level: Intermediate | type: Troubleshooting

When data files of the target version have been VACUUMed or log history is no longer available.

### Q: What else must you do after restoring a Silver table?
> level: Advanced | type: Scenario-based

Stop or fix the faulty job, rebuild dependent Gold tables, check streaming consumers and communicate to report owners.

## Check Your Understanding

<details>
<summary>Does RESTORE remove version 212 from DESCRIBE HISTORY?</summary>

**Answer:** No. Version 212 stays in history; the restore becomes a new version.

</details>

## Practice

1. Overwrite a test table by mistake and restore it.
2. Check the RESTORE operationMetrics.
3. Write a short runbook for 'bad overwrite in Silver'.

## Summary

- RESTORE rolls back by creating a new commit.
- History is preserved.
- It needs the old data files, so VACUUM limits it.
