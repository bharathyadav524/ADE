---
id: c03-t104
title: "What are statistics?"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-are-statistics]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t103]
related: [c03-t105]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What are statistics?**

## Technical Definition

Database statistics summarize data distributions and cardinality to help the optimizer estimate row counts and choose plans.

## Detailed Explanation

Database statistics summarize data distributions and cardinality to help the optimizer estimate row counts and choose plans. For example, consider speeding up ticket lookups. The optimizer considers access paths, indexes and row estimates. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is speeding up ticket lookups. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. Database statistics summarize data distributions and cardinality to help the optimizer estimate row counts and choose plans.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to speeding up ticket lookups.
2. **Apply the rule.** Database statistics summarize data distributions and cardinality to help the optimizer estimate row counts and choose plans.
3. **Execute the operation.** The optimizer considers access paths, indexes and row estimates.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

Concept map for **What are statistics?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["SQL & Database Fundamentals<br/>module: Indexes & Performance"] --> T(["What are statistics?"])
  T --> D["What it is<br/>Database statistics summarize data<br/>distributions and cardinality to<br/>help the optimizer estimate row<br/>counts and choose ..."]
  T --> W["Why it matters<br/>Understanding this concept helps<br/>avoid incorrect results, integrity<br/>problems and inefficient SQL."]
  D --> E["Real example<br/>A data engineer is speeding up<br/>ticket lookups."]
  D --> M["Watch out<br/>Assuming SQL result rows are<br/>ordered without ORDER BY."]
```

## Real-World Example

A data engineer is speeding up ticket lookups. Database statistics summarize data distributions and cardinality to help the optimizer estimate row counts and choose plans. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** Database statistics summarize data distributions and cardinality to help the optimizer estimate row counts and choose plans. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What are statistics?
> level: Basic | type: Definition | exp: Fresher

Database statistics summarize data distributions and cardinality to help the optimizer estimate row counts and choose plans.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

The optimizer considers access paths, indexes and row estimates. Database statistics summarize data distributions and cardinality to help the optimizer estimate row counts and choose plans.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what are statistics.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- Database statistics summarize data distributions and cardinality to help the optimizer estimate row counts and choose plans.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
