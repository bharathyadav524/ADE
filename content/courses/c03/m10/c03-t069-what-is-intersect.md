---
id: c03-t069
title: "What is INTERSECT?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-intersect]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t068]
related: [c03-t070]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is INTERSECT?**

## Technical Definition

INTERSECT returns distinct rows present in both compatible query results; support and NULL semantics follow the DBMS implementation.

## Detailed Explanation

INTERSECT returns distinct rows present in both compatible query results; support and NULL semantics follow the DBMS implementation. For example, consider combining two monthly result sets. The set operator compares compatible result rows. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is combining two monthly result sets. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. INTERSECT returns distinct rows present in both compatible query results; support and NULL semantics follow the DBMS implementation.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to combining two monthly result sets.
2. **Apply the rule.** INTERSECT returns distinct rows present in both compatible query results; support and NULL semantics follow the DBMS implementation.
3. **Execute the operation.** The set operator compares compatible result rows.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **What is INTERSECT?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  A["Query A rows"] --> U["UNION: distinct rows from both"]
  B["Query B rows"] --> U
  A --> UA["UNION ALL: all rows, keeps duplicates (faster)"]
  B --> UA
```

## Real-World Example

A data engineer is combining two monthly result sets. INTERSECT returns distinct rows present in both compatible query results; support and NULL semantics follow the DBMS implementation. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** INTERSECT returns distinct rows present in both compatible query results; support and NULL semantics follow the DBMS implementation. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## SQL Syntax and Worked Example

**Dialect:** SQLite. The example was executed using sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables. Commands that create temporary demo tables use their own names.

```sql
SELECT customer_id FROM Customers INTERSECT SELECT customer_id FROM Orders;
```

## Verified Query Output

```text
1
2
```

**What to observe:** Compare the returned rows with the query's predicate, join, grouping or window rule. For database-specific topics, the SQLite example demonstrates a related behavior and is not a substitute for SQL Server syntax.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is INTERSECT?
> level: Basic | type: Definition | exp: Fresher

INTERSECT returns distinct rows present in both compatible query results; support and NULL semantics follow the DBMS implementation.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

The set operator compares compatible result rows. INTERSECT returns distinct rows present in both compatible query results; support and NULL semantics follow the DBMS implementation.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is intersect.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- INTERSECT returns distinct rows present in both compatible query results; support and NULL semantics follow the DBMS implementation.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
