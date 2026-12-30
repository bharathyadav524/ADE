---
id: c03-t083
title: "What is 1NF?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-1nf]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t082]
related: [c03-t084]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is 1NF?**

## Technical Definition

First normal form (1NF) requires atomic column values under the relational model and no repeating groups; each row-column intersection contains one value from its domain.

## Detailed Explanation

First normal form (1NF) requires atomic column values under the relational model and no repeating groups; each row-column intersection contains one value from its domain. For example, consider designing customer and order tables. Dependencies, keys and relationships guide schema structure. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is designing customer and order tables. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. First normal form (1NF) requires atomic column values under the relational model and no repeating groups; each row-column intersection contains one value from its domain.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to designing customer and order tables.
2. **Apply the rule.** First normal form (1NF) requires atomic column values under the relational model and no repeating groups; each row-column intersection contains one value from its domain.
3. **Execute the operation.** Dependencies, keys and relationships guide schema structure.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **What is 1NF?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  U["Unnormalized<br/>order: id, customer, phone, items 'pen,ink'"] --> N1["1NF<br/>atomic values, one item per row"]
  N1 --> N2["2NF<br/>no partial dependency on composite key"]
  N2 --> N3["3NF<br/>no transitive dependency<br/>customer phone moves to customers"]
```

## Real-World Example

A data engineer is designing customer and order tables. First normal form (1NF) requires atomic column values under the relational model and no repeating groups; each row-column intersection contains one value from its domain. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** First normal form (1NF) requires atomic column values under the relational model and no repeating groups; each row-column intersection contains one value from its domain. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is 1NF?
> level: Basic | type: Definition | exp: Fresher

First normal form (1NF) requires atomic column values under the relational model and no repeating groups; each row-column intersection contains one value from its domain.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

Dependencies, keys and relationships guide schema structure. First normal form (1NF) requires atomic column values under the relational model and no repeating groups; each row-column intersection contains one value from its domain.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is 1nf.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- First normal form (1NF) requires atomic column values under the relational model and no repeating groups; each row-column intersection contains one value from its domain.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
