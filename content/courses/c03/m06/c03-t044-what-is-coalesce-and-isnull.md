---
id: c03-t044
title: "What is COALESCE and ISNULL?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-coalesce-and-isnull]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t043]
related: [c03-t045]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is COALESCE and ISNULL?**

## Technical Definition

COALESCE returns the first non-NULL expression from its arguments. ISNULL is a DBMS-specific function whose type and evaluation rules can differ.

## Detailed Explanation

COALESCE returns the first non-NULL expression from its arguments. ISNULL is a DBMS-specific function whose type and evaluation rules can differ. For example, consider cleaning customer text or calculating a price. The function evaluates inputs and produces a value. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is cleaning customer text or calculating a price. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. COALESCE returns the first non-NULL expression from its arguments. ISNULL is a DBMS-specific function whose type and evaluation rules can differ.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to cleaning customer text or calculating a price.
2. **Apply the rule.** COALESCE returns the first non-NULL expression from its arguments. ISNULL is a DBMS-specific function whose type and evaluation rules can differ.
3. **Execute the operation.** The function evaluates inputs and produces a value.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **What is COALESCE and ISNULL?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  V["amount"] --> Q{"CASE WHEN"}
  Q -->|"> 1000"| H["'High'"]
  Q -->|"> 100"| M["'Medium'"]
  Q -->|"ELSE"| L["'Low'"]
  N["NULL"] --> C["COALESCE(amount, 0) -> 0"]
```

## Real-World Example

A data engineer is cleaning customer text or calculating a price. COALESCE returns the first non-NULL expression from its arguments. ISNULL is a DBMS-specific function whose type and evaluation rules can differ. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** COALESCE returns the first non-NULL expression from its arguments. ISNULL is a DBMS-specific function whose type and evaluation rules can differ. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## SQL Syntax and Worked Example

**Dialect:** SQLite. The example was executed using sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables. Commands that create temporary demo tables use their own names.

```sql
SELECT COALESCE(NULL,'Unknown'),IFNULL(NULL,0);
```

## Verified Query Output

```text
Unknown | 0
```

**What to observe:** Compare the returned rows with the query's predicate, join, grouping or window rule. For database-specific topics, the SQLite example demonstrates a related behavior and is not a substitute for SQL Server syntax.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is COALESCE and ISNULL?
> level: Basic | type: Definition | exp: Fresher

COALESCE returns the first non-NULL expression from its arguments. ISNULL is a DBMS-specific function whose type and evaluation rules can differ.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

The function evaluates inputs and produces a value. COALESCE returns the first non-NULL expression from its arguments. ISNULL is a DBMS-specific function whose type and evaluation rules can differ.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is coalesce and isnull.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- COALESCE returns the first non-NULL expression from its arguments. ISNULL is a DBMS-specific function whose type and evaluation rules can differ.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
