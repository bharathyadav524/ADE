---
id: c03-t034
title: "What is UPDATE?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-update]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t033]
related: [c03-t035]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is UPDATE?**

## Technical Definition

UPDATE modifies existing rows using SET expressions and an optional WHERE condition. Without WHERE, every row may be updated.

## Detailed Explanation

UPDATE modifies existing rows using SET expressions and an optional WHERE condition. Without WHERE, every row may be updated. For example, consider changing an order record. The DBMS checks constraints and applies transactional changes. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is changing an order record. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. UPDATE modifies existing rows using SET expressions and an optional WHERE condition. Without WHERE, every row may be updated.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to changing an order record.
2. **Apply the rule.** UPDATE modifies existing rows using SET expressions and an optional WHERE condition. Without WHERE, every row may be updated.
3. **Execute the operation.** The DBMS checks constraints and applies transactional changes.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

Concept map for **What is UPDATE?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["SQL & Database Fundamentals<br/>module: Data Modification"] --> T(["What is UPDATE?"])
  T --> D["What it is<br/>UPDATE modifies existing rows<br/>using SET expressions and an<br/>optional WHERE condition."]
  T --> W["Why it matters<br/>Understanding this concept helps<br/>avoid incorrect results, integrity<br/>problems and inefficient SQL."]
  D --> E["Real example<br/>A data engineer is changing an<br/>order record."]
  D --> M["Watch out<br/>Assuming SQL result rows are<br/>ordered without ORDER BY."]
```

## Real-World Example

A data engineer is changing an order record. UPDATE modifies existing rows using SET expressions and an optional WHERE condition. Without WHERE, every row may be updated. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** UPDATE modifies existing rows using SET expressions and an optional WHERE condition. Without WHERE, every row may be updated. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Syntax and Practical Example

**Dialect:** SQLite. The example was run against sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables.

```sql
UPDATE Customers SET name = 'Asha K' WHERE customer_id = 1; SELECT name FROM Customers WHERE customer_id = 1;
```

## Verified Output

```text
Asha K
```

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is UPDATE?
> level: Basic | type: Definition | exp: Fresher

UPDATE modifies existing rows using SET expressions and an optional WHERE condition. Without WHERE, every row may be updated.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

The DBMS checks constraints and applies transactional changes. UPDATE modifies existing rows using SET expressions and an optional WHERE condition. Without WHERE, every row may be updated.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is update.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- UPDATE modifies existing rows using SET expressions and an optional WHERE condition. Without WHERE, every row may be updated.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
