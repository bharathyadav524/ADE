---
id: c03-t122
title: "Running totals"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, running-totals]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t121]
related: [c03-t123]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**Running totals**

## Technical Definition

Running totals use SUM over an ordered window frame to accumulate values while retaining individual rows.

## Detailed Explanation

Running totals use SUM over an ordered window frame to accumulate values while retaining individual rows. For example, consider solving an interview query with sample data. Define the exact expected rows, write SQL, then verify the result. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is solving an interview query with sample data. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. Running totals use SUM over an ordered window frame to accumulate values while retaining individual rows.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to solving an interview query with sample data.
2. **Apply the rule.** Running totals use SUM over an ordered window frame to accumulate values while retaining individual rows.
3. **Execute the operation.** Define the exact expected rows, write SQL, then verify the result.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **Running totals** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  subgraph P1["PARTITION customer A (ORDER BY date)"]
    a1["Jan 10 -> rn 1, running 10"]
    a2["Feb 20 -> rn 2, running 30"]
  end
  subgraph P2["PARTITION customer B"]
    b1["Jan 5 -> rn 1, running 5"]
  end
  NOTE["Window functions keep every row<br/>GROUP BY would collapse them"] -.-> P1
```

## Real-World Example

A data engineer is solving an interview query with sample data. Running totals use SUM over an ordered window frame to accumulate values while retaining individual rows. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** Running totals use SUM over an ordered window frame to accumulate values while retaining individual rows. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: Running totals
> level: Basic | type: Definition | exp: Fresher

Running totals use SUM over an ordered window frame to accumulate values while retaining individual rows.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

Define the exact expected rows, write SQL, then verify the result. Running totals use SUM over an ordered window frame to accumulate values while retaining individual rows.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating running totals.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- Running totals use SUM over an ordered window frame to accumulate values while retaining individual rows.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
