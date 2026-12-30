---
id: c03-t019
title: "What is a candidate key?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-a-candidate-key]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t018]
related: [c03-t020]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is a candidate key?**

## Technical Definition

A candidate key is a minimal set of columns that can uniquely identify each row. One candidate key is selected as the primary key.

## Detailed Explanation

A candidate key is a minimal set of columns that can uniquely identify each row. One candidate key is selected as the primary key. For example, consider connecting Orders and Customers. Keys and constraints establish valid relationships. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is connecting Orders and Customers. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. A candidate key is a minimal set of columns that can uniquely identify each row. One candidate key is selected as the primary key.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to connecting Orders and Customers.
2. **Apply the rule.** A candidate key is a minimal set of columns that can uniquely identify each row. One candidate key is selected as the primary key.
3. **Execute the operation.** Keys and constraints establish valid relationships.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **What is a candidate key?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
erDiagram
  DEPARTMENT ||--o{ EMPLOYEE : employs
  DEPARTMENT { int dept_id PK string name UK }
  EMPLOYEE { int emp_id PK string email UK int dept_id FK }
```

## Real-World Example

A data engineer is connecting Orders and Customers. A candidate key is a minimal set of columns that can uniquely identify each row. One candidate key is selected as the primary key. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** A candidate key is a minimal set of columns that can uniquely identify each row. One candidate key is selected as the primary key. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## SQL Syntax and Worked Example

**Dialect:** SQLite. The example was executed using sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables. Commands that create temporary demo tables use their own names.

```sql
CREATE TABLE Test(id INTEGER PRIMARY KEY,email TEXT UNIQUE NOT NULL);
INSERT INTO Test VALUES(1,'a@example.com');
SELECT * FROM Test;
```

## Verified Query Output

```text
1 | a@example.com
```

**What to observe:** Compare the returned rows with the query's predicate, join, grouping or window rule. For database-specific topics, the SQLite example demonstrates a related behavior and is not a substitute for SQL Server syntax.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is a candidate key?
> level: Basic | type: Definition | exp: Fresher

A candidate key is a minimal set of columns that can uniquely identify each row. One candidate key is selected as the primary key.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

Keys and constraints establish valid relationships. A candidate key is a minimal set of columns that can uniquely identify each row. One candidate key is selected as the primary key.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is a candidate key.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- A candidate key is a minimal set of columns that can uniquely identify each row. One candidate key is selected as the primary key.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
