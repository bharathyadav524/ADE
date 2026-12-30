---
id: c03-t050
title: "What are GROUPING SETS, ROLLUP, CUBE?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-are-grouping-sets-rollup-cube]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t049]
related: [c03-t051]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What are GROUPING SETS, ROLLUP, CUBE?**

## Technical Definition

GROUPING SETS produces multiple aggregation levels in one query; ROLLUP generates hierarchical subtotals, and CUBE generates all combinations of grouping dimensions.

## Detailed Explanation

GROUPING SETS produces multiple aggregation levels in one query; ROLLUP generates hierarchical subtotals, and CUBE generates all combinations of grouping dimensions. For example, consider summarizing sales by city. The engine groups rows and computes aggregate values. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is summarizing sales by city. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. GROUPING SETS produces multiple aggregation levels in one query; ROLLUP generates hierarchical subtotals, and CUBE generates all combinations of grouping dimensions.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to summarizing sales by city.
2. **Apply the rule.** GROUPING SETS produces multiple aggregation levels in one query; ROLLUP generates hierarchical subtotals, and CUBE generates all combinations of grouping dimensions.
3. **Execute the operation.** The engine groups rows and computes aggregate values.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

Concept map for **What are GROUPING SETS, ROLLUP, CUBE?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["SQL & Database Fundamentals<br/>module: Aggregation"] --> T(["What are GROUPING SETS,<br/>ROLLUP, CUBE?"])
  T --> D["What it is<br/>GROUPING SETS produces multiple<br/>aggregation levels in one query,<br/>ROLLUP generates hierarchical<br/>subtotals, and CUBE ..."]
  T --> W["Why it matters<br/>Understanding this concept helps<br/>avoid incorrect results, integrity<br/>problems and inefficient SQL."]
  D --> E["Real example<br/>A data engineer is summarizing<br/>sales by city."]
  D --> M["Watch out<br/>Assuming SQL result rows are<br/>ordered without ORDER BY."]
```

## Real-World Example

A data engineer is summarizing sales by city. GROUPING SETS produces multiple aggregation levels in one query; ROLLUP generates hierarchical subtotals, and CUBE generates all combinations of grouping dimensions. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** GROUPING SETS produces multiple aggregation levels in one query; ROLLUP generates hierarchical subtotals, and CUBE generates all combinations of grouping dimensions. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What are GROUPING SETS, ROLLUP, CUBE?
> level: Basic | type: Definition | exp: Fresher

GROUPING SETS produces multiple aggregation levels in one query; ROLLUP generates hierarchical subtotals, and CUBE generates all combinations of grouping dimensions.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

The engine groups rows and computes aggregate values. GROUPING SETS produces multiple aggregation levels in one query; ROLLUP generates hierarchical subtotals, and CUBE generates all combinations of grouping dimensions.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what are grouping sets, rollup, cube.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- GROUPING SETS produces multiple aggregation levels in one query; ROLLUP generates hierarchical subtotals, and CUBE generates all combinations of grouping dimensions.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
