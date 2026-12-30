---
id: c03-t123
title: "Gaps and islands"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, gaps-and-islands]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t122]
related: [c03-t124]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**Gaps and islands**

## Technical Definition

Gaps and islands problems identify consecutive sequences or missing intervals, often using ROW_NUMBER and a stable grouping key derived from the ordered values.

## Detailed Explanation

Gaps and islands problems identify consecutive sequences or missing intervals, often using ROW_NUMBER and a stable grouping key derived from the ordered values. For example, consider solving an interview query with sample data. Define the exact expected rows, write SQL, then verify the result. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is solving an interview query with sample data. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. Gaps and islands problems identify consecutive sequences or missing intervals, often using ROW_NUMBER and a stable grouping key derived from the ordered values.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to solving an interview query with sample data.
2. **Apply the rule.** Gaps and islands problems identify consecutive sequences or missing intervals, often using ROW_NUMBER and a stable grouping key derived from the ordered values.
3. **Execute the operation.** Define the exact expected rows, write SQL, then verify the result.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

Concept map for **Gaps and islands**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["SQL & Database Fundamentals<br/>module: SQL Practice & Interview Scenarios"] --> T(["Gaps and islands"])
  T --> D["What it is<br/>Gaps and islands problems identify<br/>consecutive sequences or missing<br/>intervals, often using ROW_NUMBER<br/>and a stable ..."]
  T --> W["Why it matters<br/>Understanding this concept helps<br/>avoid incorrect results, integrity<br/>problems and inefficient SQL."]
  D --> E["Real example<br/>A data engineer is solving an<br/>interview query with sample data."]
  D --> M["Watch out<br/>Assuming SQL result rows are<br/>ordered without ORDER BY."]
```

## Real-World Example

A data engineer is solving an interview query with sample data. Gaps and islands problems identify consecutive sequences or missing intervals, often using ROW_NUMBER and a stable grouping key derived from the ordered values. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** Gaps and islands problems identify consecutive sequences or missing intervals, often using ROW_NUMBER and a stable grouping key derived from the ordered values. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## SQL Syntax and Worked Example

**Dialect:** SQLite. The example was executed using sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables. Commands that create temporary demo tables use their own names.

```sql
WITH nums(n) AS (VALUES(1),(2),(4),(5),(6)) SELECT n,n-ROW_NUMBER() OVER (ORDER BY n) AS island_key FROM nums;
```

## Verified Query Output

```text
1 | 0
2 | 0
4 | 1
5 | 1
6 | 1
```

**What to observe:** Compare the returned rows with the query's predicate, join, grouping or window rule. For database-specific topics, the SQLite example demonstrates a related behavior and is not a substitute for SQL Server syntax.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: Gaps and islands
> level: Basic | type: Definition | exp: Fresher

Gaps and islands problems identify consecutive sequences or missing intervals, often using ROW_NUMBER and a stable grouping key derived from the ordered values.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

Define the exact expected rows, write SQL, then verify the result. Gaps and islands problems identify consecutive sequences or missing intervals, often using ROW_NUMBER and a stable grouping key derived from the ordered values.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating gaps and islands.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- Gaps and islands problems identify consecutive sequences or missing intervals, often using ROW_NUMBER and a stable grouping key derived from the ordered values.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
