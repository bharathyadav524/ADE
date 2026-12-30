---
id: c23-t013
title: "MERGE INTO (upserts)"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, merge-into-upserts]
objectives:
  - "Answer 'MERGE INTO (upserts)' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t012]
related: [c23-t010, c23-t014, c23-t041]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**MERGE INTO (upserts)**

## Short Interview Definition

`MERGE INTO` updates, inserts or deletes target rows based on a join with a source dataset in one atomic transaction. It is the main way to apply upserts and CDC changes to Delta tables.

## Technical Definition

`MERGE INTO target USING source ON <condition>` supports `WHEN MATCHED [AND cond] THEN UPDATE | DELETE`, `WHEN NOT MATCHED [AND cond] THEN INSERT`, and `WHEN NOT MATCHED BY SOURCE [AND cond] THEN UPDATE | DELETE`. Internally Delta joins source and target to find files containing matched rows, rewrites those files (or writes deletion vectors), adds new files for inserts, and commits removes and adds in one log entry. MERGE fails if multiple source rows match the same target row.

## Detailed Explanation

Typical uses:

- **Upsert:** update existing customers, insert new ones.
- **CDC apply:** source rows carry an operation (`I`, `U`, `D`); clauses act on each type.
- **SCD Type 2:** close old rows and insert new versions (project lesson).
- **Deduplicated inserts:** insert only if the key does not exist.

Performance depends on how many target files must be read and rewritten. Add filters on partition or clustering columns to the ON condition, keep the source small and deduplicated, and keep target files well-sized.

**Practical situation:** Every 15 minutes, a CDC batch from SQL Server with inserts, updates and deletes is merged into `silver.customers` using `op` to decide the action.

## Simple Explanation

It is like updating your phone contacts from a new list: if a name already exists, update the number; if it is new, add it; if the list says 'remove', delete it. All changes are saved together.

## Why It Matters

MERGE is the most-used Delta command in production and a favorite interview topic, especially duplicate-key errors and performance tuning.

## How It Works Internally

1. Delta reads the source and the target snapshot.
2. It joins them on the ON condition to classify each source row as matched or not matched.
3. It finds target files that contain matched rows.
4. It writes new versions of those files with updates/deletes applied (or deletion vectors) and new files for inserts.
5. It commits removes for old files and adds for new files in one transaction.

## Visual Explanation

This diagram shows how **MERGE INTO (upserts)** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["updates (source)"] --> M{"MERGE ON t.id = s.id"}
  TGT[("target Delta table")] --> M
  M -->|"matched"| U["UPDATE SET *"]
  M -->|"not matched"| I["INSERT *"]
  M -->|"matched AND s.deleted"| D["DELETE"]
```

## Comparison Table

| Clause | Use |
| --- | --- |
| WHEN MATCHED THEN UPDATE | Change existing rows |
| WHEN MATCHED AND op='D' THEN DELETE | Apply source deletes |
| WHEN NOT MATCHED THEN INSERT | Add new keys |
| WHEN NOT MATCHED BY SOURCE THEN DELETE | Remove target rows missing from a full snapshot source |

## Real-World Example

A bank merges 3 million daily account changes into a 900 million row table. Adding `AND t.branch_region = s.branch_region` (the clustering key) to the ON clause cut the files scanned by over 90%.

## Python Syntax and Verified Output

```python
target = {1: {"name": "Asha", "city": "Hyderabad"}, 2: {"name": "Ravi", "city": "Chennai"}}
source = [
    {"id": 2, "op": "U", "name": "Ravi", "city": "Bengaluru"},
    {"id": 3, "op": "I", "name": "Meena", "city": "Pune"},
    {"id": 1, "op": "D"},
]
ids = [r["id"] for r in source]
assert len(ids) == len(set(ids)), "duplicate keys in source: MERGE would fail"
for r in source:                      # simulate MERGE clauses
    if r["id"] in target and r["op"] == "D":
        del target[r["id"]]
    elif r["id"] in target:
        target[r["id"]] = {"name": r["name"], "city": r["city"]}
    elif r["op"] != "D":
        target[r["id"]] = {"name": r["name"], "city": r["city"]}
for k in sorted(target):
    print(k, target[k])
```

```text
2 {'name': 'Ravi', 'city': 'Bengaluru'}
3 {'name': 'Meena', 'city': 'Pune'}
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Platform Syntax Reference

```sql
MERGE INTO main.silver.customers AS t
USING (
  SELECT * FROM (
    SELECT *, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY change_ts DESC) AS rn
    FROM main.bronze.customer_changes
    WHERE batch_id = 42
  ) WHERE rn = 1
) AS s
ON t.customer_id = s.customer_id
WHEN MATCHED AND s.op = 'D' THEN DELETE
WHEN MATCHED THEN UPDATE SET t.name = s.name, t.city = s.city, t.updated_at = s.change_ts
WHEN NOT MATCHED AND s.op <> 'D' THEN
  INSERT (customer_id, name, city, updated_at) VALUES (s.customer_id, s.name, s.city, s.change_ts);
```

**Not executed:** Requires Spark with Delta Lake (or Databricks / Unity Catalog) and real tables. Verify against your runtime version.

## Common Mistakes

- Not deduplicating the source, causing 'multiple source rows matched the same target row'.
- Using a MERGE ON condition without partition/clustering filters on huge tables.
- Applying CDC events out of order, so an older update overwrites a newer one.

## Troubleshooting

'Cannot perform Merge as multiple source rows matched and attempted to modify the same target row': deduplicate the source by key with ROW_NUMBER ordered by change timestamp. For slow MERGE: check `operationMetrics` in DESCRIBE HISTORY (numTargetFilesAdded/Removed, rows), add clustering-key predicates, run OPTIMIZE, and consider deletion vectors.

## Interview Questions

### Q: What does MERGE INTO do?
> level: Basic | type: Definition

It joins a source with a Delta target and atomically updates, deletes or inserts rows based on matched/not-matched clauses.

### Q: Why does MERGE fail with multiple source rows matching one target row?
> level: Intermediate | type: Troubleshooting

The result would be ambiguous. Deduplicate the source by key (latest record) before merging.

### Q: How does MERGE work internally?
> level: Advanced | type: Definition

It joins source and target to find matched rows and the files containing them, rewrites those files with changes (or writes deletion vectors), writes new files for inserts, and commits all removes/adds atomically.

### Q: How do you tune a slow MERGE?
> level: Advanced | type: Troubleshooting

Filter the target in the ON clause by partition/cluster keys, deduplicate and shrink the source, OPTIMIZE/cluster the target on the join key, enable deletion vectors, and check operationMetrics.

### Q: What is WHEN NOT MATCHED BY SOURCE?
> level: Intermediate | type: Definition

A clause acting on target rows that have no match in the source, used to delete or flag rows missing from a full snapshot.

## Check Your Understanding

<details>
<summary>Your CDC batch has two updates for customer 7. What must you do before MERGE?</summary>

**Answer:** Keep only the latest change for customer 7 (deduplicate by key ordered by change time).

</details>

## Practice

1. Write a MERGE that applies I/U/D operations.
2. Create a duplicate-key source and observe the error, then fix it.
3. Read operationMetrics for a MERGE in DESCRIBE HISTORY.

## Summary

- MERGE = atomic upsert/delete/insert by key.
- Deduplicate the source and order CDC events.
- Filter by partition/cluster keys for performance.
