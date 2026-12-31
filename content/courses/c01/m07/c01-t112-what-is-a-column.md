---
id: c01-t112
title: "What is a Column?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [database, column]
objectives:
  - "Define a column and its properties."
  - "Choose data types and nullability."
  - "Explain columnar storage benefits."
prerequisites: [c01-t111]
related: [c01-t113]
glossary:
  - term: "Column"
    definition: "A named field in a table that stores one attribute for every row, with a defined data type."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Column?**

## Technical Definition

A **column** (also **field** or **attribute**) is a **named, typed field** in a table that stores one kind of information for every row — for example `city VARCHAR(50)` or `amount DECIMAL(10,2)`. Column properties include **data type**, **nullability**, **default value**, **constraints**, and collation for text. **Computed columns** derive values from other columns.

## Simple Explanation

A column is a vertical list holding the same kind of fact for everyone: all names, or all amounts.

## Why It Matters

Columns drive schema design and pipeline mapping: source-to-target column mapping in ADF, schema drift when new columns appear, and type mismatches. Analytical engines store data **by column** (Parquet, columnstore) to read only the columns a query needs.

## How It Works Internally

1. The column definition is stored in the catalog.
2. Each value written must match the type (or be converted/rejected).
3. Row stores keep all columns of a row together; column stores keep each column together.
4. Queries that select few columns benefit from columnar storage and compression.

## Visual Explanation

![A column holds one attribute for all rows](images/courses/c01/tables-keys.svg "A column holds one attribute for all rows")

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

db.execute("ALTER TABLE customers ADD COLUMN email TEXT")
cols = [(c[1], c[2] or "ANY", "NOT NULL" if c[3] else "NULL ok") for c in db.execute("PRAGMA table_info(customers)")]
for c in cols:
    print(c)
print(db.execute("SELECT COUNT(*) - COUNT(email) AS null_emails FROM customers").fetchone())
print(db.execute("SELECT city, COUNT(*) FROM customers GROUP BY city ORDER BY city").fetchall())
```

## Expected Output

```output
('customer_id', 'INTEGER', 'NULL ok')
('name', 'TEXT', 'NOT NULL')
('city', 'TEXT', 'NULL ok')
('email', 'TEXT', 'NULL ok')
(3,)
[('Chennai', 1), ('Hyderabad', 1), ('Pune', 1)]
```

## Comparisons

| Row store | Column store |
|---|---|
| All columns of a row together | Each column stored separately |
| Fast single-row reads/writes (OLTP) | Fast aggregations over few columns (OLAP) |
| SQL Server rowstore, PostgreSQL | Parquet, Synapse, columnstore indexes |

## Common Mistakes

- `SELECT *` in production code — schema changes break it and it reads unneeded columns.
- Wrong types (dates as text, money as float).
- Ambiguous column names like `value`, `data`, `flag`.

## Interview Questions

### Q: What is a column?
> level: Basic | type: Definition | exp: Fresher

A named field in a table that stores one attribute for every row with a defined data type and optional constraints.

### Q: Why is columnar storage faster for analytics?
> level: Intermediate | type: Internal working | exp: 1–2 years

Analytical queries read a few columns over many rows. Columnar storage reads only those columns, compresses similar values well, and enables vectorized processing and min/max skipping.

### Q: How do you handle schema drift (new columns) in ingestion?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Detect it by comparing incoming schema with the expected schema; either evolve the target (Delta `mergeSchema`, ADF schema drift options) with review, or quarantine and alert. Never silently drop or misalign columns.

## Practice

1. Add a computed total column in a query (`amount * 1.18 AS amount_with_gst`).
2. Count nulls in each column of a table.

## Summary

- Column = **one typed attribute for all rows**.
- Right types and names matter.
- Column stores power analytics.
