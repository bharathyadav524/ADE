---
id: c03-t094
title: "Procedure vs function?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, procedure-vs-function]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t093]
related: [c03-t095]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**Procedure vs function?**

## Technical Definition

Procedures are generally invoked to perform operations, while functions return values usable in expressions; exact restrictions and syntax depend on the DBMS.

## Detailed Explanation

Procedures are generally invoked to perform operations, while functions return values usable in expressions; exact restrictions and syntax depend on the DBMS. For example, consider exposing a reusable database operation. The DBMS stores a query definition or executable routine. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is exposing a reusable database operation. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. Procedures are generally invoked to perform operations, while functions return values usable in expressions; exact restrictions and syntax depend on the DBMS.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to exposing a reusable database operation.
2. **Apply the rule.** Procedures are generally invoked to perform operations, while functions return values usable in expressions; exact restrictions and syntax depend on the DBMS.
3. **Execute the operation.** The DBMS stores a query definition or executable routine.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

Concept map for **Procedure vs function?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["SQL & Database Fundamentals<br/>module: Views, Procedures & Functions"] --> T(["Procedure vs function?"])
  T --> A["Procedure"]
  T --> B["function"]
  T --> D["What it is<br/>Procedures are generally invoked<br/>to perform operations, while<br/>functions return values usable in<br/>expressions, exact ..."]
  T --> W["Why it matters<br/>Understanding this concept helps<br/>avoid incorrect results, integrity<br/>problems and inefficient SQL."]
  D --> E["Real example<br/>A data engineer is exposing a<br/>reusable database operation."]
  D --> M["Watch out<br/>Assuming SQL result rows are<br/>ordered without ORDER BY."]
```

## Real-World Example

A data engineer is exposing a reusable database operation. Procedures are generally invoked to perform operations, while functions return values usable in expressions; exact restrictions and syntax depend on the DBMS. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** Procedures are generally invoked to perform operations, while functions return values usable in expressions; exact restrictions and syntax depend on the DBMS. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: Procedure vs function?
> level: Basic | type: Definition | exp: Fresher

Procedures are generally invoked to perform operations, while functions return values usable in expressions; exact restrictions and syntax depend on the DBMS.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

The DBMS stores a query definition or executable routine. Procedures are generally invoked to perform operations, while functions return values usable in expressions; exact restrictions and syntax depend on the DBMS.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating procedure vs function.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- Procedures are generally invoked to perform operations, while functions return values usable in expressions; exact restrictions and syntax depend on the DBMS.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
