---
id: c03-t043
title: "What is CASE WHEN?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-case-when]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t042]
related: [c03-t044]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is CASE WHEN?**

## Technical Definition

CASE is a conditional SQL expression that returns a result from the first matching WHEN branch, or ELSE when none match.

## Detailed Explanation

CASE is a conditional SQL expression that returns a result from the first matching WHEN branch, or ELSE when none match. For example, consider cleaning customer text or calculating a price. The function evaluates inputs and produces a value. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is cleaning customer text or calculating a price. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. CASE is a conditional SQL expression that returns a result from the first matching WHEN branch, or ELSE when none match.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to cleaning customer text or calculating a price.
2. **Apply the rule.** CASE is a conditional SQL expression that returns a result from the first matching WHEN branch, or ELSE when none match.
3. **Execute the operation.** The function evaluates inputs and produces a value.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **What is CASE WHEN?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  V["amount"] --> Q{"CASE WHEN"}
  Q -->|"> 1000"| H["'High'"]
  Q -->|"> 100"| M["'Medium'"]
  Q -->|"ELSE"| L["'Low'"]
  N["NULL"] --> C["COALESCE(amount, 0) -> 0"]
```

## Real-World Example

A data engineer is cleaning customer text or calculating a price. CASE is a conditional SQL expression that returns a result from the first matching WHEN branch, or ELSE when none match. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** CASE is a conditional SQL expression that returns a result from the first matching WHEN branch, or ELSE when none match. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Syntax and Practical Example

**Dialect:** SQLite. The example was run against sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables.

```sql
SELECT order_id, CASE WHEN amount >= 200 THEN 'High' ELSE 'Normal' END AS category FROM Orders ORDER BY order_id;
```

## Verified Output

```text
101 | High
102 | High
103 | Normal
```

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is CASE WHEN?
> level: Basic | type: Definition | exp: Fresher

CASE is a conditional SQL expression that returns a result from the first matching WHEN branch, or ELSE when none match.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

The function evaluates inputs and produces a value. CASE is a conditional SQL expression that returns a result from the first matching WHEN branch, or ELSE when none match.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is case when.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- CASE is a conditional SQL expression that returns a result from the first matching WHEN branch, or ELSE when none match.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
