---
id: c03-t011
title: "What are constraints?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-are-constraints]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t010]
related: [c03-t012]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What are constraints?**

## Technical Definition

Constraints are database-enforced rules that protect data integrity, including PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK and NOT NULL.

## Detailed Explanation

Constraints are database-enforced rules that protect data integrity, including PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK and NOT NULL. For example, consider defining a Tickets table. The DBMS validates types and constraints when storing rows. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is defining a Tickets table. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. Constraints are database-enforced rules that protect data integrity, including PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK and NOT NULL.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to defining a Tickets table.
2. **Apply the rule.** Constraints are database-enforced rules that protect data integrity, including PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK and NOT NULL.
3. **Execute the operation.** The DBMS validates types and constraints when storing rows.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **What are constraints?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
erDiagram
  DEPARTMENT ||--o{ EMPLOYEE : employs
  DEPARTMENT { int dept_id PK string name UK }
  EMPLOYEE { int emp_id PK string email UK int dept_id FK }
```

## Real-World Example

A data engineer is defining a Tickets table. Constraints are database-enforced rules that protect data integrity, including PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK and NOT NULL. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** Constraints are database-enforced rules that protect data integrity, including PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK and NOT NULL. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## SQL Syntax and Worked Example

**Dialect:** SQLite. The example was executed using sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables. Commands that create temporary demo tables use their own names.

```sql
CREATE TABLE Test(id INTEGER PRIMARY KEY, amount INTEGER CHECK(amount>=0));
INSERT INTO Test VALUES(1,10);
SELECT * FROM Test;
```

## Verified Query Output

```text
1 | 10
```

**What to observe:** Compare the returned rows with the query's predicate, join, grouping or window rule. For database-specific topics, the SQLite example demonstrates a related behavior and is not a substitute for SQL Server syntax.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What are constraints?
> level: Basic | type: Definition | exp: Fresher

Constraints are database-enforced rules that protect data integrity, including PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK and NOT NULL.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

The DBMS validates types and constraints when storing rows. Constraints are database-enforced rules that protect data integrity, including PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK and NOT NULL.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what are constraints.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- Constraints are database-enforced rules that protect data integrity, including PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK and NOT NULL.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
