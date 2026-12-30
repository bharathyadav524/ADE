---
id: c03-t012
title: "What is NOT NULL?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-not-null]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t011]
related: [c03-t013]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is NOT NULL?**

## Technical Definition

NOT NULL is a column constraint that prevents storing the NULL marker in that column. It does not automatically reject empty strings.

## Detailed Explanation

NOT NULL is a column constraint that prevents storing the NULL marker in that column. It does not automatically reject empty strings. For example, consider defining a Tickets table. The DBMS validates types and constraints when storing rows. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is defining a Tickets table. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. NOT NULL is a column constraint that prevents storing the NULL marker in that column. It does not automatically reject empty strings.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to defining a Tickets table.
2. **Apply the rule.** NOT NULL is a column constraint that prevents storing the NULL marker in that column. It does not automatically reject empty strings.
3. **Execute the operation.** The DBMS validates types and constraints when storing rows.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **What is NOT NULL?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  V["amount"] --> Q{"CASE WHEN"}
  Q -->|"> 1000"| H["'High'"]
  Q -->|"> 100"| M["'Medium'"]
  Q -->|"ELSE"| L["'Low'"]
  N["NULL"] --> C["COALESCE(amount, 0) -> 0"]
```

## Real-World Example

A data engineer is defining a Tickets table. NOT NULL is a column constraint that prevents storing the NULL marker in that column. It does not automatically reject empty strings. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** NOT NULL is a column constraint that prevents storing the NULL marker in that column. It does not automatically reject empty strings. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## SQL Syntax and Worked Example

**Dialect:** SQLite. The example was executed using sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables. Commands that create temporary demo tables use their own names.

```sql
CREATE TABLE Test(name TEXT NOT NULL);
INSERT INTO Test VALUES('Asha');
SELECT * FROM Test;
```

## Verified Query Output

```text
Asha
```

**What to observe:** Compare the returned rows with the query's predicate, join, grouping or window rule. For database-specific topics, the SQLite example demonstrates a related behavior and is not a substitute for SQL Server syntax.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is NOT NULL?
> level: Basic | type: Definition | exp: Fresher

NOT NULL is a column constraint that prevents storing the NULL marker in that column. It does not automatically reject empty strings.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

The DBMS validates types and constraints when storing rows. NOT NULL is a column constraint that prevents storing the NULL marker in that column. It does not automatically reject empty strings.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is not null.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- NOT NULL is a column constraint that prevents storing the NULL marker in that column. It does not automatically reject empty strings.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
