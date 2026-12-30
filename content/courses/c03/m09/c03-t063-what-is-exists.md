---
id: c03-t063
title: "What is EXISTS?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-exists]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t062]
related: [c03-t064]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is EXISTS?**

## Technical Definition

EXISTS is a Boolean predicate that is TRUE when its subquery returns at least one row. It is useful for semi-joins and NOT EXISTS anti-joins.

## Detailed Explanation

EXISTS is a Boolean predicate that is TRUE when its subquery returns at least one row. It is useful for semi-joins and NOT EXISTS anti-joins. For example, consider checking whether a customer has orders. A nested query provides a value, set or existence result. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is checking whether a customer has orders. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. EXISTS is a Boolean predicate that is TRUE when its subquery returns at least one row. It is useful for semi-joins and NOT EXISTS anti-joins.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to checking whether a customer has orders.
2. **Apply the rule.** EXISTS is a Boolean predicate that is TRUE when its subquery returns at least one row. It is useful for semi-joins and NOT EXISTS anti-joins.
3. **Execute the operation.** A nested query provides a value, set or existence result.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

Concept map for **What is EXISTS?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["SQL & Database Fundamentals<br/>module: Subqueries & CTEs"] --> T(["What is EXISTS?"])
  T --> D["What it is<br/>EXISTS is a Boolean predicate that<br/>is TRUE when its subquery returns<br/>at least one row."]
  T --> W["Why it matters<br/>Understanding this concept helps<br/>avoid incorrect results, integrity<br/>problems and inefficient SQL."]
  D --> E["Real example<br/>A data engineer is checking<br/>whether a customer has orders."]
  D --> M["Watch out<br/>Assuming SQL result rows are<br/>ordered without ORDER BY."]
```

## Real-World Example

A data engineer is checking whether a customer has orders. EXISTS is a Boolean predicate that is TRUE when its subquery returns at least one row. It is useful for semi-joins and NOT EXISTS anti-joins. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** EXISTS is a Boolean predicate that is TRUE when its subquery returns at least one row. It is useful for semi-joins and NOT EXISTS anti-joins. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Syntax and Practical Example

**Dialect:** SQLite. The example was run against sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables.

```sql
SELECT name FROM Customers c WHERE EXISTS (SELECT 1 FROM Orders o WHERE o.customer_id = c.customer_id) ORDER BY name;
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

### Q: What is EXISTS?
> level: Basic | type: Definition | exp: Fresher

EXISTS is a Boolean predicate that is TRUE when its subquery returns at least one row. It is useful for semi-joins and NOT EXISTS anti-joins.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

A nested query provides a value, set or existence result. EXISTS is a Boolean predicate that is TRUE when its subquery returns at least one row. It is useful for semi-joins and NOT EXISTS anti-joins.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is exists.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- EXISTS is a Boolean predicate that is TRUE when its subquery returns at least one row. It is useful for semi-joins and NOT EXISTS anti-joins.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
