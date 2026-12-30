---
id: c18-t003
title: "Recursive queries for hierarchies"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [advanced-sql, data-engineering, recursive-queries-for-hierarchies]
objectives:
  - Explain the concept in a concise technical interview answer.
  - Trace the query and verify its output.
prerequisites: [c18-t002]
related: [c18-t004]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific SQL course draft; platform and visual review pending.
---

## Interview Question

**Recursive queries for hierarchies**

## Short Interview Definition

Recursive SQL queries repeatedly apply a recursive member to rows produced by an anchor member until no new rows remain.

## Technical Definition

Recursive SQL queries repeatedly apply a recursive member to rows produced by an anchor member until no new rows remain.

## Detailed Explanation

WITH RECURSIVE or a DBMS-specific recursive CTE traverses parent-child relationships and must guard against cycles.

**Worked situation:** Generate integers 1 through 5 or traverse an employee reporting hierarchy.

## Simple Explanation

Generate integers 1 through 5 or traverse an employee reporting hierarchy. The important point is to identify the input rows, which SQL rule changes or selects them, and which rows appear in the result.

## Why It Matters

Recursive SQL queries repeatedly apply a recursive member to rows produced by an anchor member until no new rows remain. This affects correctness, scalability, history preservation or data quality in a production data pipeline.

## How It Works Internally

1. **Input:** Generate integers 1 through 5 or traverse an employee reporting hierarchy.
2. **SQL rule:** WITH RECURSIVE or a DBMS-specific recursive CTE traverses parent-child relationships and must guard against cycles.
3. **Result:** Compare the returned rows with the defined business key, grouping, ordering or predicate.
4. **Validation:** Check duplicates, NULL handling, tie-breakers, transaction boundaries and engine-specific behavior.

## Visual Explanation

This diagram shows how **Recursive queries for hierarchies** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  CTE["WITH recent AS (<br/>SELECT * FROM orders<br/>WHERE date >= '2026-01-01')"] --> MAIN["SELECT customer, SUM(amount)<br/>FROM recent GROUP BY customer"]
  MAIN --> R["result"]
```

## Real-World Example

Generate integers 1 through 5 or traverse an employee reporting hierarchy.

## SQL Syntax and Worked Example

**Dialect:** Executed using SQLite on the small sample database described below.

The sample database contains three customers (Asha, Ravi and Meera), three orders (amounts 200, 300 and 150), and small additional test tables for the relevant topics. The following SQL was executed in a fresh in-memory database:

```sql
WITH RECURSIVE nums(n) AS (SELECT 1 UNION ALL SELECT n+1 FROM nums WHERE n<5) SELECT n FROM nums;
```

## Verified Query Output

```text
1
2
3
4
5
```

## Common Mistakes

- Assuming SQL result rows are ordered without ORDER BY.
- Ignoring NULLs, duplicate keys, ties or transaction boundaries.
- Treating a SQLite illustration as verified production SQL for every database dialect.

## Troubleshooting

Start with sample input rows and the expected result. Inspect join keys, filters, types, execution plans and row counts. Use a transaction and rollback for test modifications, and compare outputs against a known baseline.

## Interview Questions

### Q: Recursive queries for hierarchies
> level: Basic | type: Definition

Recursive SQL queries repeatedly apply a recursive member to rows produced by an anchor member until no new rows remain.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

WITH RECURSIVE or a DBMS-specific recursive CTE traverses parent-child relationships and must guard against cycles.

### Q: What would you check in production?
> level: Advanced | type: Scenario-based

Generate integers 1 through 5 or traverse an employee reporting hierarchy. Verify correctness, performance and the applicable SQL dialect before release.

## Check Your Understanding

<details>
<summary>What does this concept do and what can go wrong?</summary>

**Answer:** Recursive SQL queries repeatedly apply a recursive member to rows produced by an anchor member until no new rows remain. **Caution:** WITH RECURSIVE or a DBMS-specific recursive CTE traverses parent-child relationships and must guard against cycles.

</details>

## Practice

1. Modify the sample query to handle one extra row.
2. Predict the output before executing the query.
3. Explain one correctness or performance failure mode.

## Summary

- Recursive SQL queries repeatedly apply a recursive member to rows produced by an anchor member until no new rows remain.
- Generate integers 1 through 5 or traverse an employee reporting hierarchy.
