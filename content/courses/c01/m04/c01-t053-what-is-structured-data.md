---
id: c01-t053
title: "What is Structured Data?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [data, structured-data, sql]
objectives:
  - "Define structured data and schema."
  - "Know where structured data lives."
  - "Query structured data with SQL."
prerequisites: [c01-t052]
related: [c01-t054]
glossary:
  - term: "Structured data"
    definition: "Data organized in a fixed schema of rows and columns with defined data types."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Structured Data?**

## Technical Definition

**Structured data** is data organized according to a **fixed, predefined schema** — rows and columns with defined names and data types — so it can be stored in relational tables and queried with SQL. Examples: customer tables, order tables, CSV files with consistent columns, spreadsheets.

## Simple Explanation

Structured data is like a well-designed exam register: every student is a row, every column (roll number, name, marks) has a fixed meaning and type.

## Why It Matters

Most business reporting runs on structured data in databases and warehouses (Azure SQL, Synapse, Snowflake, Databricks SQL). It is the easiest to validate, join and aggregate, and it is the target shape of most pipelines.

## How It Works Internally

1. A **schema** is defined first: column names, types, keys and constraints.
2. Each record is stored as a row that must follow the schema (**schema-on-write**).
3. The database can index columns and enforce rules (NOT NULL, UNIQUE).
4. SQL engines use the known structure to optimize queries.

## Visual Explanation

![Structured data has a fixed schema](images/courses/c01/data-structure-types.svg "Structured data has a fixed schema")

## Practical Implementation

Try it yourself:

```python
import sqlite3

con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE orders (id INTEGER PRIMARY KEY, city TEXT NOT NULL, amount REAL)")
con.executemany("INSERT INTO orders VALUES (?, ?, ?)",
                [(1, "Hyderabad", 500), (2, "Pune", 300), (3, "Hyderabad", 250)])
for row in con.execute("SELECT city, SUM(amount) FROM orders GROUP BY city ORDER BY city"):
    print(row)
try:
    con.execute("INSERT INTO orders VALUES (4, NULL, 100)")
except sqlite3.IntegrityError as e:
    print("Rejected:", e)
```

## Expected Output

```output
('Hyderabad', 750.0)
('Pune', 300.0)
Rejected: NOT NULL constraint failed: orders.city
```

## Comparisons

| Structured | Semi-structured | Unstructured |
|---|---|---|
| Fixed schema | Flexible, self-describing | No data model |
| Tables, CSV | JSON, XML, Avro | Text, images, video |
| SQL | SQL + JSON functions / Spark | AI/ML, search |

## Common Mistakes

- Calling any CSV "structured" — a CSV with inconsistent columns is not reliable.
- Designing tables without keys and constraints.
- Storing multiple values in one column ("a,b,c") — breaks structure.

## Interview Questions

### Q: What is structured data?
> level: Basic | type: Definition | exp: Fresher

Data organized in a predefined schema of rows and columns with fixed data types, typically stored in relational databases and queried with SQL.

### Q: What is schema-on-write?
> level: Intermediate | type: Conceptual | exp: 1–2 years

The schema is enforced when data is written: rows that do not fit are rejected. Relational databases and warehouses use it. It gives quality at write time but less flexibility.

### Q: Give examples of structured data sources in a company.
> level: Basic | type: Scenario-based | exp: Fresher

ERP and order systems, banking transactions, HR employee tables, inventory databases and well-formed CSV exports.

## Practice

1. Add a `CHECK (amount > 0)` constraint and try inserting a negative amount.
2. Find the city with the highest total using SQL.

## Summary

- Structured = **fixed schema, rows and columns**.
- Schema-on-write gives quality and fast queries.
- The main target shape for analytics.
