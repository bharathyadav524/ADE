---
id: c03-t046
title: "What is GROUP BY?"
status: published
sample: false
difficulty: Beginner
version: 1.0.0
updated: 2026-12-09
tags: [sql, database, what-is-group-by]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t045]
related: [c03-t047]
glossary: []
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: Verified SQL example and lesson draft.
---

## Interview Question

**What is GROUP BY?**

## Technical Definition

GROUP BY partitions rows into groups with equal grouping expressions so aggregates produce one result per group.

## Detailed Explanation

GROUP BY partitions rows into groups with equal grouping expressions so aggregates produce one result per group. For example, consider summarizing sales by city. The engine groups rows and computes aggregate values. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is summarizing sales by city. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. GROUP BY partitions rows into groups with equal grouping expressions so aggregates produce one result per group.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to summarizing sales by city.
2. **Apply the rule.** GROUP BY partitions rows into groups with equal grouping expressions so aggregates produce one result per group.
3. **Execute the operation.** The engine groups rows and computes aggregate values.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **What is GROUP BY?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  R["rows<br/>A 10 | A 20 | B 5"] --> G["GROUP BY customer"]
  G --> GA["group A: 10, 20"]
  G --> GB["group B: 5"]
  GA --> OA["A: SUM 30, COUNT 2"]
  GB --> OB["B: SUM 5, COUNT 1"]
```

## Real-World Example

A data engineer is summarizing sales by city. GROUP BY partitions rows into groups with equal grouping expressions so aggregates produce one result per group. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** GROUP BY partitions rows into groups with equal grouping expressions so aggregates produce one result per group. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Syntax and Practical Example

**Dialect:** SQLite. The example was run against sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables.

```sql
SELECT customer_id, SUM(amount) AS total FROM Orders GROUP BY customer_id ORDER BY customer_id;
```

## Verified Output

```text
1 | 500
2 | 150
```

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is GROUP BY?
> level: Basic | type: Definition | exp: Fresher

GROUP BY partitions rows into groups with equal grouping expressions so aggregates produce one result per group.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

The engine groups rows and computes aggregate values. GROUP BY partitions rows into groups with equal grouping expressions so aggregates produce one result per group.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is group by.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- GROUP BY partitions rows into groups with equal grouping expressions so aggregates produce one result per group.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
