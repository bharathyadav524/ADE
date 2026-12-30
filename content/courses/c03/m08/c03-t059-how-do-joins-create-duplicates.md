---
id: c03-t059
title: "How do joins create duplicates?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, how-do-joins-create-duplicates]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t058]
related: [c03-t060]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**How do joins create duplicates?**

## Technical Definition

Joins create duplicates when one key matches multiple rows on the other side. Check join cardinality and key uniqueness before aggregating.

## Detailed Explanation

Joins create duplicates when one key matches multiple rows on the other side. Check join cardinality and key uniqueness before aggregating. For example, consider combining customer and order data. Join conditions determine which row pairs match. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is combining customer and order data. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. Joins create duplicates when one key matches multiple rows on the other side. Check join cardinality and key uniqueness before aggregating.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to combining customer and order data.
2. **Apply the rule.** Joins create duplicates when one key matches multiple rows on the other side. Check join cardinality and key uniqueness before aggregating.
3. **Execute the operation.** Join conditions determine which row pairs match.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **How do joins create duplicates?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  R["rows: id 7 (v1, 09:00), id 7 (v2, 10:00)"] --> W["ROW_NUMBER() OVER<br/>PARTITION BY id ORDER BY updated DESC"]
  W --> F["keep rn = 1"]
  F --> O["id 7 v2 (latest)"]
```

## Real-World Example

A data engineer is combining customer and order data. Joins create duplicates when one key matches multiple rows on the other side. Check join cardinality and key uniqueness before aggregating. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** Joins create duplicates when one key matches multiple rows on the other side. Check join cardinality and key uniqueness before aggregating. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## SQL Syntax and Worked Example

**Dialect:** SQLite. The example was executed using sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables. Commands that create temporary demo tables use their own names.

```sql
SELECT c.customer_id,c.name,o.order_id FROM Customers c JOIN Orders o ON c.customer_id=o.customer_id ORDER BY c.customer_id,o.order_id;
```

## Verified Query Output

```text
1 | Asha | 101
1 | Asha | 102
2 | Ravi | 103
```

**What to observe:** Compare the returned rows with the query's predicate, join, grouping or window rule. For database-specific topics, the SQLite example demonstrates a related behavior and is not a substitute for SQL Server syntax.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: How do joins create duplicates?
> level: Basic | type: Definition | exp: Fresher

Joins create duplicates when one key matches multiple rows on the other side. Check join cardinality and key uniqueness before aggregating.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

Join conditions determine which row pairs match. Joins create duplicates when one key matches multiple rows on the other side. Check join cardinality and key uniqueness before aggregating.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating how do joins create duplicates.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- Joins create duplicates when one key matches multiple rows on the other side. Check join cardinality and key uniqueness before aggregating.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
