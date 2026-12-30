---
id: c03-t100
title: "What is an execution plan?"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-an-execution-plan]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t099]
related: [c03-t101]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is an execution plan?**

## Technical Definition

An execution plan is the database optimizer's selected sequence of physical operators, such as scans, seeks, joins and sorts, used to execute a query.

## Detailed Explanation

An execution plan is the database optimizer's selected sequence of physical operators, such as scans, seeks, joins and sorts, used to execute a query. For example, consider speeding up ticket lookups. The optimizer considers access paths, indexes and row estimates. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is speeding up ticket lookups. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. An execution plan is the database optimizer's selected sequence of physical operators, such as scans, seeks, joins and sorts, used to execute a query.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to speeding up ticket lookups.
2. **Apply the rule.** An execution plan is the database optimizer's selected sequence of physical operators, such as scans, seeks, joins and sorts, used to execute a query.
3. **Execute the operation.** The optimizer considers access paths, indexes and row estimates.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **What is an execution plan?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  Q["SQL text"] --> P["Parser"] --> O["Optimizer<br/>uses statistics + indexes"]
  O --> PL["Execution plan<br/>seek vs scan, join type"]
  PL --> E["Execution engine"] --> R["Rows"]
```

## Real-World Example

A data engineer is speeding up ticket lookups. An execution plan is the database optimizer's selected sequence of physical operators, such as scans, seeks, joins and sorts, used to execute a query. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** An execution plan is the database optimizer's selected sequence of physical operators, such as scans, seeks, joins and sorts, used to execute a query. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## SQL Syntax and Worked Example

**Dialect:** SQLite. The example was executed using sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables. Commands that create temporary demo tables use their own names.

```sql
EXPLAIN QUERY PLAN SELECT order_id FROM Orders WHERE amount>=200;
```

## Verified Query Output

```text
2 | 0 | 0 | SCAN Orders
```

**What to observe:** Compare the returned rows with the query's predicate, join, grouping or window rule. For database-specific topics, the SQLite example demonstrates a related behavior and is not a substitute for SQL Server syntax.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is an execution plan?
> level: Basic | type: Definition | exp: Fresher

An execution plan is the database optimizer's selected sequence of physical operators, such as scans, seeks, joins and sorts, used to execute a query.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

The optimizer considers access paths, indexes and row estimates. An execution plan is the database optimizer's selected sequence of physical operators, such as scans, seeks, joins and sorts, used to execute a query.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is an execution plan.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- An execution plan is the database optimizer's selected sequence of physical operators, such as scans, seeks, joins and sorts, used to execute a query.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
