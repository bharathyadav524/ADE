---
id: c03-t029
title: "What is DISTINCT?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-distinct]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t028]
related: [c03-t030]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is DISTINCT?**

## Technical Definition

DISTINCT removes duplicate result rows based on all selected expressions; it does not guarantee a particular output order.

## Detailed Explanation

DISTINCT removes duplicate result rows based on all selected expressions; it does not guarantee a particular output order. For example, consider finding matching records. SQL evaluates predicates and returns qualifying rows. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is finding matching records. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. DISTINCT removes duplicate result rows based on all selected expressions; it does not guarantee a particular output order.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to finding matching records.
2. **Apply the rule.** DISTINCT removes duplicate result rows based on all selected expressions; it does not guarantee a particular output order.
3. **Execute the operation.** SQL evaluates predicates and returns qualifying rows.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

Concept map for **What is DISTINCT?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["SQL & Database Fundamentals<br/>module: Retrieving Data"] --> T(["What is DISTINCT?"])
  T --> D["What it is<br/>DISTINCT removes duplicate result<br/>rows based on all selected<br/>expressions, it does not guarantee<br/>a particular output ..."]
  T --> W["Why it matters<br/>Understanding this concept helps<br/>avoid incorrect results, integrity<br/>problems and inefficient SQL."]
  D --> E["Real example<br/>A data engineer is finding<br/>matching records."]
  D --> M["Watch out<br/>Assuming SQL result rows are<br/>ordered without ORDER BY."]
```

## Real-World Example

A data engineer is finding matching records. DISTINCT removes duplicate result rows based on all selected expressions; it does not guarantee a particular output order. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** DISTINCT removes duplicate result rows based on all selected expressions; it does not guarantee a particular output order. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Syntax and Practical Example

**Dialect:** SQLite. The example was run against sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables.

```sql
SELECT DISTINCT customer_id FROM Orders ORDER BY customer_id;
```

## Verified Output

```text
1
2
```

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is DISTINCT?
> level: Basic | type: Definition | exp: Fresher

DISTINCT removes duplicate result rows based on all selected expressions; it does not guarantee a particular output order.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

SQL evaluates predicates and returns qualifying rows. DISTINCT removes duplicate result rows based on all selected expressions; it does not guarantee a particular output order.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is distinct.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- DISTINCT removes duplicate result rows based on all selected expressions; it does not guarantee a particular output order.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
