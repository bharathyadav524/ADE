---
id: c23-t014
title: "UPDATE and DELETE"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, update-and-delete]
objectives:
  - "Answer 'UPDATE and DELETE' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t013]
related: [c23-t013, c23-t027, c23-t021]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**UPDATE and DELETE**

## Short Interview Definition

Delta supports SQL `UPDATE` and `DELETE` on lake tables. Delta finds files with matching rows, writes new files without the changed rows (or records deletion vectors), and commits the swap atomically.

## Technical Definition

`UPDATE t SET col = expr WHERE cond` and `DELETE FROM t WHERE cond` use data skipping to find candidate files, scan them, and either rewrite them (copy-on-write) or, with deletion vectors enabled, mark affected rows in a deletion vector file and write only updated rows (merge-on-read). The commit records `remove` and `add` actions. Deleted data remains in old files until VACUUM, which matters for GDPR.

## Detailed Explanation

Two important facts:

1. **Cost is per file, not per row.** Updating one row in a 1 GB file can rewrite that whole file (without deletion vectors). Good data layout keeps matching rows together so fewer files are touched.
2. **DELETE is not physical erasure immediately.** Old files containing the deleted rows remain for time travel. For legal erasure, run `VACUUM` after the retention period (and `REORG TABLE ... APPLY (PURGE)` when deletion vectors are used).

**Practical situation:** A GDPR request: `DELETE FROM silver.customers WHERE customer_id = 98123`, then the same in all dependent tables, then VACUUM after the retention window so old files are physically removed.

## Simple Explanation

Deleting a line from a printed register means writing a fresh page without that line and marking the old page 'cancelled'. The cancelled page stays in the cupboard until the cleaning day (VACUUM).

## Why It Matters

Row-level changes are the reason many teams move to Delta. Knowing the file-level cost and the GDPR implication is key.

## How It Works Internally

1. Use the WHERE condition and file statistics to find candidate files.
2. Scan candidates to find exact matching rows.
3. Copy-on-write: write new files with rows updated/removed. Deletion vectors: write a small bitmap marking deleted rows.
4. Commit remove (old files) and add (new files) in one transaction.
5. Old files stay until VACUUM.

## Visual Explanation

```mermaid
flowchart LR
  Q["DELETE WHERE customer_id = 98123"] --> SK["Data skipping<br/>pick candidate files"]
  SK --> SC["Scan files<br/>find matching rows"]
  SC --> CW{"Deletion vectors?"}
  CW -->|"No"| RW["Rewrite whole file<br/>without the row"]
  CW -->|"Yes"| DV["Write small DV bitmap"]
  RW --> C["Commit remove + add"]
  DV --> C
  C --> V["Old file kept until VACUUM"]
```

## Comparison Table

|  | UPDATE | DELETE |
| --- | --- | --- |
| SQL | UPDATE t SET ... WHERE ... | DELETE FROM t WHERE ... |
| Log actions | remove old files, add new files | remove old files, add new files (or DV) |
| Old data | Kept for time travel | Kept until VACUUM |

## Real-World Example

A telecom company deletes 40,000 closed accounts monthly. With deletion vectors enabled, the DELETE wrote small bitmaps instead of rewriting 600 GB of files, finishing in minutes.

## Python Syntax and Verified Output

```python
files = {"f1": [1, 2, 3], "f2": [4, 5], "f3": [6]}
def delete(table, key):
    new_files, removed, added = {}, [], []
    for name, rows in table.items():
        if key in rows:                       # copy-on-write: rewrite file
            removed.append(name)
            new_name = name + "_v2"
            new_files[new_name] = [r for r in rows if r != key]
            added.append(new_name)
        else:
            new_files[name] = rows
    return new_files, removed, added
table, removed, added = delete(files, 5)
print("removed:", removed, "added:", added)
print("table now:", table)
```

```text
removed: ['f2'] added: ['f2_v2']
table now: {'f1': [1, 2, 3], 'f2_v2': [4], 'f3': [6]}
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Platform Syntax Reference

```sql
UPDATE main.silver.orders SET status = 'CANCELLED' WHERE order_id = 501;
DELETE FROM main.silver.customers WHERE customer_id = 98123;
-- Check what the commit did
DESCRIBE HISTORY main.silver.customers LIMIT 1;
```

**Not executed:** Requires Spark with Delta Lake (or Databricks / Unity Catalog) and real tables. Verify against your runtime version.

## Common Mistakes

- Believing DELETE immediately erases data for compliance.
- Running row-by-row UPDATE statements in a loop instead of one set-based statement or MERGE.
- Updating with filters on columns that have no data layout, causing full-table rewrites.

## Troubleshooting

If UPDATE/DELETE is slow, check `numRemovedFiles` and `numAddedFiles` in DESCRIBE HISTORY metrics. Many rewritten files means the filter does not align with the data layout: cluster/Z-order on the filter column or enable deletion vectors.

## Interview Questions

### Q: Can you run UPDATE and DELETE on Delta tables?
> level: Basic | type: Definition

Yes, with standard SQL. Delta rewrites affected files or uses deletion vectors, committed atomically.

### Q: Why can updating one row be expensive?
> level: Intermediate | type: Definition

Without deletion vectors, Delta rewrites the whole Parquet file that contains the row.

### Q: Is data physically gone after DELETE?
> level: Intermediate | type: Definition

No. Old files remain for time travel until VACUUM removes them after the retention period.

### Q: How do you handle a GDPR erasure request in a lakehouse?
> level: Advanced | type: Scenario-based

DELETE the person from all tables (Bronze to Gold), purge deletion vectors if used (REORG ... APPLY (PURGE)), then VACUUM after retention so old files are physically deleted; document the process.

## Check Your Understanding

<details>
<summary>After DELETE, a time travel query to the previous version returns the deleted rows. Why?</summary>

**Answer:** The old files are only logically removed and still exist until VACUUM.

</details>

## Practice

1. Delete one row and inspect the add/remove actions.
2. Compare numRemovedFiles for a filter on a clustered vs non-clustered column.
3. Write a GDPR erasure checklist for your lakehouse.

## Summary

- UPDATE/DELETE work at file level with atomic commits.
- Deletion vectors avoid full file rewrites.
- Physical removal happens only with VACUUM.
