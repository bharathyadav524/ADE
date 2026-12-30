---
id: c03-t061
title: "What is a subquery?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-a-subquery]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t060]
related: [c03-t062]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is a subquery?**

## Technical Definition

A subquery is a SELECT expression nested within another SQL statement, used as a scalar value, table expression or membership/existence test.

## Detailed Explanation

A subquery is a SELECT expression nested within another SQL statement, used as a scalar value, table expression or membership/existence test. For example, consider checking whether a customer has orders. A nested query provides a value, set or existence result. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is checking whether a customer has orders. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. A subquery is a SELECT expression nested within another SQL statement, used as a scalar value, table expression or membership/existence test.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to checking whether a customer has orders.
2. **Apply the rule.** A subquery is a SELECT expression nested within another SQL statement, used as a scalar value, table expression or membership/existence test.
3. **Execute the operation.** A nested query provides a value, set or existence result.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **What is a subquery?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  CTE["WITH recent AS (<br/>SELECT * FROM orders<br/>WHERE date >= '2026-01-01')"] --> MAIN["SELECT customer, SUM(amount)<br/>FROM recent GROUP BY customer"]
  MAIN --> R["result"]
```

## Real-World Example

A data engineer is checking whether a customer has orders. A subquery is a SELECT expression nested within another SQL statement, used as a scalar value, table expression or membership/existence test. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** A subquery is a SELECT expression nested within another SQL statement, used as a scalar value, table expression or membership/existence test. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Syntax and Practical Example

**Dialect:** SQLite. The example was run against sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables.

```sql
SELECT name FROM Customers WHERE customer_id IN (SELECT customer_id FROM Orders) ORDER BY name;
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

### Q: What is a subquery?
> level: Basic | type: Definition | exp: Fresher

A subquery is a SELECT expression nested within another SQL statement, used as a scalar value, table expression or membership/existence test.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

A nested query provides a value, set or existence result. A subquery is a SELECT expression nested within another SQL statement, used as a scalar value, table expression or membership/existence test.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is a subquery.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- A subquery is a SELECT expression nested within another SQL statement, used as a scalar value, table expression or membership/existence test.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
