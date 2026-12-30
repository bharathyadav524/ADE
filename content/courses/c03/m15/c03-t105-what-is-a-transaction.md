---
id: c03-t105
title: "What is a transaction?"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-a-transaction]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t104]
related: [c03-t106]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is a transaction?**

## Technical Definition

A database transaction is a logical unit of work whose changes are committed together or rolled back, with isolation and durability guarantees provided by the DBMS.

## Detailed Explanation

A database transaction is a logical unit of work whose changes are committed together or rolled back, with isolation and durability guarantees provided by the DBMS. For example, consider transferring money between accounts. Transaction isolation and durability protect concurrent changes. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is transferring money between accounts. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. A database transaction is a logical unit of work whose changes are committed together or rolled back, with isolation and durability guarantees provided by the DBMS.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to transferring money between accounts.
2. **Apply the rule.** A database transaction is a logical unit of work whose changes are committed together or rolled back, with isolation and durability guarantees provided by the DBMS.
3. **Execute the operation.** Transaction isolation and durability protect concurrent changes.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **What is a transaction?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
sequenceDiagram
  participant T1 as Transaction 1
  participant DB as Database
  participant T2 as Transaction 2
  T1->>DB: BEGIN, UPDATE balance = 50 - not committed
  T2->>DB: SELECT balance
  DB-->>T2: READ UNCOMMITTED -> 50 (dirty read)<br/>READ COMMITTED -> old value 100
  T1->>DB: ROLLBACK
  Note over T1,T2: Higher isolation prevents anomalies but adds locking
```

## Real-World Example

A data engineer is transferring money between accounts. A database transaction is a logical unit of work whose changes are committed together or rolled back, with isolation and durability guarantees provided by the DBMS. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** A database transaction is a logical unit of work whose changes are committed together or rolled back, with isolation and durability guarantees provided by the DBMS. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## SQL Syntax and Worked Example

**Dialect:** SQLite. The example was executed using sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables. Commands that create temporary demo tables use their own names.

```sql
BEGIN;
UPDATE Orders SET amount=210 WHERE order_id=101;
COMMIT;
SELECT amount FROM Orders WHERE order_id=101;
```

## Verified Query Output

```text
210
```

**What to observe:** Compare the returned rows with the query's predicate, join, grouping or window rule. For database-specific topics, the SQLite example demonstrates a related behavior and is not a substitute for SQL Server syntax.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is a transaction?
> level: Basic | type: Definition | exp: Fresher

A database transaction is a logical unit of work whose changes are committed together or rolled back, with isolation and durability guarantees provided by the DBMS.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

Transaction isolation and durability protect concurrent changes. A database transaction is a logical unit of work whose changes are committed together or rolled back, with isolation and durability guarantees provided by the DBMS.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is a transaction.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- A database transaction is a logical unit of work whose changes are committed together or rolled back, with isolation and durability guarantees provided by the DBMS.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
