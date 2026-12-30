---
id: c18-t033
title: "Reading execution plans"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [advanced-sql, data-engineering, reading-execution-plans]
objectives:
  - Explain the concept in a concise technical interview answer.
  - Trace the query and verify its output.
prerequisites: [c18-t032]
related: [c18-t034]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific SQL course draft; platform and visual review pending.
---

## Interview Question

**Reading execution plans**

## Short Interview Definition

An execution plan describes the physical operators chosen to execute a SQL statement, including scans, joins, sorts, filters and estimated or actual row counts.

## Technical Definition

An execution plan describes the physical operators chosen to execute a SQL statement, including scans, joins, sorts, filters and estimated or actual row counts.

## Detailed Explanation

Compare estimated with actual rows to find poor cardinality estimates or expensive operators.

**Worked situation:** Inspect EXPLAIN QUERY PLAN for a filtered orders query.

## Simple Explanation

Inspect EXPLAIN QUERY PLAN for a filtered orders query. The important point is to identify the input rows, which SQL rule changes or selects them, and which rows appear in the result.

## Why It Matters

An execution plan describes the physical operators chosen to execute a SQL statement, including scans, joins, sorts, filters and estimated or actual row counts. This affects correctness, scalability, history preservation or data quality in a production data pipeline.

## How It Works Internally

1. **Input:** Inspect EXPLAIN QUERY PLAN for a filtered orders query.
2. **SQL rule:** Compare estimated with actual rows to find poor cardinality estimates or expensive operators.
3. **Result:** Compare the returned rows with the defined business key, grouping, ordering or predicate.
4. **Validation:** Check duplicates, NULL handling, tie-breakers, transaction boundaries and engine-specific behavior.

## Visual Explanation

This diagram shows how **Reading execution plans** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  Q["SQL text"] --> P["Parser"] --> O["Optimizer<br/>uses statistics + indexes"]
  O --> PL["Execution plan<br/>seek vs scan, join type"]
  PL --> E["Execution engine"] --> R["Rows"]
```

## Real-World Example

Inspect EXPLAIN QUERY PLAN for a filtered orders query.

## SQL Syntax and Worked Example

**Dialect:** Executed using SQLite on the small sample database described below.

The sample database contains three customers (Asha, Ravi and Meera), three orders (amounts 200, 300 and 150), and small additional test tables for the relevant topics. The following SQL was executed in a fresh in-memory database:

```sql
EXPLAIN QUERY PLAN SELECT * FROM Orders WHERE customer_id=1;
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

### Q: Reading execution plans
> level: Basic | type: Definition

An execution plan describes the physical operators chosen to execute a SQL statement, including scans, joins, sorts, filters and estimated or actual row counts.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Compare estimated with actual rows to find poor cardinality estimates or expensive operators.

### Q: What would you check in production?
> level: Advanced | type: Scenario-based

Inspect EXPLAIN QUERY PLAN for a filtered orders query. Verify correctness, performance and the applicable SQL dialect before release.

## Check Your Understanding

<details>
<summary>What does this concept do and what can go wrong?</summary>

**Answer:** An execution plan describes the physical operators chosen to execute a SQL statement, including scans, joins, sorts, filters and estimated or actual row counts. **Caution:** Compare estimated with actual rows to find poor cardinality estimates or expensive operators.

</details>

## Practice

1. Modify the sample query to handle one extra row.
2. Predict the output before executing the query.
3. Explain one correctness or performance failure mode.

## Summary

- An execution plan describes the physical operators chosen to execute a SQL statement, including scans, joins, sorts, filters and estimated or actual row counts.
- Inspect EXPLAIN QUERY PLAN for a filtered orders query.
