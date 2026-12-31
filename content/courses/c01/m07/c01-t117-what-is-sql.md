---
id: c01-t117
title: "What is SQL?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [database, sql]
objectives:
  - "Define SQL and its sub-languages."
  - "Write DDL, DML and DQL statements."
  - "Use window functions at a basic level."
prerequisites: [c01-t116]
related: [c01-t118]
glossary:
  - term: "SQL"
    definition: "Structured Query Language: the standard declarative language for defining, querying and managing relational data."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is SQL?**

## Technical Definition

**SQL (Structured Query Language)** is the **standard declarative language** for working with relational databases. Its sub-languages: **DDL** (CREATE, ALTER, DROP — structure), **DML** (INSERT, UPDATE, DELETE, MERGE — data changes), **DQL** (SELECT — queries), **DCL** (GRANT, REVOKE — permissions) and **TCL** (BEGIN/COMMIT/ROLLBACK — transactions). Vendors add dialects: **T-SQL** (SQL Server), **PL/pgSQL** (PostgreSQL), **Spark SQL**.

## Simple Explanation

SQL is the common language every relational database understands: you describe the data you want, and the database finds it.

## Why It Matters

SQL is the most important skill for data engineers: transformations in Databricks/Synapse, dbt models, validation checks and interviews (joins, GROUP BY, window functions, CTEs, MERGE).

## How It Works Internally

1. You write a SQL statement.
2. The DBMS parses, optimizes and executes it.
3. DDL changes the catalog; DML changes rows inside transactions; DQL returns result sets.
4. Window functions compute values across related rows without collapsing them.

## Visual Explanation

![SQL sub-languages](images/courses/c01/sql-sublanguages.svg "SQL sub-languages")

## Practical Implementation

Try it yourself:

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE customers (customer_id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT);
CREATE TABLE orders (order_id INTEGER PRIMARY KEY, customer_id INTEGER REFERENCES customers(customer_id),
                     amount REAL CHECK (amount > 0), order_date TEXT);
INSERT INTO customers VALUES (1,'Asha','Hyderabad'),(2,'Ravi','Pune'),(3,'Kiran','Chennai');
INSERT INTO orders VALUES (101,1,500,'2026-12-01'),(102,1,250,'2026-12-03'),(103,2,300,'2026-12-03');
""")

db.execute("CREATE TABLE audit (id INTEGER PRIMARY KEY, note TEXT)")                 # DDL
db.execute("INSERT INTO audit (note) VALUES ('loaded orders')")                       # DML
sql = """
WITH ranked AS (
  SELECT order_id, customer_id, amount,
         ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY amount DESC) AS rn,
         SUM(amount)  OVER (PARTITION BY customer_id) AS customer_total
  FROM orders)
SELECT * FROM ranked WHERE rn = 1 ORDER BY customer_id
"""                                                                                   # DQL
for row in db.execute(sql):
    print(row)
```

## Expected Output

```output
(101, 1, 500.0, 1, 750.0)
(103, 2, 300.0, 1, 300.0)
```

The CTE with `ROW_NUMBER()` finds each customer's biggest order while `SUM() OVER` shows their total on the same row — the most common window-function interview pattern.

## Comparisons

| Sub-language | Commands | Purpose |
|---|---|---|
| DDL | CREATE, ALTER, DROP, TRUNCATE | Structure |
| DML | INSERT, UPDATE, DELETE, MERGE | Change data |
| DQL | SELECT | Read data |
| DCL | GRANT, REVOKE | Permissions |
| TCL | COMMIT, ROLLBACK | Transactions |

## Common Mistakes

- Forgetting dialect differences (TOP vs LIMIT, ISNULL vs COALESCE).
- Using DISTINCT to hide join duplication bugs.
- Writing row-by-row cursors instead of set-based SQL.

## Interview Questions

### Q: What is SQL?
> level: Basic | type: Definition | exp: Fresher

Structured Query Language, the standard declarative language to define, query and manipulate data in relational databases.

### Q: What is the difference between DELETE, TRUNCATE and DROP?
> level: Intermediate | type: Comparison | exp: 1–2 years

DELETE removes selected rows (WHERE), fully logged, can be rolled back. TRUNCATE removes all rows quickly with minimal logging and resets identity, keeping the table. DROP removes the table structure and data entirely.

### Q: How do you get the latest record per key?
> level: Intermediate | type: Coding | exp: 1–2 years

Use `ROW_NUMBER() OVER (PARTITION BY key ORDER BY updated_at DESC)` in a CTE and filter `rn = 1`. This is the standard deduplication pattern in SQL and Spark.

## Practice

1. Write a query returning the second-highest order amount.
2. Use `RANK()` and compare with `ROW_NUMBER()` on ties.

## Summary

- SQL = **standard relational language**.
- DDL, DML, DQL, DCL, TCL.
- Master joins, GROUP BY, CTEs and window functions.
