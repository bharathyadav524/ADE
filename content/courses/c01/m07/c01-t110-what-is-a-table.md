---
id: c01-t110
title: "What is a Table?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [database, table]
objectives:
  - "Define a table."
  - "Create a table with types and constraints."
  - "Know table types in warehouses."
prerequisites: [c01-t109]
related: [c01-t111]
glossary:
  - term: "Table"
    definition: "A database object that stores data in rows and columns under a defined structure."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Table?**

## Technical Definition

A **table** is a database object that stores data about **one entity** (customers, orders) in **rows** (records) and **columns** (attributes), with a defined structure: column names, **data types**, and **constraints** such as PRIMARY KEY, NOT NULL, UNIQUE, CHECK, DEFAULT and FOREIGN KEY. It is created with `CREATE TABLE` and changed with `ALTER TABLE`.

## Simple Explanation

A table is a ruled sheet for one subject: one row per item, one column per piece of information, with rules about what can be written in each column.

## Why It Matters

Pipelines create staging, fact and dimension tables; Delta Lake tables in Databricks; external tables over lake files. Choosing correct types and constraints is the first line of data quality.

## How It Works Internally

1. `CREATE TABLE` stores the definition in the system catalog.
2. Rows inserted are checked against types and constraints.
3. Data is stored in pages (row store) or column segments (columnstore).
4. Indexes and statistics are built on top to speed up queries.

## Visual Explanation

![Rows and columns of a table](images/courses/c01/tables-keys.svg "Rows and columns of a table")

## Practical Implementation

Try it yourself:

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("""
CREATE TABLE products (
    product_id INTEGER PRIMARY KEY,
    sku        TEXT NOT NULL UNIQUE,
    price      REAL NOT NULL CHECK (price >= 0),
    active     INTEGER DEFAULT 1
)""")
db.execute("INSERT INTO products (sku, price) VALUES ('PEN', 10)")
for bad in ["INSERT INTO products (sku, price) VALUES ('PEN', 12)",
            "INSERT INTO products (sku, price) VALUES ('INK', -5)",
            "INSERT INTO products (price) VALUES (5)"]:
    try:
        db.execute(bad)
    except sqlite3.IntegrityError as e:
        print("Rejected:", e)
print(db.execute("SELECT * FROM products").fetchall())
print([c[1] + " " + c[2] for c in db.execute("PRAGMA table_info(products)")])
```

## Expected Output

```output
Rejected: UNIQUE constraint failed: products.sku
Rejected: CHECK constraint failed: price >= 0
Rejected: NOT NULL constraint failed: products.sku
[(1, 'PEN', 10.0, 1)]
['product_id INTEGER', 'sku TEXT', 'price REAL', 'active INTEGER']
```

## Comparisons

| Table type | Purpose |
|---|---|
| Staging | Raw copy for loading |
| Fact | Measurable events (sales) |
| Dimension | Descriptive attributes (customer, product) |
| Temporary | Session-scoped intermediate results |
| External | Points to files in a data lake |

## Common Mistakes

- All columns `VARCHAR(MAX)`/text "to be safe" — loses validation and performance.
- No primary key.
- Changing table structure in production without migration scripts.

## Interview Questions

### Q: What is a table in a database?
> level: Basic | type: Definition | exp: Fresher

A database object storing data about one entity in rows and columns with defined data types and constraints.

### Q: What constraints can you define on a table?
> level: Basic | type: Conceptual | exp: Fresher

PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL, CHECK and DEFAULT.

### Q: What is the difference between a fact and a dimension table?
> level: Intermediate | type: Comparison | exp: 1–2 years

A fact table stores measurable business events (quantity, amount) with foreign keys to dimensions. A dimension table stores descriptive attributes (customer name, product category) used to filter and group facts.

## Practice

1. Add an `ALTER TABLE` to add a `category` column.
2. Design a `students` table with sensible constraints.

## Summary

- Table = **rows × columns with rules**.
- Types + constraints = data quality.
- Staging, fact, dimension, external tables.
