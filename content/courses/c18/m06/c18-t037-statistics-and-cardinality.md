---
id: c18-t037
title: "Statistics and cardinality"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [advanced-sql, data-engineering, statistics-and-cardinality]
objectives:
  - Explain the concept in a concise technical interview answer.
  - Trace the query and verify its output.
prerequisites: [c18-t036]
related: [c18-t038]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific SQL course draft; platform and visual review pending.
---

## Interview Question

**Statistics and cardinality**

## Short Interview Definition

Statistics summarize value distributions and cardinalities to help the optimizer estimate row counts and select access paths.

## Technical Definition

Statistics summarize value distributions and cardinalities to help the optimizer estimate row counts and select access paths.

## Detailed Explanation

Outdated statistics can cause wrong join order or scan choices.

**Worked situation:** Refresh statistics after a major shift in order volumes.

## Simple Explanation

Refresh statistics after a major shift in order volumes. The important point is to identify the input rows, which SQL rule changes or selects them, and which rows appear in the result.

## Why It Matters

Statistics summarize value distributions and cardinalities to help the optimizer estimate row counts and select access paths. This affects correctness, scalability, history preservation or data quality in a production data pipeline.

## How It Works Internally

1. **Input:** Refresh statistics after a major shift in order volumes.
2. **SQL rule:** Outdated statistics can cause wrong join order or scan choices.
3. **Result:** Compare the returned rows with the defined business key, grouping, ordering or predicate.
4. **Validation:** Check duplicates, NULL handling, tie-breakers, transaction boundaries and engine-specific behavior.

## Visual Explanation

This diagram shows how **Statistics and cardinality** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  Q["SQL text"] --> P["Parser"] --> O["Optimizer<br/>uses statistics + indexes"]
  O --> PL["Execution plan<br/>seek vs scan, join type"]
  PL --> E["Execution engine"] --> R["Rows"]
```

## Real-World Example

Refresh statistics after a major shift in order volumes.

## SQL Syntax and Worked Example

**Dialect:** Executed using SQLite on the small sample database described below.

The sample database contains three customers (Asha, Ravi and Meera), three orders (amounts 200, 300 and 150), and small additional test tables for the relevant topics. The following SQL was executed in a fresh in-memory database:

```sql
ANALYZE;EXPLAIN QUERY PLAN SELECT * FROM Orders WHERE customer_id=1;
```

## Verified Query Output

```text
2 | 0 | 0 | SCAN Orders
```

## Common Mistakes

- Assuming SQL result rows are ordered without ORDER BY.
- Ignoring NULLs, duplicate keys, ties or transaction boundaries.
- Treating a SQLite illustration as verified production SQL for every database dialect.

## Troubleshooting

Start with sample input rows and the expected result. Inspect join keys, filters, types, execution plans and row counts. Use a transaction and rollback for test modifications, and compare outputs against a known baseline.

## Interview Questions

### Q: Statistics and cardinality
> level: Basic | type: Definition

Statistics summarize value distributions and cardinalities to help the optimizer estimate row counts and select access paths.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Outdated statistics can cause wrong join order or scan choices.

### Q: What would you check in production?
> level: Advanced | type: Scenario-based

Refresh statistics after a major shift in order volumes. Verify correctness, performance and the applicable SQL dialect before release.

## Check Your Understanding

<details>
<summary>What does this concept do and what can go wrong?</summary>

**Answer:** Statistics summarize value distributions and cardinalities to help the optimizer estimate row counts and select access paths. **Caution:** Outdated statistics can cause wrong join order or scan choices.

</details>

## Practice

1. Modify the sample query to handle one extra row.
2. Predict the output before executing the query.
3. Explain one correctness or performance failure mode.

## Summary

- Statistics summarize value distributions and cardinalities to help the optimizer estimate row counts and select access paths.
- Refresh statistics after a major shift in order volumes.
