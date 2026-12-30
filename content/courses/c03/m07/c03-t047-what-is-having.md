---
id: c03-t047
title: "What is HAVING?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-having]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t046]
related: [c03-t048]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is HAVING?**

## Technical Definition

HAVING filters groups after grouping and aggregation, often using conditions such as HAVING COUNT(*) > 1.

## Detailed Explanation

HAVING filters groups after grouping and aggregation, often using conditions such as HAVING COUNT(*) > 1. For example, consider summarizing sales by city. The engine groups rows and computes aggregate values. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is summarizing sales by city. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. HAVING filters groups after grouping and aggregation, often using conditions such as HAVING COUNT(*) > 1.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to summarizing sales by city.
2. **Apply the rule.** HAVING filters groups after grouping and aggregation, often using conditions such as HAVING COUNT(*) > 1.
3. **Execute the operation.** The engine groups rows and computes aggregate values.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **What is HAVING?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  T["orders (all rows)"] --> W["WHERE amount > 100<br/>filters rows before grouping"]
  W --> G["GROUP BY customer"]
  G --> H["HAVING SUM(amount) > 1000<br/>filters groups"]
  H --> R["result"]
```

## Real-World Example

A data engineer is summarizing sales by city. HAVING filters groups after grouping and aggregation, often using conditions such as HAVING COUNT(*) > 1. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** HAVING filters groups after grouping and aggregation, often using conditions such as HAVING COUNT(*) > 1. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Syntax and Practical Example

**Dialect:** SQLite. The example was run against sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables.

```sql
SELECT customer_id, COUNT(*) AS n FROM Orders GROUP BY customer_id HAVING COUNT(*) > 1;
```

## Verified Output

```text
1 | 2
```

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is HAVING?
> level: Basic | type: Definition | exp: Fresher

HAVING filters groups after grouping and aggregation, often using conditions such as HAVING COUNT(*) > 1.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

The engine groups rows and computes aggregate values. HAVING filters groups after grouping and aggregation, often using conditions such as HAVING COUNT(*) > 1.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is having.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- HAVING filters groups after grouping and aggregation, often using conditions such as HAVING COUNT(*) > 1.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
