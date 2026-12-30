---
id: c03-t036
title: "What is MERGE / UPSERT?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-merge-upsert]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t035]
related: [c03-t037]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is MERGE / UPSERT?**

## Technical Definition

MERGE or UPSERT implements conditional insert/update logic based on matching keys. Syntax and concurrency guarantees vary by database; use a unique constraint to prevent duplicates.

## Detailed Explanation

MERGE or UPSERT implements conditional insert/update logic based on matching keys. Syntax and concurrency guarantees vary by database; use a unique constraint to prevent duplicates. For example, consider changing an order record. The DBMS checks constraints and applies transactional changes. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is changing an order record. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. MERGE or UPSERT implements conditional insert/update logic based on matching keys. Syntax and concurrency guarantees vary by database; use a unique constraint to prevent duplicates.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to changing an order record.
2. **Apply the rule.** MERGE or UPSERT implements conditional insert/update logic based on matching keys. Syntax and concurrency guarantees vary by database; use a unique constraint to prevent duplicates.
3. **Execute the operation.** The DBMS checks constraints and applies transactional changes.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **What is MERGE / UPSERT?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["updates (source)"] --> M{"MERGE ON t.id = s.id"}
  TGT[("target Delta table")] --> M
  M -->|"matched"| U["UPDATE SET *"]
  M -->|"not matched"| I["INSERT *"]
  M -->|"matched AND s.deleted"| D["DELETE"]
```

## Real-World Example

A data engineer is changing an order record. MERGE or UPSERT implements conditional insert/update logic based on matching keys. Syntax and concurrency guarantees vary by database; use a unique constraint to prevent duplicates. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** MERGE or UPSERT implements conditional insert/update logic based on matching keys. Syntax and concurrency guarantees vary by database; use a unique constraint to prevent duplicates. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## SQL Syntax and Worked Example

**Dialect:** SQLite. The example was executed using sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables. Commands that create temporary demo tables use their own names.

```sql
CREATE TABLE Stock(id INTEGER PRIMARY KEY,qty INTEGER);
INSERT INTO Stock VALUES(1,5);
INSERT INTO Stock VALUES(1,7) ON CONFLICT(id) DO UPDATE SET qty=excluded.qty;
SELECT * FROM Stock;
```

## Verified Query Output

```text
1 | 7
```

**What to observe:** Compare the returned rows with the query's predicate, join, grouping or window rule. For database-specific topics, the SQLite example demonstrates a related behavior and is not a substitute for SQL Server syntax.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is MERGE / UPSERT?
> level: Basic | type: Definition | exp: Fresher

MERGE or UPSERT implements conditional insert/update logic based on matching keys. Syntax and concurrency guarantees vary by database; use a unique constraint to prevent duplicates.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

The DBMS checks constraints and applies transactional changes. MERGE or UPSERT implements conditional insert/update logic based on matching keys. Syntax and concurrency guarantees vary by database; use a unique constraint to prevent duplicates.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is merge / upsert.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- MERGE or UPSERT implements conditional insert/update logic based on matching keys. Syntax and concurrency guarantees vary by database; use a unique constraint to prevent duplicates.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
