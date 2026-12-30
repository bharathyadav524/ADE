---
id: c03-t014
title: "What is CHECK?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-check]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t013]
related: [c03-t015]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is CHECK?**

## Technical Definition

CHECK is a constraint that validates a Boolean condition on inserted or updated rows; in SQL, UNKNOWN conditions may pass, so pair it with NOT NULL where needed.

## Detailed Explanation

CHECK is a constraint that validates a Boolean condition on inserted or updated rows; in SQL, UNKNOWN conditions may pass, so pair it with NOT NULL where needed. For example, consider defining a Tickets table. The DBMS validates types and constraints when storing rows. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is defining a Tickets table. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. CHECK is a constraint that validates a Boolean condition on inserted or updated rows; in SQL, UNKNOWN conditions may pass, so pair it with NOT NULL where needed.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to defining a Tickets table.
2. **Apply the rule.** CHECK is a constraint that validates a Boolean condition on inserted or updated rows; in SQL, UNKNOWN conditions may pass, so pair it with NOT NULL where needed.
3. **Execute the operation.** The DBMS validates types and constraints when storing rows.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

Concept map for **What is CHECK?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["SQL & Database Fundamentals<br/>module: Data Types & Tables"] --> T(["What is CHECK?"])
  T --> D["What it is<br/>CHECK is a constraint that<br/>validates a Boolean condition on<br/>inserted or updated rows, in SQL,<br/>UNKNOWN conditions may ..."]
  T --> W["Why it matters<br/>Understanding this concept helps<br/>avoid incorrect results, integrity<br/>problems and inefficient SQL."]
  D --> E["Real example<br/>A data engineer is defining a<br/>Tickets table."]
  D --> M["Watch out<br/>Assuming SQL result rows are<br/>ordered without ORDER BY."]
```

## Real-World Example

A data engineer is defining a Tickets table. CHECK is a constraint that validates a Boolean condition on inserted or updated rows; in SQL, UNKNOWN conditions may pass, so pair it with NOT NULL where needed. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** CHECK is a constraint that validates a Boolean condition on inserted or updated rows; in SQL, UNKNOWN conditions may pass, so pair it with NOT NULL where needed. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## SQL Syntax and Worked Example

**Dialect:** SQLite. The example was executed using sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables. Commands that create temporary demo tables use their own names.

```sql
CREATE TABLE Test(amount INTEGER CHECK(amount>=0));
INSERT INTO Test VALUES(5);
SELECT * FROM Test;
```

## Verified Query Output

```text
5
```

**What to observe:** Compare the returned rows with the query's predicate, join, grouping or window rule. For database-specific topics, the SQLite example demonstrates a related behavior and is not a substitute for SQL Server syntax.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is CHECK?
> level: Basic | type: Definition | exp: Fresher

CHECK is a constraint that validates a Boolean condition on inserted or updated rows; in SQL, UNKNOWN conditions may pass, so pair it with NOT NULL where needed.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

The DBMS validates types and constraints when storing rows. CHECK is a constraint that validates a Boolean condition on inserted or updated rows; in SQL, UNKNOWN conditions may pass, so pair it with NOT NULL where needed.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is check.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- CHECK is a constraint that validates a Boolean condition on inserted or updated rows; in SQL, UNKNOWN conditions may pass, so pair it with NOT NULL where needed.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
