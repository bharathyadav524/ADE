---
id: c03-t025
title: "What is WHERE?"
status: published
sample: false
difficulty: Beginner
version: 1.0.0
updated: 2026-12-09
tags: [sql, database, what-is-where]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t024]
related: [c03-t026]
glossary: []
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: Verified SQL example and lesson draft.
---

## Interview Question

**What is WHERE?**

## Technical Definition

WHERE filters rows before grouping using a predicate; only rows where the predicate evaluates TRUE are retained.

## Detailed Explanation

WHERE filters rows before grouping using a predicate; only rows where the predicate evaluates TRUE are retained. For example, consider finding matching records. SQL evaluates predicates and returns qualifying rows. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is finding matching records. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. WHERE filters rows before grouping using a predicate; only rows where the predicate evaluates TRUE are retained.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to finding matching records.
2. **Apply the rule.** WHERE filters rows before grouping using a predicate; only rows where the predicate evaluates TRUE are retained.
3. **Execute the operation.** SQL evaluates predicates and returns qualifying rows.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **What is WHERE?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  T["orders (all rows)"] --> W["WHERE amount > 100<br/>filters rows before grouping"]
  W --> G["GROUP BY customer"]
  G --> H["HAVING SUM(amount) > 1000<br/>filters groups"]
  H --> R["result"]
```

## Real-World Example

A data engineer is finding matching records. WHERE filters rows before grouping using a predicate; only rows where the predicate evaluates TRUE are retained. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** WHERE filters rows before grouping using a predicate; only rows where the predicate evaluates TRUE are retained. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Syntax and Practical Example

**Dialect:** SQLite. The example was run against sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables.

```sql
SELECT order_id, amount FROM Orders WHERE amount > 150 ORDER BY order_id;
```

## Verified Output

```text
101 | 200
102 | 300
```

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is WHERE?
> level: Basic | type: Definition | exp: Fresher

WHERE filters rows before grouping using a predicate; only rows where the predicate evaluates TRUE are retained.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

SQL evaluates predicates and returns qualifying rows. WHERE filters rows before grouping using a predicate; only rows where the predicate evaluates TRUE are retained.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is where.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- WHERE filters rows before grouping using a predicate; only rows where the predicate evaluates TRUE are retained.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
