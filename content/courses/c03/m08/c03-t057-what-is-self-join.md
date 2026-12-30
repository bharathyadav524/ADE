---
id: c03-t057
title: "What is SELF JOIN?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [sql, database, what-is-self-join]
objectives:
  - Explain the concept in a short interview definition.
  - Describe its role in a relational database.
prerequisites: [c03-t056]
related: [c03-t058]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific definition draft awaiting full editorial review.
---

## Interview Question

**What is SELF JOIN?**

## Technical Definition

SELF JOIN joins a table to itself using separate aliases, often to model employee-manager or hierarchical relationships.

## Detailed Explanation

SELF JOIN joins a table to itself using separate aliases, often to model employee-manager or hierarchical relationships. For example, consider combining customer and order data. Join conditions determine which row pairs match. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Simple Explanation

Imagine a business system that is combining customer and order data. This concept controls how the database interprets the data or operation. The important point is to identify the input rows, the rule applied, and the expected result.

## Why It Matters

Understanding this concept helps avoid incorrect results, integrity problems and inefficient SQL. SELF JOIN joins a table to itself using separate aliases, often to model employee-manager or hierarchical relationships.

## How It Works Internally

1. **Identify the input.** The database receives a statement or data related to combining customer and order data.
2. **Apply the rule.** SELF JOIN joins a table to itself using separate aliases, often to model employee-manager or hierarchical relationships.
3. **Execute the operation.** Join conditions determine which row pairs match.
4. **Check the result and limitations.** Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## Visual Explanation

This diagram shows how **What is SELF JOIN?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  subgraph C["customers"]
    C1["1 Asha"]
    C2["2 Ravi"]
    C3["3 Meena"]
  end
  subgraph O["orders"]
    O1["101 cust 1"]
    O2["102 cust 1"]
    O3["103 cust 4"]
  end
  C1 ==>|"match"| O1
  C1 ==>|"match"| O2
  C --> R["INNER: Asha x2<br/>LEFT: + Ravi, Meena with NULL order<br/>RIGHT: + order 103 with NULL customer<br/>FULL: all of the above"]
```

## Real-World Example

A data engineer is combining customer and order data. SELF JOIN joins a table to itself using separate aliases, often to model employee-manager or hierarchical relationships. The engineer verifies that the returned rows or stored values match the business requirement.

## Comparisons

**Key distinction:** SELF JOIN joins a table to itself using separate aliases, often to model employee-manager or hierarchical relationships. Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.

## SQL Syntax and Worked Example

**Dialect:** SQLite. The example was executed using sample `Customers(customer_id, name)` and `Orders(order_id, customer_id, amount)` tables. Commands that create temporary demo tables use their own names.

```sql
CREATE TABLE Staff(id INTEGER PRIMARY KEY,name TEXT,manager_id INTEGER);
INSERT INTO Staff VALUES(1,'Asha',NULL),(2,'Ravi',1);
SELECT e.name,m.name FROM Staff e LEFT JOIN Staff m ON e.manager_id=m.id ORDER BY e.id;
```

## Verified Query Output

```text
Asha | NULL
Ravi | Asha
```

**What to observe:** Compare the returned rows with the query's predicate, join, grouping or window rule. For database-specific topics, the SQLite example demonstrates a related behavior and is not a substitute for SQL Server syntax.

## Common Mistakes

- Assuming SQL result rows are ordered without `ORDER BY`.
- Ignoring NULL values or key constraints when checking query correctness.
- Assuming every DBMS implements the same dialect and optimization behavior.

## Troubleshooting

If the SQL result is unexpected, inspect the source rows, join keys, predicates, NULL values and execution plan where relevant. Reproduce the query on a small, known dataset and compare actual rows with the expected result before optimizing it.

## Interview Questions

### Q: What is SELF JOIN?
> level: Basic | type: Definition | exp: Fresher

SELF JOIN joins a table to itself using separate aliases, often to model employee-manager or hierarchical relationships.

### Q: How does this work in a relational database?
> level: Intermediate | type: Internal working | exp: 1–2 years

Join conditions determine which row pairs match. SELF JOIN joins a table to itself using separate aliases, often to model employee-manager or hierarchical relationships.

## Practice

1. Explain the definition without looking at the lesson.
2. Write a small sample table or query illustrating what is self join.
3. Predict the expected rows and verify them using a local SQL engine.

## Summary

- SELF JOIN joins a table to itself using separate aliases, often to model employee-manager or hierarchical relationships.
- Exact SQL syntax, optimizer behavior and NULL handling can vary by DBMS. Validate the dialect before applying the statement in production.
