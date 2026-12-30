---
id: c03-t090
title: "What is a materialized view?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-a-materialized-view]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t089]
related: [c03-t091]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is a materialized view?**

## Technical Definition

A materialized view stores the result of a query and must be refreshed or maintained as source data changes; support and refresh semantics vary by DBMS.

## Detailed Explanation

A materialized view stores the result of a query and must be refreshed or maintained as source data changes; support and refresh semantics vary by DBMS. For example, consider exposing a reusable database operation. The DBMS stores a query definition or executable routine. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is exposing a reusable database operation. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. A materialized view stores the result of a query and must be refreshed or maintained as source data changes; support and refresh semantics vary by DBMS.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to exposing a reusable database operation.
2. **Apply the rule.** A materialized view stores the result of a query and must be refreshed or maintained as source data changes; support and refresh semantics vary by DBMS.
3. **Execute the operation.** The DBMS stores a query definition or executable routine.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **What is a materialized view?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  APP["Application"] -->|"EXEC usp_create_order @cust, @amt"| SP["Stored procedure<br/>validation + INSERT + audit"]
  SP --> T1[("orders")]
  SP --> T2[("audit_log")]
```

## Real-World Example

A data engineer is exposing a reusable database operation. A materialized view stores the result of a query and must be refreshed or maintained as source data changes; support and refresh semantics vary by DBMS. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** A materialized view stores the result of a query and must be refreshed or maintained as source data changes; support and refresh semantics vary by DBMS. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is a materialized view?
> level: Basic | type: Definition | exp: Fresher

A materialized view stores the result of a query and must be refreshed or maintained as source data changes; support and refresh semantics vary by DBMS.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

The DBMS stores a query definition or executable routine. A materialized view stores the result of a query and must be refreshed or maintained as source data changes; support and refresh semantics vary by DBMS.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is a materialized view.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- A materialized view stores the result of a query and must be refreshed or maintained as source data changes; support and refresh semantics vary by DBMS.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
