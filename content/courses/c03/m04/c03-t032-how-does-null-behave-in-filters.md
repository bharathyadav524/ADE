---
id: c03-t032
title: "How does NULL behave in filters?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, how-does-null-behave-in-filters]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t031]
related: [c03-t033]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**How does NULL behave in filters?**

## Technical Definition

SQL uses three-valued logic: comparisons with NULL generally yield UNKNOWN. Use IS NULL or IS NOT NULL rather than = NULL.

## Detailed Explanation

SQL uses three-valued logic: comparisons with NULL generally yield UNKNOWN. Use IS NULL or IS NOT NULL rather than = NULL. For example, consider finding matching records. SQL evaluates predicates and returns qualifying rows. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is finding matching records. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. SQL uses three-valued logic: comparisons with NULL generally yield UNKNOWN. Use IS NULL or IS NOT NULL rather than = NULL.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to finding matching records.
2. **Apply the rule.** SQL uses three-valued logic: comparisons with NULL generally yield UNKNOWN. Use IS NULL or IS NOT NULL rather than = NULL.
3. **Execute the operation.** SQL evaluates predicates and returns qualifying rows.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **How does NULL behave in filters?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  V["amount"] --> Q{"CASE WHEN"}
  Q -->|"> 1000"| H["'High'"]
  Q -->|"> 100"| M["'Medium'"]
  Q -->|"ELSE"| L["'Low'"]
  N["NULL"] --> C["COALESCE(amount, 0) -> 0"]
```

## Real-World Example

A data engineer is finding matching records. SQL uses three-valued logic: comparisons with NULL generally yield UNKNOWN. Use IS NULL or IS NOT NULL rather than = NULL. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** SQL uses three-valued logic: comparisons with NULL generally yield UNKNOWN. Use IS NULL or IS NOT NULL rather than = NULL. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## SQL Syntax and Worked Example

**Dialect:** SQLite. The example was executed using sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables. Commands that create temporary demo tables use their own names.

```sql
SELECT name FROM Customers c LEFT JOIN Orders o ON c.customer_id=o.customer_id WHERE o.order_id IS NULL;
```

## Verified Query Output

```text
Meera
```

**What to observe:** Compare the returned rows with the query's predicate, join, grouping or window rule. For database-specific topics, the SQLite example demonstrates a related behavior and is not a substitute for SQL Server syntax.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: How does NULL behave in filters?
> level: Basic | type: Definition | exp: Fresher

SQL uses three-valued logic: comparisons with NULL generally yield UNKNOWN. Use IS NULL or IS NOT NULL rather than = NULL.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

SQL evaluates predicates and returns qualifying rows. SQL uses three-valued logic: comparisons with NULL generally yield UNKNOWN. Use IS NULL or IS NOT NULL rather than = NULL.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating how does null behave in filters.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- SQL uses three-valued logic: comparisons with NULL generally yield UNKNOWN. Use IS NULL or IS NOT NULL rather than = NULL.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
