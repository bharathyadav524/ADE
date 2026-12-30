---
id: c03-t077
title: "What are running totals?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-are-running-totals]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t076]
related: [c03-t078]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What are running totals?**

## Technical Definition

A running total is a cumulative aggregate calculated over an ordered window, commonly SUM(amount) OVER (ORDER BY date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW).

## Detailed Explanation

A running total is a cumulative aggregate calculated over an ordered window, commonly SUM(amount) OVER (ORDER BY date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW). For example, consider ranking sales within each department. Window functions retain detail rows while calculating over a partition. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is ranking sales within each department. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. A running total is a cumulative aggregate calculated over an ordered window, commonly SUM(amount) OVER (ORDER BY date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW).

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to ranking sales within each department.
2. **Apply the rule.** A running total is a cumulative aggregate calculated over an ordered window, commonly SUM(amount) OVER (ORDER BY date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW).
3. **Execute the operation.** Window functions retain detail rows while calculating over a partition.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **What are running totals?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  subgraph P1["PARTITION customer A (ORDER BY date)"]
    a1["Jan 10 -> rn 1, running 10"]
    a2["Feb 20 -> rn 2, running 30"]
  end
  subgraph P2["PARTITION customer B"]
    b1["Jan 5 -> rn 1, running 5"]
  end
  NOTE["Window functions keep every row<br/>GROUP BY would collapse them"] -.-> P1
```

## Real-World Example

A data engineer is ranking sales within each department. A running total is a cumulative aggregate calculated over an ordered window, commonly SUM(amount) OVER (ORDER BY date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW). The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** A running total is a cumulative aggregate calculated over an ordered window, commonly SUM(amount) OVER (ORDER BY date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW). Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Syntax and Practical Example

**Dialect:** SQLite. The example was run against sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables.

```sql
SELECT order_id, amount, SUM(amount) OVER (ORDER BY order_id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total FROM Orders ORDER BY order_id;
```

## Verified Output

```text
101 | 200 | 200
102 | 300 | 500
103 | 150 | 650
```

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What are running totals?
> level: Basic | type: Definition | exp: Fresher

A running total is a cumulative aggregate calculated over an ordered window, commonly SUM(amount) OVER (ORDER BY date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW).

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

Window functions retain detail rows while calculating over a partition. A running total is a cumulative aggregate calculated over an ordered window, commonly SUM(amount) OVER (ORDER BY date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW).

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what are running totals.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- A running total is a cumulative aggregate calculated over an ordered window, commonly SUM(amount) OVER (ORDER BY date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW).
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
