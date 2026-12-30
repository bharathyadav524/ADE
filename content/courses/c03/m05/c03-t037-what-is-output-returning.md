---
id: c03-t037
title: "What is OUTPUT / RETURNING?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-output-returning]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t036]
related: [c03-t038]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is OUTPUT / RETURNING?**

## Technical Definition

OUTPUT (SQL Server) and RETURNING (PostgreSQL and some others) expose rows affected by INSERT, UPDATE or DELETE without requiring a separate query.

## Detailed Explanation

OUTPUT (SQL Server) and RETURNING (PostgreSQL and some others) expose rows affected by INSERT, UPDATE or DELETE without requiring a separate query. For example, consider changing an order record. The DBMS checks constraints and applies transactional changes. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is changing an order record. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. OUTPUT (SQL Server) and RETURNING (PostgreSQL and some others) expose rows affected by INSERT, UPDATE or DELETE without requiring a separate query.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to changing an order record.
2. **Apply the rule.** OUTPUT (SQL Server) and RETURNING (PostgreSQL and some others) expose rows affected by INSERT, UPDATE or DELETE without requiring a separate query.
3. **Execute the operation.** The DBMS checks constraints and applies transactional changes.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

Concept map for **What is OUTPUT / RETURNING?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["SQL & Database Fundamentals<br/>module: Data Modification"] --> T(["What is OUTPUT / RETURNING?"])
  T --> D["What it is<br/>OUTPUT (SQL Server) and RETURNING<br/>(PostgreSQL and some others)<br/>expose rows affected by INSERT,<br/>UPDATE or DELETE without ..."]
  T --> W["Why it matters<br/>Understanding this concept helps<br/>avoid incorrect results, integrity<br/>problems and inefficient SQL."]
  D --> E["Real example<br/>A data engineer is changing an<br/>order record."]
  D --> M["Watch out<br/>Assuming SQL result rows are<br/>ordered without ORDER BY."]
```

## Real-World Example

A data engineer is changing an order record. OUTPUT (SQL Server) and RETURNING (PostgreSQL and some others) expose rows affected by INSERT, UPDATE or DELETE without requiring a separate query. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** OUTPUT (SQL Server) and RETURNING (PostgreSQL and some others) expose rows affected by INSERT, UPDATE or DELETE without requiring a separate query. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## SQL Syntax and Worked Example

**Dialect:** SQLite. The example was executed using sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables. Commands that create temporary demo tables use their own names.

```sql
INSERT INTO Customers VALUES(4,'Kiran') RETURNING customer_id,name;
```

## Verified Query Output

```text
4 | Kiran
```

**What to observe:** Compare the returned rows with the query's predicate, join, grouping or window rule. For database-specific topics, the SQLite example demonstrates a related behavior and is not a substitute for SQL Server syntax.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is OUTPUT / RETURNING?
> level: Basic | type: Definition | exp: Fresher

OUTPUT (SQL Server) and RETURNING (PostgreSQL and some others) expose rows affected by INSERT, UPDATE or DELETE without requiring a separate query.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

The DBMS checks constraints and applies transactional changes. OUTPUT (SQL Server) and RETURNING (PostgreSQL and some others) expose rows affected by INSERT, UPDATE or DELETE without requiring a separate query.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is output / returning.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- OUTPUT (SQL Server) and RETURNING (PostgreSQL and some others) expose rows affected by INSERT, UPDATE or DELETE without requiring a separate query.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
