---
id: c03-t078
title: "What is a window frame (ROWS vs RANGE)?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-a-window-frame-rows-vs-range]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t077]
related: [c03-t079]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is a window frame (ROWS vs RANGE)?**

## Technical Definition

A window frame limits which rows contribute to a window aggregate. ROWS counts physical row positions; RANGE groups rows by ordering values or value ranges.

## Detailed Explanation

A window frame limits which rows contribute to a window aggregate. ROWS counts physical row positions; RANGE groups rows by ordering values or value ranges. For example, consider ranking sales within each department. Window functions retain detail rows while calculating over a partition. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is ranking sales within each department. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. A window frame limits which rows contribute to a window aggregate. ROWS counts physical row positions; RANGE groups rows by ordering values or value ranges.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to ranking sales within each department.
2. **Apply the rule.** A window frame limits which rows contribute to a window aggregate. ROWS counts physical row positions; RANGE groups rows by ordering values or value ranges.
3. **Execute the operation.** Window functions retain detail rows while calculating over a partition.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

Concept map for **What is a window frame (ROWS vs RANGE)?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["SQL & Database Fundamentals<br/>module: Window Functions"] --> T(["What is a window frame (ROWS<br/>vs RANGE)?"])
  T --> A["a window frame (ROWS"]
  T --> B["RANGE)"]
  T --> D["What it is<br/>A window frame limits which rows<br/>contribute to a window aggregate."]
  T --> W["Why it matters<br/>Understanding this concept helps<br/>avoid incorrect results, integrity<br/>problems and inefficient SQL."]
  D --> E["Real example<br/>A data engineer is ranking sales<br/>within each department."]
  D --> M["Watch out<br/>Assuming SQL result rows are<br/>ordered without ORDER BY."]
```

## Real-World Example

A data engineer is ranking sales within each department. A window frame limits which rows contribute to a window aggregate. ROWS counts physical row positions; RANGE groups rows by ordering values or value ranges. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** A window frame limits which rows contribute to a window aggregate. ROWS counts physical row positions; RANGE groups rows by ordering values or value ranges. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## SQL Syntax and Worked Example

**Dialect:** SQLite. The example was executed using sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables. Commands that create temporary demo tables use their own names.

```sql
SELECT order_id,amount,SUM(amount) OVER (ORDER BY order_id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running FROM Orders ORDER BY order_id;
```

## Verified Query Output

```text
101 | 200 | 200
102 | 300 | 500
103 | 150 | 650
```

**What to observe:** Compare the returned rows with the query's predicate, join, grouping or window rule. For database-specific topics, the SQLite example demonstrates a related behavior and is not a substitute for SQL Server syntax.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is a window frame (ROWS vs RANGE)?
> level: Basic | type: Definition | exp: Fresher

A window frame limits which rows contribute to a window aggregate. ROWS counts physical row positions; RANGE groups rows by ordering values or value ranges.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

Window functions retain detail rows while calculating over a partition. A window frame limits which rows contribute to a window aggregate. ROWS counts physical row positions; RANGE groups rows by ordering values or value ranges.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is a window frame (rows vs range).
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- A window frame limits which rows contribute to a window aggregate. ROWS counts physical row positions; RANGE groups rows by ordering values or value ranges.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
