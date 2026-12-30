---
id: c23-t007
title: "How are commits recorded?"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, how-are-commits-recorded]
objectives:
  - "Answer 'How are commits recorded?' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t006]
related: [c23-t006, c23-t010, c23-t008]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**How are commits recorded?**

## Short Interview Definition

A Delta commit writes new data files first, then atomically creates the next version JSON file in `_delta_log`. The transaction exists only if that log file is created successfully.

## Technical Definition

The writer reads the current snapshot (version N), writes new Parquet files, builds the list of actions, and attempts to create `N+1.json` using a mutually exclusive, put-if-absent operation (atomic rename on HDFS/ADLS, conditional PUT or a log store such as DynamoDB on older S3 setups). If the file already exists, another writer committed first; the writer checks for logical conflicts and retries with the next version number, or fails with a concurrency exception.

## Detailed Explanation

Writing a commit has two phases:

1. **Write data files.** These new Parquet files are invisible to readers because no log entry points to them yet.
2. **Write the log entry.** Creating `N+1.json` is the single atomic step that publishes the change.

If the job crashes in phase 1, the files are orphans and VACUUM eventually removes them. If two writers try to create the same version file, only one wins. This tiny atomic step is what turns ordinary cloud storage into a transactional system.

**Practical situation:** Two Databricks jobs append to the same table. Job A creates `00000000000000000045.json`. Job B also tries version 45, finds it exists, checks that A only appended (no conflict with B's append), and commits as version 46.

## Simple Explanation

It is like booking a railway seat. You can fill in the whole form (write data files), but the booking is confirmed only when the system issues your PNR (the log file). If someone gets the PNR for that seat first, you try the next seat.

## Why It Matters

This explains why Delta is ACID, why failed jobs do not corrupt tables, and why concurrent writes can conflict.

## How It Works Internally

1. Read the latest snapshot: version N.
2. Write new Parquet data files into the table folder.
3. Prepare actions: add, remove, metaData (if schema changed), commitInfo.
4. Try to create `_delta_log/<N+1>.json` atomically (put-if-absent).
5. Success: the commit is visible. Failure because the file exists: check conflicts, then retry as N+2 or fail.

## Visual Explanation

This diagram shows how **How are commits recorded?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  V0["00000.json<br/>add file A"] --> V1["00001.json<br/>add file B"] --> V2["00002.json<br/>remove A, add C (UPDATE)"]
  V2 --> CP["checkpoint every N commits (.parquet)"]
  Q["SELECT ... VERSION AS OF 1"] -.-> V1
```

## Real-World Example

A streaming job crashes after writing 20 Parquet files but before creating the log entry. Dashboards are unaffected, the restarted stream rewrites the micro-batch, and the 20 orphan files are removed by the next VACUUM after the retention period.

## Python Syntax and Verified Output

```python
import os, tempfile
log_dir = tempfile.mkdtemp()
def try_commit(version, actions):
    path = os.path.join(log_dir, f"{version:020d}.json")
    try:
        fd = os.open(path, os.O_CREAT | os.O_EXCL | os.O_WRONLY)  # put-if-absent
    except FileExistsError:
        return False
    with os.fdopen(fd, "w") as f:
        f.write(actions)
    return True
print("writer A commits v45:", try_commit(45, '{"add":"a.parquet"}'))
print("writer B commits v45:", try_commit(45, '{"add":"b.parquet"}'))
print("writer B retries v46:", try_commit(46, '{"add":"b.parquet"}'))
print(sorted(os.listdir(log_dir)))
```

```text
writer A commits v45: True
writer B commits v45: False
writer B retries v46: True
['00000000000000000045.json', '00000000000000000046.json']
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Common Mistakes

- Thinking each data file is committed separately. The whole transaction is one log entry.
- Running multi-cluster writes on S3 with old Delta versions without a supported log store, which can break mutual exclusion.
- Assuming orphan files mean corruption. They are harmless until VACUUM removes them.

## Troubleshooting

If commits are slow on a very active table, check how often concurrent writers retry (commitInfo metrics, driver logs) and how big the log has grown. Reduce many tiny commits (for example, larger streaming trigger intervals) and make sure checkpoints are being created.

## Interview Questions

### Q: When is a Delta transaction considered committed?
> level: Basic | type: Definition

When the next version JSON file is successfully and atomically created in `_delta_log`.

### Q: What happens to data files if a job fails before committing?
> level: Intermediate | type: Scenario-based

They stay as uncommitted orphan files, invisible to readers, and are later removed by VACUUM.

### Q: How do two writers avoid creating the same version?
> level: Advanced | type: Definition

Creating the version file uses a mutually exclusive put-if-absent or atomic rename. Only one succeeds; the other detects the existing file, checks conflicts and retries or fails.

### Q: Why did older S3 setups need a DynamoDB log store for multi-cluster writes?
> level: Advanced | type: Scenario-based

S3 historically lacked put-if-absent, so a separate coordination service was needed to guarantee only one writer creates each version file.

## Check Your Understanding

<details>
<summary>A job writes 100 Parquet files and crashes before the log write. What do readers see?</summary>

**Answer:** The previous version. The 100 files are not referenced by any commit, so they are invisible.

</details>

## Practice

1. Run the Python simulation and add a third writer.
2. List the files in `_delta_log` after three appends and match versions to operations.
3. Explain the two phases of a commit to a teammate in one minute.

## Summary

- Commit = write data files, then atomically create the next log file.
- The log write is the single visibility point.
- Failed writes leave only orphan files, never partial tables.
