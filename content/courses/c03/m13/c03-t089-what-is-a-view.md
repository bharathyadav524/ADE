---
id: c03-t089
title: "What is a view?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-a-view]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t088]
related: [c03-t090]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is a view?**

## Technical Definition

A view is a named query definition presented as a virtual table. A normal view usually stores the definition, not a separate copy of the result.

## Detailed Explanation

A view is a named query definition presented as a virtual table. A normal view usually stores the definition, not a separate copy of the result. For example, consider exposing a reusable database operation. The DBMS stores a query definition or executable routine. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is exposing a reusable database operation. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. A view is a named query definition presented as a virtual table. A normal view usually stores the definition, not a separate copy of the result.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to exposing a reusable database operation.
2. **Apply the rule.** A view is a named query definition presented as a virtual table. A normal view usually stores the definition, not a separate copy of the result.
3. **Execute the operation.** The DBMS stores a query definition or executable routine.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **What is a view?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  APP["Application"] -->|"EXEC usp_create_order @cust, @amt"| SP["Stored procedure<br/>validation + INSERT + audit"]
  SP --> T1[("orders")]
  SP --> T2[("audit_log")]
```

## Real-World Example

A data engineer is exposing a reusable database operation. A view is a named query definition presented as a virtual table. A normal view usually stores the definition, not a separate copy of the result. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** A view is a named query definition presented as a virtual table. A normal view usually stores the definition, not a separate copy of the result. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## SQL Syntax and Worked Example

**Dialect:** SQLite. The example was executed using sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables. Commands that create temporary demo tables use their own names.

```sql
CREATE VIEW CustomerTotals AS SELECT customer_id,SUM(amount) AS total FROM Orders GROUP BY customer_id;
SELECT * FROM CustomerTotals ORDER BY customer_id;
```

## Verified Query Output

```text
1 | 500
2 | 150
```

**What to observe:** Compare the returned rows with the query's predicate, join, grouping or window rule. For database-specific topics, the SQLite example demonstrates a related behavior and is not a substitute for SQL Server syntax.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is a view?
> level: Basic | type: Definition | exp: Fresher

A view is a named query definition presented as a virtual table. A normal view usually stores the definition, not a separate copy of the result.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

The DBMS stores a query definition or executable routine. A view is a named query definition presented as a virtual table. A normal view usually stores the definition, not a separate copy of the result.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is a view.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- A view is a named query definition presented as a virtual table. A normal view usually stores the definition, not a separate copy of the result.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
