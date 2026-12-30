---
id: c23-t002
title: "Problems with traditional data lakes"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, problems-with-traditional-data-lakes]
objectives:
  - "Answer 'Problems with traditional data lakes' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t001]
related: [c23-t001, c23-t009, c23-t015]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**Problems with traditional data lakes**

## Short Interview Definition

Traditional data lakes store files without transactions, schema control or versioning, which causes partial reads, corrupted tables, small-file slowdowns and the 'data swamp' problem.

## Technical Definition

A plain data lake is a folder of files (CSV, JSON, Parquet) in object storage. It has no atomic commits, no isolation between readers and writers, no schema enforcement, no row-level update or delete, no version history and no file statistics in a central log. Listing large folders in object storage is slow, and consistency depends on every job following conventions.

## Detailed Explanation

Data lakes became popular with Hadoop and cloud storage because storage was cheap and any file type could be stored. The trouble starts when many jobs write and read the same folders:

- **Failed jobs leave half-written files.** A Spark job that crashes after writing 60 of 100 files leaves 60 files that readers will happily read.
- **Readers see in-progress writes.** A report running during an overwrite may see old and new files mixed together.
- **No schema enforcement.** One upstream team changes `amount` from integer to string, and downstream jobs fail days later.
- **Updates and deletes are painful.** To delete one customer for GDPR, you must find and rewrite every file containing that customer.
- **No history.** If a bad job overwrites data, there is no undo.
- **Small files and slow listing.** Streaming jobs create thousands of tiny files; listing them is slow and queries open too many files.

Over time nobody trusts the data, and the lake becomes a **data swamp**.

**Practical situation:** A nightly job overwrites `/sales/2026/` and fails midway. The morning dashboard shows half of yesterday's sales, and no one can restore the old files.

## Simple Explanation

Imagine a shared Excel file that ten people edit at the same time without 'Track Changes' and without saving properly. Some edits are half done, some overwrite others, and there is no old version to go back to. That is a traditional data lake.

## Why It Matters

Interviewers ask this to see if you know *why* Delta Lake exists. Every Delta feature (ACID, schema enforcement, MERGE, time travel, OPTIMIZE) solves one of these problems.

## How It Works Internally

1. A job writes many Parquet files directly into a folder.
2. There is no commit step, so each file is visible as soon as it lands.
3. If the job fails, already-written files stay and look valid.
4. Readers list the folder and read every file they find, including partial or duplicate output.
5. Nothing records the old state, so the previous data cannot be restored.

## Visual Explanation

Concept map for **Problems with traditional data lakes**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Delta Lake & Lakehouse Architecture<br/>module: Lakehouse Fundamentals"] --> T(["Problems with traditional<br/>data lakes"])
  T --> D["What it is<br/>A plain data lake is a folder of<br/>files (CSV, JSON, Parquet) in<br/>object storage."]
  T --> W["Why it matters<br/>Interviewers ask this to see if<br/>you know *why* Delta Lake exists."]
  D --> E["Real example<br/>A telecom company stored call<br/>records as JSON in S3."]
  D --> M["Watch out<br/>Assuming cloud storage 'overwrite'<br/>is atomic."]
```

## Comparison Table

| Problem | Effect | Delta Lake feature that fixes it |
| --- | --- | --- |
| No atomic commit | Partial data after failures | Transaction log commits |
| No isolation | Readers see in-progress writes | Snapshot isolation |
| No schema control | Silent bad data | Schema enforcement |
| No row-level changes | Costly GDPR deletes | UPDATE, DELETE, MERGE |
| No history | No recovery from bad loads | Time travel and RESTORE |
| Small files | Slow queries | OPTIMIZE, auto-compaction |

## Real-World Example

A telecom company stored call records as JSON in S3. A schema change in one source made 30% of a month's files unreadable by the billing job. Moving to Delta Lake with schema enforcement made the next bad write fail immediately instead of silently corrupting data.

## Python Syntax and Verified Output

```python
# Simulate a failed overwrite in a plain folder (no transaction log)
folder = ["old-1.parquet", "old-2.parquet"]
new_files = ["new-1.parquet", "new-2.parquet", "new-3.parquet"]
folder.clear()                      # overwrite starts: old files deleted
for i, f in enumerate(new_files):
    if i == 2:
        print("job failed while writing", f)
        break
    folder.append(f)
print("reader sees:", folder)
print("old data recoverable:", False)
```

```text
job failed while writing new-3.parquet
reader sees: ['new-1.parquet', 'new-2.parquet']
old data recoverable: False
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Common Mistakes

- Assuming cloud storage 'overwrite' is atomic. It is not, across many files.
- Fixing small files by hand with one-off scripts instead of using table-level compaction.
- Relying on team conventions instead of enforced schemas.

## Troubleshooting

If a plain-Parquet folder shows duplicate or missing rows, look for leftover files from failed jobs (check file timestamps against job run times), `_temporary` folders and multiple jobs writing to the same path. The long-term fix is converting the folder to Delta with `CONVERT TO DELTA`.

## Interview Questions

### Q: What problems do traditional data lakes have?
> level: Basic | type: Definition

No ACID transactions, no isolation between readers and writers, no schema enforcement, hard updates and deletes, no version history and small-file performance problems.

### Q: What is a data swamp?
> level: Intermediate | type: Definition

A data lake where data is poorly governed, undocumented and unreliable, so users stop trusting it.

### Q: Why is a GDPR delete hard in a plain data lake?
> level: Intermediate | type: Scenario-based

You must find every file containing the person's rows, rewrite those files without them, and replace them safely, with no atomic swap. Delta does this with one DELETE command and a commit.

### Q: How would you migrate an existing Parquet folder to Delta?
> level: Advanced | type: Scenario-based

Use `CONVERT TO DELTA parquet.`/path`` (with PARTITIONED BY if partitioned). It creates a `_delta_log` listing existing files without rewriting data. Stop writers first and validate counts after.

## Check Your Understanding

<details>
<summary>A Spark overwrite job on a plain Parquet folder fails halfway. What will readers see?</summary>

**Answer:** A mix: old files may already be deleted and only some new files written, so readers see partial or wrong data, and there is no version to restore.

</details>

## Practice

1. List five failures you have seen in file-based pipelines and match each to a Delta feature.
2. Explain to a manager, in simple words, why a data lake became a data swamp.
3. Write the `CONVERT TO DELTA` command for a folder partitioned by `sale_date`.

## Summary

- Plain data lakes lack transactions, isolation, schema control and history.
- This causes partial reads, silent corruption and costly deletes.
- Each Delta Lake feature exists to fix one of these problems.
