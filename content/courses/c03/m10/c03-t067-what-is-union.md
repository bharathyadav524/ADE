---
id: c03-t067
title: "What is UNION?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-union]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t066]
related: [c03-t068]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is UNION?**

## Technical Definition

UNION combines results of compatible SELECT queries and removes duplicate rows. Column counts and compatible data types must match.

## Detailed Explanation

UNION combines results of compatible SELECT queries and removes duplicate rows. Column counts and compatible data types must match. For example, consider combining two monthly result sets. The set operator compares compatible result rows. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is combining two monthly result sets. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. UNION combines results of compatible SELECT queries and removes duplicate rows. Column counts and compatible data types must match.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to combining two monthly result sets.
2. **Apply the rule.** UNION combines results of compatible SELECT queries and removes duplicate rows. Column counts and compatible data types must match.
3. **Execute the operation.** The set operator compares compatible result rows.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **What is UNION?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  A["Query A rows"] --> U["UNION: distinct rows from both"]
  B["Query B rows"] --> U
  A --> UA["UNION ALL: all rows, keeps duplicates (faster)"]
  B --> UA
```

## Real-World Example

A data engineer is combining two monthly result sets. UNION combines results of compatible SELECT queries and removes duplicate rows. Column counts and compatible data types must match. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** UNION combines results of compatible SELECT queries and removes duplicate rows. Column counts and compatible data types must match. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Syntax and Practical Example

**Dialect:** SQLite. The example was run against sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables.

```sql
SELECT 'Asha' AS name UNION SELECT 'Ravi' ORDER BY name;
```

## Verified Output

```text
Asha
Ravi
```

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is UNION?
> level: Basic | type: Definition | exp: Fresher

UNION combines results of compatible SELECT queries and removes duplicate rows. Column counts and compatible data types must match.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

The set operator compares compatible result rows. UNION combines results of compatible SELECT queries and removes duplicate rows. Column counts and compatible data types must match.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is union.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- UNION combines results of compatible SELECT queries and removes duplicate rows. Column counts and compatible data types must match.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
