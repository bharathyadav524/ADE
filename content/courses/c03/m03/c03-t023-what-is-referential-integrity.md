---
id: c03-t023
title: "What is referential integrity?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-referential-integrity]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t022]
related: [c03-t024]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is referential integrity?**

## Technical Definition

Referential integrity ensures that relationships between tables remain valid, commonly through foreign-key constraints and defined actions on parent updates or deletes.

## Detailed Explanation

Referential integrity ensures that relationships between tables remain valid, commonly through foreign-key constraints and defined actions on parent updates or deletes. For example, consider connecting Orders and Customers. Keys and constraints establish valid relationships. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is connecting Orders and Customers. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. Referential integrity ensures that relationships between tables remain valid, commonly through foreign-key constraints and defined actions on parent updates or deletes.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to connecting Orders and Customers.
2. **Apply the rule.** Referential integrity ensures that relationships between tables remain valid, commonly through foreign-key constraints and defined actions on parent updates or deletes.
3. **Execute the operation.** Keys and constraints establish valid relationships.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **What is referential integrity?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
erDiagram
  DEPARTMENT ||--o{ EMPLOYEE : employs
  DEPARTMENT { int dept_id PK string name UK }
  EMPLOYEE { int emp_id PK string email UK int dept_id FK }
```

## Real-World Example

A data engineer is connecting Orders and Customers. Referential integrity ensures that relationships between tables remain valid, commonly through foreign-key constraints and defined actions on parent updates or deletes. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** Referential integrity ensures that relationships between tables remain valid, commonly through foreign-key constraints and defined actions on parent updates or deletes. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## SQL Syntax and Worked Example

**Dialect:** SQLite. The example was executed using sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables. Commands that create temporary demo tables use their own names.

```sql
PRAGMA foreign_keys=ON;
CREATE TABLE Parent(id INTEGER PRIMARY KEY);
CREATE TABLE Child(id INTEGER PRIMARY KEY,parent_id INTEGER REFERENCES Parent(id));
INSERT INTO Parent VALUES(1);
INSERT INTO Child VALUES(10,1);
SELECT * FROM Child;
```

## Verified Query Output

```text
10 | 1
```

**What to observe:** Compare the returned rows with the query's predicate, join, grouping or window rule. For database-specific topics, the SQLite example demonstrates a related behavior and is not a substitute for SQL Server syntax.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is referential integrity?
> level: Basic | type: Definition | exp: Fresher

Referential integrity ensures that relationships between tables remain valid, commonly through foreign-key constraints and defined actions on parent updates or deletes.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

Keys and constraints establish valid relationships. Referential integrity ensures that relationships between tables remain valid, commonly through foreign-key constraints and defined actions on parent updates or deletes.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is referential integrity.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- Referential integrity ensures that relationships between tables remain valid, commonly through foreign-key constraints and defined actions on parent updates or deletes.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
