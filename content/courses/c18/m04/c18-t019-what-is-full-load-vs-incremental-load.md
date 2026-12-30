---
id: c18-t019
title: "What is full load vs incremental load?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [advanced-sql, data-engineering, what-is-full-load-vs-incremental-load]
objectives:
  - Explain the concept in a concise technical interview answer.
  - Trace the query and verify its output.
prerequisites: [c18-t018]
related: [c18-t020]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific SQL course draft; platform and visual review pending.
---

## Interview Question

**What is full load vs incremental load?**

## Short Interview Definition

A full load replaces or rebuilds the target from the entire source; an incremental load processes only new or changed records.

## Technical Definition

A full load replaces or rebuilds the target from the entire source; an incremental load processes only new or changed records.

## Detailed Explanation

Full loads are simpler but expensive; incremental loads need reliable change detection and delete handling.

**Worked situation:** Load all orders once, then only records modified since the last successful run.

## Simple Explanation

Load all orders once, then only records modified since the last successful run. The important point is to identify the input rows, which SQL rule changes or selects them, and which rows appear in the result.

## Why It Matters

A full load replaces or rebuilds the target from the entire source; an incremental load processes only new or changed records. This affects correctness, scalability, history preservation or data quality in a production data pipeline.

## How It Works Internally

1. **Input:** Load all orders once, then only records modified since the last successful run.
2. **SQL rule:** Full loads are simpler but expensive; incremental loads need reliable change detection and delete handling.
3. **Result:** Compare the returned rows with the defined business key, grouping, ordering or predicate.
4. **Validation:** Check duplicates, NULL handling, tie-breakers, transaction boundaries and engine-specific behavior.

## Visual Explanation

This diagram shows how **What is full load vs incremental load?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  WM[("control table<br/>last_watermark = 2026-12-01")] --> Q["SELECT * FROM src<br/>WHERE modified > last_watermark"]
  Q --> LOAD["load changed rows<br/>(MERGE / upsert)"]
  LOAD --> UPD["update watermark = MAX(modified)<br/>only after success"]
  UPD --> WM
```

## Comparison Table

| Load | Rows read | Operational concern |
| --- | --- | --- |
| Full | All rows | Cost and downtime |
| Incremental | Changed rows | Watermark and deletes |

## Real-World Example

Load all orders once, then only records modified since the last successful run.

## SQL Syntax and Worked Example

**Dialect:** Executed using SQLite on the small sample database described below.

The sample database contains three customers (Asha, Ravi and Meera), three orders (amounts 200, 300 and 150), and small additional test tables for the relevant topics. The following SQL was executed in a fresh in-memory database:

```sql
SELECT * FROM Orders ORDER BY id;
```

## Verified Query Output

```text
101 | 1 | 200 | 2026-12-09 | 1
102 | 1 | 300 | 2026-12-09 | 2
103 | 2 | 150 | 2026-12-07 | 1
```

## Common Mistakes

- Assuming SQL result rows are ordered without ORDER BY.
- Ignoring NULLs, duplicate keys, ties or transaction boundaries.
- Treating a SQLite illustration as verified production SQL for every database dialect.

## Troubleshooting

Start with sample input rows and the expected result. Inspect join keys, filters, types, execution plans and row counts. Use a transaction and rollback for test modifications, and compare outputs against a known baseline.

## Interview Questions

### Q: What is full load vs incremental load?
> level: Basic | type: Definition

A full load replaces or rebuilds the target from the entire source; an incremental load processes only new or changed records.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Full loads are simpler but expensive; incremental loads need reliable change detection and delete handling.

### Q: What would you check in production?
> level: Advanced | type: Scenario-based

Load all orders once, then only records modified since the last successful run. Verify correctness, performance and the applicable SQL dialect before release.

## Check Your Understanding

<details>
<summary>What does this concept do and what can go wrong?</summary>

**Answer:** A full load replaces or rebuilds the target from the entire source; an incremental load processes only new or changed records. **Caution:** Full loads are simpler but expensive; incremental loads need reliable change detection and delete handling.

</details>

## Practice

1. Modify the sample query to handle one extra row.
2. Predict the output before executing the query.
3. Explain one correctness or performance failure mode.

## Summary

- A full load replaces or rebuilds the target from the entire source; an incremental load processes only new or changed records.
- Load all orders once, then only records modified since the last successful run.
