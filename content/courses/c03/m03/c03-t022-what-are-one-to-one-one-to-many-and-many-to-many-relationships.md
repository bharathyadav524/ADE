---
id: c03-t022
title: "What are one-to-one, one-to-many and many-to-many relationships?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-are-one-to-one-one-to-many-and-many-to-many-relationships]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t021]
related: [c03-t023]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What are one-to-one, one-to-many and many-to-many relationships?**

## Technical Definition

One-to-one, one-to-many and many-to-many describe relationship cardinality. Many-to-many is usually implemented using a junction table containing foreign keys.

## Detailed Explanation

One-to-one, one-to-many and many-to-many describe relationship cardinality. Many-to-many is usually implemented using a junction table containing foreign keys. For example, consider connecting Orders and Customers. Keys and constraints establish valid relationships. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is connecting Orders and Customers. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. One-to-one, one-to-many and many-to-many describe relationship cardinality. Many-to-many is usually implemented using a junction table containing foreign keys.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to connecting Orders and Customers.
2. **Apply the rule.** One-to-one, one-to-many and many-to-many describe relationship cardinality. Many-to-many is usually implemented using a junction table containing foreign keys.
3. **Execute the operation.** Keys and constraints establish valid relationships.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

Concept map for **What are one-to-one, one-to-many and many-to-many relationships?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["SQL & Database Fundamentals<br/>module: Keys & Relationships"] --> T(["What are one-to-one,<br/>one-to-many and many-to-many<br/>relationships?"])
  T --> D["What it is<br/>One-to-one, one-to-many and<br/>many-to-many describe relationship<br/>cardinality."]
  T --> W["Why it matters<br/>Understanding this concept helps<br/>avoid incorrect results, integrity<br/>problems and inefficient SQL."]
  D --> E["Real example<br/>A data engineer is connecting<br/>Orders and Customers."]
  D --> M["Watch out<br/>Assuming SQL result rows are<br/>ordered without ORDER BY."]
```

## Real-World Example

A data engineer is connecting Orders and Customers. One-to-one, one-to-many and many-to-many describe relationship cardinality. Many-to-many is usually implemented using a junction table containing foreign keys. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** One-to-one, one-to-many and many-to-many describe relationship cardinality. Many-to-many is usually implemented using a junction table containing foreign keys. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What are one-to-one, one-to-many and many-to-many relationships?
> level: Basic | type: Definition | exp: Fresher

One-to-one, one-to-many and many-to-many describe relationship cardinality. Many-to-many is usually implemented using a junction table containing foreign keys.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

Keys and constraints establish valid relationships. One-to-one, one-to-many and many-to-many describe relationship cardinality. Many-to-many is usually implemented using a junction table containing foreign keys.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what are one-to-one, one-to-many and many-to-many relationships.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- One-to-one, one-to-many and many-to-many describe relationship cardinality. Many-to-many is usually implemented using a junction table containing foreign keys.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
