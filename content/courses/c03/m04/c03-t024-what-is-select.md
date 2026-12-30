---
id: c03-t024
title: "What is SELECT?"
status: published
sample: false
difficulty: Beginner
version: 1.0.0
updated: 2026-12-09
tags: [sql, database, what-is-select]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t023]
related: [c03-t025]
glossary: []
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: Verified SQL example and lesson draft.
---

## Interview Question

**What is SELECT?**

## Technical Definition

SELECT retrieves columns or expressions from rows of a query result. Without ORDER BY, row order is not guaranteed.

## Detailed Explanation

SELECT retrieves columns or expressions from rows of a query result. Without ORDER BY, row order is not guaranteed. For example, consider finding matching records. SQL evaluates predicates and returns qualifying rows. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is finding matching records. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. SELECT retrieves columns or expressions from rows of a query result. Without ORDER BY, row order is not guaranteed.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to finding matching records.
2. **Apply the rule.** SELECT retrieves columns or expressions from rows of a query result. Without ORDER BY, row order is not guaranteed.
3. **Execute the operation.** SQL evaluates predicates and returns qualifying rows.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **What is SELECT?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  F["1 FROM / JOIN"] --> W["2 WHERE"] --> G["3 GROUP BY"] --> H["4 HAVING"] --> S["5 SELECT"] --> D["6 DISTINCT"] --> O["7 ORDER BY"] --> L["8 LIMIT / TOP"]
```

## Real-World Example

A data engineer is finding matching records. SELECT retrieves columns or expressions from rows of a query result. Without ORDER BY, row order is not guaranteed. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** SELECT retrieves columns or expressions from rows of a query result. Without ORDER BY, row order is not guaranteed. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Syntax and Practical Example

**Dialect:** SQLite. The example was run against sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables.

```sql
SELECT name FROM Customers ORDER BY customer_id;
```

## Verified Output

```text
Asha
Ravi
Meera
```

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is SELECT?
> level: Basic | type: Definition | exp: Fresher

SELECT retrieves columns or expressions from rows of a query result. Without ORDER BY, row order is not guaranteed.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

SQL evaluates predicates and returns qualifying rows. SELECT retrieves columns or expressions from rows of a query result. Without ORDER BY, row order is not guaranteed.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is select.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- SELECT retrieves columns or expressions from rows of a query result. Without ORDER BY, row order is not guaranteed.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
