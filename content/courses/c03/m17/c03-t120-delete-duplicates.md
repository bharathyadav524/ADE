---
id: c03-t120
title: "Delete duplicates"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, delete-duplicates]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t119]
related: [c03-t121]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**Delete duplicates**

## Technical Definition

Deleting duplicates safely means defining a deterministic survivor, identifying extra rows with ROW_NUMBER and deleting only those rows inside a transaction after verification.

## Detailed Explanation

Deleting duplicates safely means defining a deterministic survivor, identifying extra rows with ROW_NUMBER and deleting only those rows inside a transaction after verification. For example, consider solving an interview query with sample data. Define the exact expected rows, write SQL, then verify the result. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is solving an interview query with sample data. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. Deleting duplicates safely means defining a deterministic survivor, identifying extra rows with ROW_NUMBER and deleting only those rows inside a transaction after verification.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to solving an interview query with sample data.
2. **Apply the rule.** Deleting duplicates safely means defining a deterministic survivor, identifying extra rows with ROW_NUMBER and deleting only those rows inside a transaction after verification.
3. **Execute the operation.** Define the exact expected rows, write SQL, then verify the result.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **Delete duplicates** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  R["rows: id 7 (v1, 09:00), id 7 (v2, 10:00)"] --> W["ROW_NUMBER() OVER<br/>PARTITION BY id ORDER BY updated DESC"]
  W --> F["keep rn = 1"]
  F --> O["id 7 v2 (latest)"]
```

## Real-World Example

A data engineer is solving an interview query with sample data. Deleting duplicates safely means defining a deterministic survivor, identifying extra rows with ROW_NUMBER and deleting only those rows inside a transaction after verification. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** Deleting duplicates safely means defining a deterministic survivor, identifying extra rows with ROW_NUMBER and deleting only those rows inside a transaction after verification. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## SQL Syntax and Worked Example

**Dialect:** SQLite. The example was executed using sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables. Commands that create temporary demo tables use their own names.

```sql
CREATE TABLE Demo(id INTEGER PRIMARY KEY,val TEXT);
INSERT INTO Demo VALUES(1,'A'),(2,'A'),(3,'B');
DELETE FROM Demo WHERE id NOT IN (SELECT MIN(id) FROM Demo GROUP BY val);
SELECT * FROM Demo ORDER BY id;
```

## Verified Query Output

```text
1 | A
3 | B
```

**What to observe:** Compare the returned rows with the query's predicate, join, grouping or window rule. For database-specific topics, the SQLite example demonstrates a related behavior and is not a substitute for SQL Server syntax.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: Delete duplicates
> level: Basic | type: Definition | exp: Fresher

Deleting duplicates safely means defining a deterministic survivor, identifying extra rows with ROW_NUMBER and deleting only those rows inside a transaction after verification.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

Define the exact expected rows, write SQL, then verify the result. Deleting duplicates safely means defining a deterministic survivor, identifying extra rows with ROW_NUMBER and deleting only those rows inside a transaction after verification.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating delete duplicates.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- Deleting duplicates safely means defining a deterministic survivor, identifying extra rows with ROW_NUMBER and deleting only those rows inside a transaction after verification.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
