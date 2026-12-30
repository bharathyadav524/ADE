---
id: c03-t118
title: "Find second highest salary"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, find-second-highest-salary]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t117]
related: [c03-t119]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**Find second highest salary**

## Technical Definition

Finding the second-highest salary requires ranking distinct salary values, commonly with DENSE_RANK or a subquery. Decide whether duplicates count as the same rank.

## Detailed Explanation

Finding the second-highest salary requires ranking distinct salary values, commonly with DENSE_RANK or a subquery. Decide whether duplicates count as the same rank. For example, consider solving an interview query with sample data. Define the exact expected rows, write SQL, then verify the result. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is solving an interview query with sample data. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. Finding the second-highest salary requires ranking distinct salary values, commonly with DENSE_RANK or a subquery. Decide whether duplicates count as the same rank.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to solving an interview query with sample data.
2. **Apply the rule.** Finding the second-highest salary requires ranking distinct salary values, commonly with DENSE_RANK or a subquery. Decide whether duplicates count as the same rank.
3. **Execute the operation.** Define the exact expected rows, write SQL, then verify the result.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

Concept map for **Find second highest salary**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["SQL & Database Fundamentals<br/>module: SQL Practice & Interview Scenarios"] --> T(["Find second highest salary"])
  T --> D["What it is<br/>Finding the second-highest salary<br/>requires ranking distinct salary<br/>values, commonly with DENSE_RANK<br/>or a subquery."]
  T --> W["Why it matters<br/>Understanding this concept helps<br/>avoid incorrect results, integrity<br/>problems and inefficient SQL."]
  D --> E["Real example<br/>A data engineer is solving an<br/>interview query with sample data."]
  D --> M["Watch out<br/>Assuming SQL result rows are<br/>ordered without ORDER BY."]
```

## Real-World Example

A data engineer is solving an interview query with sample data. Finding the second-highest salary requires ranking distinct salary values, commonly with DENSE_RANK or a subquery. Decide whether duplicates count as the same rank. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** Finding the second-highest salary requires ranking distinct salary values, commonly with DENSE_RANK or a subquery. Decide whether duplicates count as the same rank. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Syntax and Practical Example

**Dialect:** SQLite. The example was run against sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables.

```sql
WITH ranked AS (SELECT amount, DENSE_RANK() OVER (ORDER BY amount DESC) AS rnk FROM Orders) SELECT DISTINCT amount FROM ranked WHERE rnk = 2;
```

## Verified Output

```text
200
```

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: Find second highest salary
> level: Basic | type: Definition | exp: Fresher

Finding the second-highest salary requires ranking distinct salary values, commonly with DENSE_RANK or a subquery. Decide whether duplicates count as the same rank.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

Define the exact expected rows, write SQL, then verify the result. Finding the second-highest salary requires ranking distinct salary values, commonly with DENSE_RANK or a subquery. Decide whether duplicates count as the same rank.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating find second highest salary.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- Finding the second-highest salary requires ranking distinct salary values, commonly with DENSE_RANK or a subquery. Decide whether duplicates count as the same rank.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
