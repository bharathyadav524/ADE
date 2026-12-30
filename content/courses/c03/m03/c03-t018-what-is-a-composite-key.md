---
id: c03-t018
title: "What is a composite key?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-a-composite-key]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t017]
related: [c03-t019]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is a composite key?**

## Technical Definition

A composite key is a key made from two or more columns whose combined values identify a row, such as (order_id, line_number).

## Detailed Explanation

A composite key is a key made from two or more columns whose combined values identify a row, such as (order_id, line_number). For example, consider connecting Orders and Customers. Keys and constraints establish valid relationships. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is connecting Orders and Customers. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. A composite key is a key made from two or more columns whose combined values identify a row, such as (order_id, line_number).

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to connecting Orders and Customers.
2. **Apply the rule.** A composite key is a key made from two or more columns whose combined values identify a row, such as (order_id, line_number).
3. **Execute the operation.** Keys and constraints establish valid relationships.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

Concept map for **What is a composite key?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["SQL & Database Fundamentals<br/>module: Keys & Relationships"] --> T(["What is a composite key?"])
  T --> D["What it is<br/>A composite key is a key made from<br/>two or more columns whose combined<br/>values identify a row, such as<br/>(order_id ..."]
  T --> W["Why it matters<br/>Understanding this concept helps<br/>avoid incorrect results, integrity<br/>problems and inefficient SQL."]
  D --> E["Real example<br/>A data engineer is connecting<br/>Orders and Customers."]
  D --> M["Watch out<br/>Assuming SQL result rows are<br/>ordered without ORDER BY."]
```

## Real-World Example

A data engineer is connecting Orders and Customers. A composite key is a key made from two or more columns whose combined values identify a row, such as (order_id, line_number). The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** A composite key is a key made from two or more columns whose combined values identify a row, such as (order_id, line_number). Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## SQL Syntax and Worked Example

**Dialect:** SQLite. The example was executed using sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables. Commands that create temporary demo tables use their own names.

```sql
CREATE TABLE Lines(order_id INTEGER,line_no INTEGER,PRIMARY KEY(order_id,line_no));
INSERT INTO Lines VALUES(101,1);
SELECT * FROM Lines;
```

## Verified Query Output

```text
101 | 1
```

**What to observe:** Compare the returned rows with the query's predicate, join, grouping or window rule. For database-specific topics, the SQLite example demonstrates a related behavior and is not a substitute for SQL Server syntax.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is a composite key?
> level: Basic | type: Definition | exp: Fresher

A composite key is a key made from two or more columns whose combined values identify a row, such as (order_id, line_number).

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

Keys and constraints establish valid relationships. A composite key is a key made from two or more columns whose combined values identify a row, such as (order_id, line_number).

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is a composite key.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- A composite key is a key made from two or more columns whose combined values identify a row, such as (order_id, line_number).
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
