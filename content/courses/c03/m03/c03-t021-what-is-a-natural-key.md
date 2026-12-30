---
id: c03-t021
title: "What is a natural key?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-a-natural-key]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t020]
related: [c03-t022]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is a natural key?**

## Technical Definition

A natural key is a business attribute or combination of attributes that uniquely identifies a record, such as a stable externally assigned product code.

## Detailed Explanation

A natural key is a business attribute or combination of attributes that uniquely identifies a record, such as a stable externally assigned product code. For example, consider connecting Orders and Customers. Keys and constraints establish valid relationships. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is connecting Orders and Customers. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. A natural key is a business attribute or combination of attributes that uniquely identifies a record, such as a stable externally assigned product code.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to connecting Orders and Customers.
2. **Apply the rule.** A natural key is a business attribute or combination of attributes that uniquely identifies a record, such as a stable externally assigned product code.
3. **Execute the operation.** Keys and constraints establish valid relationships.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **What is a natural key?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["source customer_code 'C-042'"] --> DIM["DIM_CUSTOMER<br/>customer_sk 9001 (surrogate)<br/>customer_code C-042 (business key)"]
  DIM --> F["FACT uses customer_sk 9001"]
```

## Real-World Example

A data engineer is connecting Orders and Customers. A natural key is a business attribute or combination of attributes that uniquely identifies a record, such as a stable externally assigned product code. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** A natural key is a business attribute or combination of attributes that uniquely identifies a record, such as a stable externally assigned product code. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## SQL Syntax and Worked Example

**Dialect:** SQLite. The example was executed using sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables. Commands that create temporary demo tables use their own names.

```sql
CREATE TABLE Test(code TEXT PRIMARY KEY,price INTEGER);
INSERT INTO Test VALUES('SKU-1',50);
SELECT * FROM Test;
```

## Verified Query Output

```text
SKU-1 | 50
```

**What to observe:** Compare the returned rows with the query's predicate, join, grouping or window rule. For database-specific topics, the SQLite example demonstrates a related behavior and is not a substitute for SQL Server syntax.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is a natural key?
> level: Basic | type: Definition | exp: Fresher

A natural key is a business attribute or combination of attributes that uniquely identifies a record, such as a stable externally assigned product code.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

Keys and constraints establish valid relationships. A natural key is a business attribute or combination of attributes that uniquely identifies a record, such as a stable externally assigned product code.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is a natural key.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- A natural key is a business attribute or combination of attributes that uniquely identifies a record, such as a stable externally assigned product code.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
