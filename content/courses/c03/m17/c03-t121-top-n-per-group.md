---
id: c03-t121
title: "Top N per group"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, top-n-per-group]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t120]
related: [c03-t122]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**Top N per group**

## Technical Definition

Top N per group uses ROW_NUMBER, RANK or DENSE_RANK partitioned by group and ordered by the metric; choose how ties should be handled.

## Detailed Explanation

Top N per group uses ROW_NUMBER, RANK or DENSE_RANK partitioned by group and ordered by the metric; choose how ties should be handled. For example, consider solving an interview query with sample data. Define the exact expected rows, write SQL, then verify the result. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is solving an interview query with sample data. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. Top N per group uses ROW_NUMBER, RANK or DENSE_RANK partitioned by group and ordered by the metric; choose how ties should be handled.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to solving an interview query with sample data.
2. **Apply the rule.** Top N per group uses ROW_NUMBER, RANK or DENSE_RANK partitioned by group and ordered by the metric; choose how ties should be handled.
3. **Execute the operation.** Define the exact expected rows, write SQL, then verify the result.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **Top N per group** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

A data engineer is solving an interview query with sample data. Top N per group uses ROW_NUMBER, RANK or DENSE_RANK partitioned by group and ordered by the metric; choose how ties should be handled. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** Top N per group uses ROW_NUMBER, RANK or DENSE_RANK partitioned by group and ordered by the metric; choose how ties should be handled. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## SQL Syntax and Worked Example

**Dialect:** SQLite. The example was executed using sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables. Commands that create temporary demo tables use their own names.

```sql
WITH ranked AS (SELECT customer_id,amount,ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY amount DESC,order_id) AS rn FROM Orders) SELECT * FROM ranked WHERE rn<=1 ORDER BY customer_id;
```

## Verified Query Output

```text
1 | 300 | 1
2 | 150 | 1
```

**What to observe:** Compare the returned rows with the query's predicate, join, grouping or window rule. For database-specific topics, the SQLite example demonstrates a related behavior and is not a substitute for SQL Server syntax.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: Top N per group
> level: Basic | type: Definition | exp: Fresher

Top N per group uses ROW_NUMBER, RANK or DENSE_RANK partitioned by group and ordered by the metric; choose how ties should be handled.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

Define the exact expected rows, write SQL, then verify the result. Top N per group uses ROW_NUMBER, RANK or DENSE_RANK partitioned by group and ordered by the metric; choose how ties should be handled.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating top n per group.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- Top N per group uses ROW_NUMBER, RANK or DENSE_RANK partitioned by group and ordered by the metric; choose how ties should be handled.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
