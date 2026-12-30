---
id: c03-t062
title: "What is a correlated subquery?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-a-correlated-subquery]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t061]
related: [c03-t063]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is a correlated subquery?**

## Technical Definition

A correlated subquery references columns from its outer query and is logically evaluated in the context of each outer row, though optimizers may rewrite it as a join.

## Detailed Explanation

A correlated subquery references columns from its outer query and is logically evaluated in the context of each outer row, though optimizers may rewrite it as a join. For example, consider checking whether a customer has orders. A nested query provides a value, set or existence result. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is checking whether a customer has orders. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. A correlated subquery references columns from its outer query and is logically evaluated in the context of each outer row, though optimizers may rewrite it as a join.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to checking whether a customer has orders.
2. **Apply the rule.** A correlated subquery references columns from its outer query and is logically evaluated in the context of each outer row, though optimizers may rewrite it as a join.
3. **Execute the operation.** A nested query provides a value, set or existence result.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **What is a correlated subquery?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  CTE["WITH recent AS (<br/>SELECT * FROM orders<br/>WHERE date >= '2026-01-01')"] --> MAIN["SELECT customer, SUM(amount)<br/>FROM recent GROUP BY customer"]
  MAIN --> R["result"]
```

## Real-World Example

A data engineer is checking whether a customer has orders. A correlated subquery references columns from its outer query and is logically evaluated in the context of each outer row, though optimizers may rewrite it as a join. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** A correlated subquery references columns from its outer query and is logically evaluated in the context of each outer row, though optimizers may rewrite it as a join. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## SQL Syntax and Worked Example

**Dialect:** SQLite. The example was executed using sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables. Commands that create temporary demo tables use their own names.

```sql
SELECT name FROM Customers c WHERE (SELECT COUNT(*) FROM Orders o WHERE o.customer_id=c.customer_id)>1;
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

### Q: What is a correlated subquery?
> level: Basic | type: Definition | exp: Fresher

A correlated subquery references columns from its outer query and is logically evaluated in the context of each outer row, though optimizers may rewrite it as a join.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

A nested query provides a value, set or existence result. A correlated subquery references columns from its outer query and is logically evaluated in the context of each outer row, though optimizers may rewrite it as a join.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is a correlated subquery.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- A correlated subquery references columns from its outer query and is logically evaluated in the context of each outer row, though optimizers may rewrite it as a join.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
