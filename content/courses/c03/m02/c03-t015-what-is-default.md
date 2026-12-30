---
id: c03-t015
title: "What is DEFAULT?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-default]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t014]
related: [c03-t016]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is DEFAULT?**

## Technical Definition

DEFAULT supplies a value when an INSERT omits a column or explicitly requests DEFAULT. It does not generally replace an explicitly supplied NULL.

## Detailed Explanation

DEFAULT supplies a value when an INSERT omits a column or explicitly requests DEFAULT. It does not generally replace an explicitly supplied NULL. For example, consider defining a Tickets table. The DBMS validates types and constraints when storing rows. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is defining a Tickets table. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. DEFAULT supplies a value when an INSERT omits a column or explicitly requests DEFAULT. It does not generally replace an explicitly supplied NULL.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to defining a Tickets table.
2. **Apply the rule.** DEFAULT supplies a value when an INSERT omits a column or explicitly requests DEFAULT. It does not generally replace an explicitly supplied NULL.
3. **Execute the operation.** The DBMS validates types and constraints when storing rows.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

Concept map for **What is DEFAULT?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["SQL & Database Fundamentals<br/>module: Data Types & Tables"] --> T(["What is DEFAULT?"])
  T --> D["What it is<br/>DEFAULT supplies a value when an<br/>INSERT omits a column or<br/>explicitly requests DEFAULT."]
  T --> W["Why it matters<br/>Understanding this concept helps<br/>avoid incorrect results, integrity<br/>problems and inefficient SQL."]
  D --> E["Real example<br/>A data engineer is defining a<br/>Tickets table."]
  D --> M["Watch out<br/>Assuming SQL result rows are<br/>ordered without ORDER BY."]
```

## Real-World Example

A data engineer is defining a Tickets table. DEFAULT supplies a value when an INSERT omits a column or explicitly requests DEFAULT. It does not generally replace an explicitly supplied NULL. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** DEFAULT supplies a value when an INSERT omits a column or explicitly requests DEFAULT. It does not generally replace an explicitly supplied NULL. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## SQL Syntax and Worked Example

**Dialect:** SQLite. The example was executed using sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables. Commands that create temporary demo tables use their own names.

```sql
CREATE TABLE Test(status TEXT DEFAULT 'Open');
INSERT INTO Test DEFAULT VALUES;
SELECT * FROM Test;
```

## Verified Query Output

```text
Open
```

**What to observe:** Compare the returned rows with the query's predicate, join, grouping or window rule. For database-specific topics, the SQLite example demonstrates a related behavior and is not a substitute for SQL Server syntax.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is DEFAULT?
> level: Basic | type: Definition | exp: Fresher

DEFAULT supplies a value when an INSERT omits a column or explicitly requests DEFAULT. It does not generally replace an explicitly supplied NULL.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

The DBMS validates types and constraints when storing rows. DEFAULT supplies a value when an INSERT omits a column or explicitly requests DEFAULT. It does not generally replace an explicitly supplied NULL.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is default.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- DEFAULT supplies a value when an INSERT omits a column or explicitly requests DEFAULT. It does not generally replace an explicitly supplied NULL.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
