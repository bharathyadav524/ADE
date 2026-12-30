---
id: c03-t049
title: "What is COUNT(*) vs COUNT(column)?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-count-vs-count-column]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t048]
related: [c03-t050]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is COUNT(*) vs COUNT(column)?**

## Technical Definition

COUNT(*) counts all rows, including those with NULL values. COUNT(column) counts only rows where that column is not NULL.

## Detailed Explanation

COUNT(*) counts all rows, including those with NULL values. COUNT(column) counts only rows where that column is not NULL. For example, consider summarizing sales by city. The engine groups rows and computes aggregate values. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is summarizing sales by city. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. COUNT(*) counts all rows, including those with NULL values. COUNT(column) counts only rows where that column is not NULL.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to summarizing sales by city.
2. **Apply the rule.** COUNT(*) counts all rows, including those with NULL values. COUNT(column) counts only rows where that column is not NULL.
3. **Execute the operation.** The engine groups rows and computes aggregate values.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **What is COUNT(*) vs COUNT(column)?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  R["rows<br/>A 10 | A 20 | B 5"] --> G["GROUP BY customer"]
  G --> GA["group A: 10, 20"]
  G --> GB["group B: 5"]
  GA --> OA["A: SUM 30, COUNT 2"]
  GB --> OB["B: SUM 5, COUNT 1"]
```

## Real-World Example

A data engineer is summarizing sales by city. COUNT(*) counts all rows, including those with NULL values. COUNT(column) counts only rows where that column is not NULL. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** COUNT(*) counts all rows, including those with NULL values. COUNT(column) counts only rows where that column is not NULL. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## SQL Syntax and Worked Example

**Dialect:** SQLite. The example was executed using sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables. Commands that create temporary demo tables use their own names.

```sql
SELECT COUNT(*) AS all_rows,COUNT(o.order_id) AS matched_orders FROM Customers c LEFT JOIN Orders o ON c.customer_id=o.customer_id;
```

## Verified Query Output

```text
4 | 3
```

**What to observe:** Compare the returned rows with the query's predicate, join, grouping or window rule. For database-specific topics, the SQLite example demonstrates a related behavior and is not a substitute for SQL Server syntax.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is COUNT(*) vs COUNT(column)?
> level: Basic | type: Definition | exp: Fresher

COUNT(*) counts all rows, including those with NULL values. COUNT(column) counts only rows where that column is not NULL.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

The engine groups rows and computes aggregate values. COUNT(*) counts all rows, including those with NULL values. COUNT(column) counts only rows where that column is not NULL.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is count(*) vs count(column).
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- COUNT(*) counts all rows, including those with NULL values. COUNT(column) counts only rows where that column is not NULL.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
