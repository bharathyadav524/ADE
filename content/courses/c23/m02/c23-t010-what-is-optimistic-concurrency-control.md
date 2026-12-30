---
id: c23-t010
title: "What is optimistic concurrency control?"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, what-is-optimistic-concurrency-control]
objectives:
  - "Answer 'What is optimistic concurrency control?' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t009]
related: [c23-t007, c23-t009, c23-t013]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**What is optimistic concurrency control?**

## Short Interview Definition

Optimistic concurrency control lets multiple writers work at the same time without locks. At commit time, each writer checks whether other commits changed data it depended on; if not, it commits, otherwise it fails with a conflict.

## Technical Definition

Each writer records the snapshot version it read and the files/partitions it read and wrote. When committing version N+1 fails because others committed, Delta inspects those newer commits. Blind appends rarely conflict. Conflicts arise when concurrent operations touch the same files or partitions, for example two MERGEs or a DELETE and an UPDATE on the same partition, raising exceptions such as `ConcurrentAppendException`, `ConcurrentDeleteReadException`, `ConcurrentDeleteDeleteException`, `MetadataChangedException` or `ConcurrentTransactionException`.

## Detailed Explanation

Delta assumes conflicts are **rare** (optimistic), so it does not lock the table during the job. The check happens only at the end:

- Two jobs that only **append** new data: no conflict; both commit in order.
- Job A **updates** rows in partition `date=2026-12-01` and job B **deletes** rows in the same partition: the later one fails because the files it read were changed.
- A job changes the **schema** while another writes: `MetadataChangedException`.

Row-level concurrency features (with deletion vectors and liquid clustering on Databricks) reduce conflicts further by checking at row level instead of file level.

**Practical situation:** Two pipelines MERGE into the same `customers` table every 5 minutes. They often fail with `ConcurrentAppendException`. The fix is adding the partition or region condition to each MERGE so they touch different files, or running them sequentially.

## Simple Explanation

Two people edit different paragraphs of the same Google Doc and both save fine. If both rewrite the same paragraph, one of them is told 'someone changed this, please review'. They did not lock the document; they only checked at save time.

## Why It Matters

Concurrency errors are common in production Delta pipelines. Interviewers want you to explain why they happen and how to design around them.

## How It Works Internally

1. Writer reads snapshot version N and notes which files it read.
2. Writer writes new data files (no locks taken).
3. Writer tries to commit N+1.
4. If others committed versions N+1..M, Delta checks whether those commits added/removed files in the data this writer read or changed.
5. No overlap: commit as M+1. Overlap: throw a concurrency exception; the job must retry.

## Visual Explanation

```mermaid
flowchart TB
  A["Job A reads v10<br/>updates partition 2026-12-01"] --> CA["A commits v11"]
  B["Job B reads v10<br/>deletes in partition 2026-12-01"] --> CB["B tries commit"]
  CA --> CHK{"Did v11 change files<br/>B read or rewrites?"}
  CB --> CHK
  CHK -->|"No"| OK["B commits v12"]
  CHK -->|"Yes"| ERR["B fails:<br/>ConcurrentDeleteReadException"]
```

## Comparison Table

| Operation pair (same table) | Typical result |
| --- | --- |
| Append + Append | No conflict |
| Append + MERGE/UPDATE/DELETE | Can conflict if the DML reads files/partitions touched by the append |
| UPDATE + DELETE on same partition | Conflict |
| DML on different partitions with explicit partition filters | Usually no conflict |
| Schema change + any write | MetadataChangedException |

## Real-World Example

A company split one large nightly MERGE into per-region jobs running in parallel. They added `target.region = 'APAC'` style conditions to each MERGE so every job touched separate partitions, and concurrency failures disappeared.

## Python Syntax and Verified Output

```python
# Simplified conflict check: did newer commits touch files I read?
def can_commit(files_i_read, newer_commits_touched):
    overlap = set(files_i_read) & set(newer_commits_touched)
    return (len(overlap) == 0, sorted(overlap))
print(can_commit(["p=2026-12-01/a"], ["p=2026-12-02/x"]))   # different partition
print(can_commit(["p=2026-12-01/a"], ["p=2026-12-01/a"]))   # same file rewritten
```

```text
(True, [])
(False, ['p=2026-12-01/a'])
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Common Mistakes

- Retrying a failed MERGE forever without fixing the overlapping design.
- Not including partition filters in MERGE conditions, so the MERGE reads the whole table.
- Running schema changes during active write windows.

## Troubleshooting

For `ConcurrentAppendException` or `ConcurrentDeleteReadException`: identify the other writer with `DESCRIBE HISTORY` (look at timestamps and operations), add explicit partition or clustering-key predicates to the DML, serialize jobs that must touch the same data, or enable row-level concurrency features where available. Use bounded retries with backoff for occasional conflicts.

## Interview Questions

### Q: What is optimistic concurrency control?
> level: Basic | type: Definition

Writers proceed without locks and check for conflicting changes only at commit time; if a conflict is detected the commit fails and can be retried.

### Q: Do two append-only jobs conflict?
> level: Intermediate | type: Scenario-based

Normally no. Blind appends do not read existing data, so both can commit in sequence.

### Q: How do you reduce ConcurrentAppendException in MERGE jobs?
> level: Advanced | type: Troubleshooting

Make concurrent jobs touch disjoint data by adding explicit partition/cluster-key conditions to the MERGE ON clause, serialize conflicting jobs, or use row-level concurrency (deletion vectors + liquid clustering on Databricks).

### Q: Why not use locks instead?
> level: Advanced | type: Scenario-based

Object storage has no lock manager and locks would block readers and writers across clusters. Optimistic control scales better when conflicts are rare.

## Check Your Understanding

<details>
<summary>Job A appends to a table while Job B updates rows in a partition that A did not touch. What happens?</summary>

**Answer:** Usually both commit, because B's read set does not overlap A's added files.

</details>

## Practice

1. Design two parallel MERGE jobs on a region-partitioned table that will not conflict.
2. Find a concurrency exception in your job logs and identify the competing commit.
3. Explain the difference between pessimistic locking and optimistic concurrency.

## Summary

- No locks; conflicts are checked at commit time.
- Appends rarely conflict; overlapping DML does.
- Fix conflicts by making jobs touch disjoint data or by serializing them.
