---
id: c01-t163
title: "What is a Data Lakehouse?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [data-engineering, lakehouse, delta-lake]
objectives:
  - "Define a lakehouse."
  - "Explain table formats like Delta Lake."
  - "Use MERGE and time travel concepts."
prerequisites: [c01-t162]
related: [c01-t164]
glossary:
  - term: "Data lakehouse"
    definition: "An architecture that adds warehouse capabilities — ACID transactions, schemas, performance — on top of data lake storage."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Data Lakehouse?**

## Technical Definition

A **data lakehouse** combines the **low-cost, open, flexible storage of a data lake** with the **reliability and performance features of a data warehouse** by adding an **open table format** — **Delta Lake**, Apache Iceberg or Apache Hudi — over Parquet files. This provides **ACID transactions, schema enforcement and evolution, MERGE/upserts, time travel, and performance optimizations**, so BI, SQL analytics, data science and ML all use **one copy of data**. Platforms: Databricks, Microsoft Fabric (OneLake), Synapse.

## Simple Explanation

A lakehouse is a lake with a well-run warehouse built on top: the same water, but with gates, records and quality control.

## Why It Matters

Databricks and Microsoft Fabric are lakehouse platforms; Delta Lake is the default table format there. Interviewers ask about Delta features (transaction log, MERGE, OPTIMIZE, time travel) and the medallion architecture.

## How It Works Internally

1. Data is stored as Parquet files in object storage.
2. A **transaction log** (`_delta_log`) records every commit: files added/removed, schema, stats.
3. Readers use the latest committed snapshot (snapshot isolation).
4. Writers use optimistic concurrency; MERGE rewrites only affected files.
5. Old versions remain readable (time travel) until vacuumed.

## Visual Explanation

![Lakehouse layers](images/courses/c01/lakehouse-layers.svg "Lakehouse layers")

## Practical Implementation

Try it yourself:

```python
import json, copy

class MiniDelta:
    """Toy model of a table with a transaction log (versions)."""
    def __init__(self): self.log = [[]]
    def current(self): return copy.deepcopy(self.log[-1])
    def merge(self, updates, key="id"):
        rows = {r[key]: r for r in self.current()}
        for u in updates: rows[u[key]] = {**rows.get(u[key], {}), **u}
        self.log.append(list(rows.values()))            # atomic new version
    def version(self, v): return self.log[v]

t = MiniDelta()
t.merge([{"id": 1, "city": "Hyderabad"}, {"id": 2, "city": "Pune"}])
t.merge([{"id": 2, "city": "Chennai"}, {"id": 3, "city": "Delhi"}])
print("Current:", t.current())
print("Time travel v1:", t.version(1))
print("Versions in log:", len(t.log) - 1)
```

## Expected Output

```output
Current: [{'id': 1, 'city': 'Hyderabad'}, {'id': 2, 'city': 'Chennai'}, {'id': 3, 'city': 'Delhi'}]
Time travel v1: [{'id': 1, 'city': 'Hyderabad'}, {'id': 2, 'city': 'Pune'}]
Versions in log: 2
```

A toy model only: real Delta Lake stores Parquet files plus JSON commit files and supports `MERGE INTO`, `DESCRIBE HISTORY` and `VERSION AS OF` in SQL.

## Comparisons

| Data lake | Data warehouse | Lakehouse |
|---|---|---|
| Files, no ACID | ACID, proprietary storage | ACID on open files |
| Cheap, flexible | Fast BI, costly | Cheap + reliable + fast |
| ML / raw data | BI | BI + ML on one copy |

## Common Mistakes

- Treating Delta folders as plain Parquet (reading files directly ignores the log).
- Never running OPTIMIZE/VACUUM → small files and storage growth.
- Vacuuming too aggressively and losing time travel needed for recovery.

## Interview Questions

### Q: What is a data lakehouse?
> level: Basic | type: Definition | exp: Fresher

An architecture that adds data warehouse features — ACID transactions, schema enforcement, performance — to data lake storage using open table formats like Delta Lake, serving BI and ML from one copy of data.

### Q: What does the Delta Lake transaction log do?
> level: Intermediate | type: Internal working | exp: 1–2 years

The `_delta_log` stores ordered JSON commits (with periodic Parquet checkpoints) describing files added/removed, schema and statistics. It provides atomic commits, snapshot isolation, time travel and concurrency control.

### Q: How do you perform an upsert in a lakehouse?
> level: Intermediate | type: Coding | exp: 1–2 years

Use `MERGE INTO target USING updates ON target.id = updates.id WHEN MATCHED THEN UPDATE SET * WHEN NOT MATCHED THEN INSERT *` in Delta Lake (or the DeltaTable merge API in PySpark).

## Practice

1. Add a delete operation to the toy table.
2. Read about `OPTIMIZE` and `ZORDER` in Delta Lake docs.

## Summary

- Lakehouse = **lake storage + warehouse reliability**.
- Delta/Iceberg: ACID, MERGE, time travel.
- One copy for BI and ML.
