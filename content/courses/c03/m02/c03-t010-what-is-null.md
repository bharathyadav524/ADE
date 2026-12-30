---
id: c03-t010
title: "What is NULL?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-null]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t009]
related: [c03-t011]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is NULL?**

## Technical Definition

NULL is the SQL marker for an absent or unknown value. It is not equal to zero or an empty string, and comparisons involving NULL usually yield UNKNOWN.

## Detailed Explanation

NULL is the SQL marker for an absent or unknown value. It is not equal to zero or an empty string, and comparisons involving NULL usually yield UNKNOWN. For example, consider defining a Tickets table. The DBMS validates types and constraints when storing rows. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is defining a Tickets table. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. NULL is the SQL marker for an absent or unknown value. It is not equal to zero or an empty string, and comparisons involving NULL usually yield UNKNOWN.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to defining a Tickets table.
2. **Apply the rule.** NULL is the SQL marker for an absent or unknown value. It is not equal to zero or an empty string, and comparisons involving NULL usually yield UNKNOWN.
3. **Execute the operation.** The DBMS validates types and constraints when storing rows.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **What is NULL?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  V["amount"] --> Q{"CASE WHEN"}
  Q -->|"> 1000"| H["'High'"]
  Q -->|"> 100"| M["'Medium'"]
  Q -->|"ELSE"| L["'Low'"]
  N["NULL"] --> C["COALESCE(amount, 0) -> 0"]
```

## Real-World Example

A data engineer is defining a Tickets table. NULL is the SQL marker for an absent or unknown value. It is not equal to zero or an empty string, and comparisons involving NULL usually yield UNKNOWN. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** NULL is the SQL marker for an absent or unknown value. It is not equal to zero or an empty string, and comparisons involving NULL usually yield UNKNOWN. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## SQL Syntax and Worked Example

**Dialect:** SQLite. The example was executed using sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables. Commands that create temporary demo tables use their own names.

```sql
SELECT name FROM Customers WHERE customer_id NOT IN (SELECT customer_id FROM Orders) ORDER BY name;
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

### Q: What is NULL?
> level: Basic | type: Definition | exp: Fresher

NULL is the SQL marker for an absent or unknown value. It is not equal to zero or an empty string, and comparisons involving NULL usually yield UNKNOWN.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

The DBMS validates types and constraints when storing rows. NULL is the SQL marker for an absent or unknown value. It is not equal to zero or an empty string, and comparisons involving NULL usually yield UNKNOWN.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is null.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- NULL is the SQL marker for an absent or unknown value. It is not equal to zero or an empty string, and comparisons involving NULL usually yield UNKNOWN.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
