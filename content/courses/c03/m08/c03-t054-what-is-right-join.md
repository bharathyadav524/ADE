---
id: c03-t054
title: "What is RIGHT JOIN?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-right-join]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t053]
related: [c03-t055]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is RIGHT JOIN?**

## Technical Definition

RIGHT JOIN returns all rows from the right input and matching left rows, filling unmatched left columns with NULL.

## Detailed Explanation

RIGHT JOIN returns all rows from the right input and matching left rows, filling unmatched left columns with NULL. For example, consider combining customer and order data. Join conditions determine which row pairs match. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is combining customer and order data. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. RIGHT JOIN returns all rows from the right input and matching left rows, filling unmatched left columns with NULL.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to combining customer and order data.
2. **Apply the rule.** RIGHT JOIN returns all rows from the right input and matching left rows, filling unmatched left columns with NULL.
3. **Execute the operation.** Join conditions determine which row pairs match.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **What is RIGHT JOIN?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  subgraph C["customers"]
    C1["1 Asha"]
    C2["2 Ravi"]
    C3["3 Meena"]
  end
  subgraph O["orders"]
    O1["101 cust 1"]
    O2["102 cust 1"]
    O3["103 cust 4"]
  end
  C1 ==>|"match"| O1
  C1 ==>|"match"| O2
  C --> R["INNER: Asha x2<br/>LEFT: + Ravi, Meena with NULL order<br/>RIGHT: + order 103 with NULL customer<br/>FULL: all of the above"]
```

## Real-World Example

A data engineer is combining customer and order data. RIGHT JOIN returns all rows from the right input and matching left rows, filling unmatched left columns with NULL. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** RIGHT JOIN returns all rows from the right input and matching left rows, filling unmatched left columns with NULL. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## SQL Syntax and Worked Example

**Dialect:** SQLite. The example was executed using sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables. Commands that create temporary demo tables use their own names.

```sql
SELECT c.name,o.order_id FROM Orders o RIGHT JOIN Customers c ON o.customer_id=c.customer_id ORDER BY c.customer_id,o.order_id;
```

## Verified Query Output

```text
Asha | 101
Asha | 102
Ravi | 103
Meera | NULL
```

**What to observe:** Compare the returned rows with the query's predicate, join, grouping or window rule. For database-specific topics, the SQLite example demonstrates a related behavior and is not a substitute for SQL Server syntax.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is RIGHT JOIN?
> level: Basic | type: Definition | exp: Fresher

RIGHT JOIN returns all rows from the right input and matching left rows, filling unmatched left columns with NULL.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

Join conditions determine which row pairs match. RIGHT JOIN returns all rows from the right input and matching left rows, filling unmatched left columns with NULL.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is right join.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- RIGHT JOIN returns all rows from the right input and matching left rows, filling unmatched left columns with NULL.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
