---
id: c03-t076
title: "What is LAG and LEAD?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-lag-and-lead]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t075]
related: [c03-t077]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is LAG and LEAD?**

## Technical Definition

LAG and LEAD return a value from a preceding or following row in the ordered window, enabling comparisons between adjacent records.

## Detailed Explanation

LAG and LEAD return a value from a preceding or following row in the ordered window, enabling comparisons between adjacent records. For example, consider ranking sales within each department. Window functions retain detail rows while calculating over a partition. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is ranking sales within each department. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. LAG and LEAD return a value from a preceding or following row in the ordered window, enabling comparisons between adjacent records.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to ranking sales within each department.
2. **Apply the rule.** LAG and LEAD return a value from a preceding or following row in the ordered window, enabling comparisons between adjacent records.
3. **Execute the operation.** Window functions retain detail rows while calculating over a partition.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **What is LAG and LEAD?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

A data engineer is ranking sales within each department. LAG and LEAD return a value from a preceding or following row in the ordered window, enabling comparisons between adjacent records. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** LAG and LEAD return a value from a preceding or following row in the ordered window, enabling comparisons between adjacent records. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Syntax and Practical Example

**Dialect:** SQLite. The example was run against sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables.

```sql
SELECT order_id, amount, LAG(amount) OVER (ORDER BY order_id) AS previous_amount, LEAD(amount) OVER (ORDER BY order_id) AS next_amount FROM Orders;
```

## Verified Output

```text
101 | 200 | NULL | 300
102 | 300 | 200 | 150
103 | 150 | 300 | NULL
```

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is LAG and LEAD?
> level: Basic | type: Definition | exp: Fresher

LAG and LEAD return a value from a preceding or following row in the ordered window, enabling comparisons between adjacent records.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

Window functions retain detail rows while calculating over a partition. LAG and LEAD return a value from a preceding or following row in the ordered window, enabling comparisons between adjacent records.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is lag and lead.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- LAG and LEAD return a value from a preceding or following row in the ordered window, enabling comparisons between adjacent records.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
