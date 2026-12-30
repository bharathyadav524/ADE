---
id: c03-t095
title: "What is an index?"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-an-index]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t094]
related: [c03-t096]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is an index?**

## Technical Definition

A database index is an auxiliary data structure that accelerates selected queries by organizing key values and references to rows, at the cost of storage and write maintenance.

## Detailed Explanation

A database index is an auxiliary data structure that accelerates selected queries by organizing key values and references to rows, at the cost of storage and write maintenance. For example, consider speeding up ticket lookups. The optimizer considers access paths, indexes and row estimates. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is speeding up ticket lookups. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. A database index is an auxiliary data structure that accelerates selected queries by organizing key values and references to rows, at the cost of storage and write maintenance.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to speeding up ticket lookups.
2. **Apply the rule.** A database index is an auxiliary data structure that accelerates selected queries by organizing key values and references to rows, at the cost of storage and write maintenance.
3. **Execute the operation.** The optimizer considers access paths, indexes and row estimates.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **What is an index?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  ROOT["Root page<br/>1 - 500 | 501 - 1000"] --> L1["Intermediate 1 - 250 | 251 - 500"]
  ROOT --> L2["Intermediate 501 - 1000"]
  L1 --> LEAF1["Leaf pages<br/>key -> row (clustered)<br/>key -> row locator (non-clustered)"]
  Q["WHERE id = 342<br/>seek: ~3 page reads"] -.-> ROOT
```

## Real-World Example

A data engineer is speeding up ticket lookups. A database index is an auxiliary data structure that accelerates selected queries by organizing key values and references to rows, at the cost of storage and write maintenance. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** A database index is an auxiliary data structure that accelerates selected queries by organizing key values and references to rows, at the cost of storage and write maintenance. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## SQL Syntax and Worked Example

**Dialect:** SQLite. The example was executed using sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables. Commands that create temporary demo tables use their own names.

```sql
CREATE INDEX idx_orders_customer ON Orders(customer_id);
SELECT order_id FROM Orders WHERE customer_id=1 ORDER BY order_id;
```

## Verified Query Output

```text
101
102
```

**What to observe:** Compare the returned rows with the query's predicate, join, grouping or window rule. For database-specific topics, the SQLite example demonstrates a related behavior and is not a substitute for SQL Server syntax.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is an index?
> level: Basic | type: Definition | exp: Fresher

A database index is an auxiliary data structure that accelerates selected queries by organizing key values and references to rows, at the cost of storage and write maintenance.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

The optimizer considers access paths, indexes and row estimates. A database index is an auxiliary data structure that accelerates selected queries by organizing key values and references to rows, at the cost of storage and write maintenance.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is an index.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- A database index is an auxiliary data structure that accelerates selected queries by organizing key values and references to rows, at the cost of storage and write maintenance.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
