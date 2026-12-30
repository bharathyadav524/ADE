---
id: c03-t051
title: "What is a join?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-a-join]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t050]
related: [c03-t052]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is a join?**

## Technical Definition

A SQL join combines rows from two relational inputs according to a join condition, often matching a foreign key to a primary key.

## Detailed Explanation

A SQL join combines rows from two relational inputs according to a join condition, often matching a foreign key to a primary key. For example, consider combining customer and order data. Join conditions determine which row pairs match. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is combining customer and order data. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. A SQL join combines rows from two relational inputs according to a join condition, often matching a foreign key to a primary key.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to combining customer and order data.
2. **Apply the rule.** A SQL join combines rows from two relational inputs according to a join condition, often matching a foreign key to a primary key.
3. **Execute the operation.** Join conditions determine which row pairs match.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **What is a join?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

A data engineer is combining customer and order data. A SQL join combines rows from two relational inputs according to a join condition, often matching a foreign key to a primary key. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** A SQL join combines rows from two relational inputs according to a join condition, often matching a foreign key to a primary key. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## SQL Syntax and Worked Example

**Dialect:** SQLite. The example was executed using sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables. Commands that create temporary demo tables use their own names.

```sql
SELECT c.name,o.order_id FROM Customers c JOIN Orders o ON c.customer_id=o.customer_id ORDER BY o.order_id;
```

## Verified Query Output

```text
Asha | 101
Asha | 102
Ravi | 103
```

**What to observe:** Compare the returned rows with the query's predicate, join, grouping or window rule. For database-specific topics, the SQLite example demonstrates a related behavior and is not a substitute for SQL Server syntax.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is a join?
> level: Basic | type: Definition | exp: Fresher

A SQL join combines rows from two relational inputs according to a join condition, often matching a foreign key to a primary key.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

Join conditions determine which row pairs match. A SQL join combines rows from two relational inputs according to a join condition, often matching a foreign key to a primary key.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is a join.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- A SQL join combines rows from two relational inputs according to a join condition, often matching a foreign key to a primary key.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
