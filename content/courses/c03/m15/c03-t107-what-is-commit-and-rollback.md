---
id: c03-t107
title: "What is COMMIT and ROLLBACK?"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-commit-and-rollback]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t106]
related: [c03-t108]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is COMMIT and ROLLBACK?**

## Technical Definition

COMMIT makes a transaction's changes durable according to the DBMS; ROLLBACK discards uncommitted changes and restores transactional state.

## Detailed Explanation

COMMIT makes a transaction's changes durable according to the DBMS; ROLLBACK discards uncommitted changes and restores transactional state. For example, consider transferring money between accounts. Transaction isolation and durability protect concurrent changes. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is transferring money between accounts. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. COMMIT makes a transaction's changes durable according to the DBMS; ROLLBACK discards uncommitted changes and restores transactional state.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to transferring money between accounts.
2. **Apply the rule.** COMMIT makes a transaction's changes durable according to the DBMS; ROLLBACK discards uncommitted changes and restores transactional state.
3. **Execute the operation.** Transaction isolation and durability protect concurrent changes.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

Concept map for **What is COMMIT and ROLLBACK?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["SQL & Database Fundamentals<br/>module: Transactions & Concurrency"] --> T(["What is COMMIT and ROLLBACK?"])
  T --> D["What it is<br/>COMMIT makes a transaction's<br/>changes durable according to the<br/>DBMS, ROLLBACK discards<br/>uncommitted changes and restores<br/>..."]
  T --> W["Why it matters<br/>Understanding this concept helps<br/>avoid incorrect results, integrity<br/>problems and inefficient SQL."]
  D --> E["Real example<br/>A data engineer is transferring<br/>money between accounts."]
  D --> M["Watch out<br/>Assuming SQL result rows are<br/>ordered without ORDER BY."]
```

## Real-World Example

A data engineer is transferring money between accounts. COMMIT makes a transaction's changes durable according to the DBMS; ROLLBACK discards uncommitted changes and restores transactional state. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** COMMIT makes a transaction's changes durable according to the DBMS; ROLLBACK discards uncommitted changes and restores transactional state. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## SQL Syntax and Worked Example

**Dialect:** SQLite. The example was executed using sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables. Commands that create temporary demo tables use their own names.

```sql
BEGIN;
UPDATE Orders SET amount=999 WHERE order_id=101;
ROLLBACK;
SELECT amount FROM Orders WHERE order_id=101;
```

## Verified Query Output

```text
200
```

**What to observe:** Compare the returned rows with the query's predicate, join, grouping or window rule. For database-specific topics, the SQLite example demonstrates a related behavior and is not a substitute for SQL Server syntax.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is COMMIT and ROLLBACK?
> level: Basic | type: Definition | exp: Fresher

COMMIT makes a transaction's changes durable according to the DBMS; ROLLBACK discards uncommitted changes and restores transactional state.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

Transaction isolation and durability protect concurrent changes. COMMIT makes a transaction's changes durable according to the DBMS; ROLLBACK discards uncommitted changes and restores transactional state.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is commit and rollback.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- COMMIT makes a transaction's changes durable according to the DBMS; ROLLBACK discards uncommitted changes and restores transactional state.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
