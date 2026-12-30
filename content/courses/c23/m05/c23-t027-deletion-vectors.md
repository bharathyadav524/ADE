---
id: c23-t027
title: "Deletion vectors"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, deletion-vectors]
objectives:
  - "Answer 'Deletion vectors' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t026]
related: [c23-t014, c23-t013, c23-t021]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**Deletion vectors**

## Short Interview Definition

Deletion vectors let Delta mark rows as deleted or updated in a small side file instead of rewriting the whole Parquet file. Readers skip marked rows, which makes DELETE, UPDATE and MERGE much faster.

## Technical Definition

Enabled with `delta.enableDeletionVectors = true` (requires reader version 3 / writer version 7 table features). A deletion vector is a compressed RoaringBitmap of row positions stored in a separate file (or inline in the log for small vectors) and referenced from the file's `add` action. DELETE writes a deletion vector; UPDATE and MERGE write a deletion vector for old rows plus new files for updated rows (merge-on-read). Readers apply the vector when scanning. `OPTIMIZE` and `REORG TABLE ... APPLY (PURGE)` rewrite files to physically remove soft-deleted rows.

## Detailed Explanation

Without deletion vectors (copy-on-write), deleting 1 row in a 1 GB file rewrites the whole 1 GB file. With deletion vectors (merge-on-read):

- Write: tiny bitmap marking row 37 as deleted. Very fast.
- Read: reader loads the bitmap and skips row 37. Slight read overhead.
- Later: OPTIMIZE or REORG PURGE rewrites the file cleanly.

Trade-off: faster writes, slightly slower reads until compaction. They also enable row-level concurrency on Databricks, which reduces write conflicts.

**GDPR note:** rows marked by deletion vectors still exist in the Parquet file. Run `REORG TABLE ... APPLY (PURGE)` and then VACUUM for physical erasure.

**Practical situation:** A customer table receives 50,000 small updates per hour via MERGE. After enabling deletion vectors, MERGE time dropped sharply because files were no longer fully rewritten.

## Simple Explanation

Instead of reprinting a whole page to remove one wrong line, you stick a small 'cancelled' sticker on that line. Readers ignore lines with stickers. Later, during cleaning, the page is reprinted without those lines.

## Why It Matters

Deletion vectors are now enabled by default in many Databricks setups. Interviewers ask about copy-on-write vs merge-on-read and their GDPR impact.

## How It Works Internally

1. DELETE finds files with matching rows.
2. Instead of rewriting, Delta writes a bitmap of deleted row positions.
3. The commit references the vector in the file's add action.
4. Readers skip rows marked in the bitmap.
5. OPTIMIZE or REORG PURGE later rewrites files and drops marked rows; VACUUM removes old files.

## Visual Explanation

```mermaid
flowchart TB
  D["DELETE WHERE id = 37"] --> M{"Deletion vectors enabled?"}
  M -->|"No: copy-on-write"| R["Rewrite 1 GB file<br/>slow write"]
  M -->|"Yes: merge-on-read"| V["Write small DV bitmap<br/>fast write"]
  V --> Rd["Readers skip marked rows"]
  Rd --> P["REORG ... APPLY PURGE / OPTIMIZE<br/>rewrite later"]
  P --> Vac["VACUUM removes old files"]
```

## Comparison Table

|  | Copy-on-write | Deletion vectors (merge-on-read) |
| --- | --- | --- |
| DELETE/UPDATE cost | Rewrite whole files | Write small bitmap (+ new rows) |
| Read cost | None extra | Apply bitmap while reading |
| Physical removal | At write time (old file until VACUUM) | After PURGE/OPTIMIZE + VACUUM |
| Best for | Rare changes, read-heavy | Frequent small changes |

## Real-World Example

A bank enabled deletion vectors on account tables with frequent corrections, and scheduled a weekly `REORG TABLE ... APPLY (PURGE)` and VACUUM to keep reads fast and meet data-erasure policy.

## Python Syntax and Verified Output

```python
file_rows = list(range(1, 11))            # rows in one Parquet file
deletion_vector = set()
def delete(row_id):
    deletion_vector.add(row_id)            # mark only, no rewrite
def read():
    return [r for r in file_rows if r not in deletion_vector]
delete(3); delete(7)
print("physical rows in file:", len(file_rows))
print("rows visible to readers:", read())
def purge():
    global file_rows
    file_rows = read(); deletion_vector.clear()
purge()
print("after PURGE physical rows:", len(file_rows))
```

```text
physical rows in file: 10
rows visible to readers: [1, 2, 4, 5, 6, 8, 9, 10]
after PURGE physical rows: 8
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Platform Syntax Reference

```sql
ALTER TABLE main.silver.customers SET TBLPROPERTIES ('delta.enableDeletionVectors' = 'true');
DELETE FROM main.silver.customers WHERE customer_id = 98123;
REORG TABLE main.silver.customers APPLY (PURGE);   -- physically remove soft-deleted rows
VACUUM main.silver.customers;
```

**Not executed:** Requires Spark with Delta Lake (or Databricks / Unity Catalog) and real tables. Verify against your runtime version.

## Common Mistakes

- Assuming deleted rows are physically gone after DELETE with deletion vectors.
- Enabling deletion vectors when external readers use old Delta clients that do not support them.
- Never compacting, so many vectors slow down reads.

## Troubleshooting

If an external engine fails with 'unsupported table feature: deletionVectors', upgrade the client or disable the feature (and purge existing vectors). If reads slow down after many updates, run OPTIMIZE or REORG PURGE to rewrite files with many deletion vectors.

## Interview Questions

### Q: What are deletion vectors?
> level: Basic | type: Definition

Bitmaps that mark deleted/updated row positions in a file so Delta avoids rewriting the whole file.

### Q: Copy-on-write vs merge-on-read?
> level: Intermediate | type: Comparison

Copy-on-write rewrites files at write time (slow writes, fast reads). Merge-on-read records changes separately and applies them at read time (fast writes, small read overhead).

### Q: Are rows physically removed with deletion vectors?
> level: Advanced | type: Definition

No. They stay in the Parquet file until REORG PURGE/OPTIMIZE rewrites it and VACUUM deletes the old file.

### Q: What compatibility issue do deletion vectors cause?
> level: Advanced | type: Troubleshooting

They raise table protocol requirements; older readers that do not support the feature cannot read the table.

## Check Your Understanding

<details>
<summary>You deleted a customer with deletion vectors enabled. What two steps complete physical erasure?</summary>

**Answer:** REORG TABLE ... APPLY (PURGE), then VACUUM after retention.

</details>

## Practice

1. Enable deletion vectors and compare DELETE time on a large test file.
2. Run REORG PURGE and inspect history metrics.
3. Update your GDPR runbook for deletion vectors.

## Summary

- Deletion vectors mark rows instead of rewriting files.
- Faster writes; slight read overhead until compaction.
- PURGE + VACUUM are needed for physical removal.
