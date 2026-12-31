---
id: c01-t115
title: "What is a Database Schema?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [database, schema]
objectives:
  - "Define a database schema (both meanings)."
  - "Organize objects into schemas."
  - "Explain schema evolution."
prerequisites: [c01-t114]
related: [c01-t116]
glossary:
  - term: "Database schema"
    definition: "The structure of a database — tables, columns, types, keys and relationships — and, in many DBMSs, a named container of objects."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Database Schema?**

## Technical Definition

A **database schema** has two related meanings: (1) the **blueprint/structure** of the database — tables, columns, data types, keys, constraints, views and relationships; and (2) in SQL Server, PostgreSQL and others, a **named namespace** that groups objects (`sales.orders`, `staging.orders`) and controls permissions. Warehouse designs also speak of **star** and **snowflake schemas**.

## Simple Explanation

The schema is the building plan: which rooms (tables) exist, their sizes (columns/types), and the doors between them (relationships). A named schema is like a floor in the building with its own access card.

## Why It Matters

Data platforms are organized by schemas: `raw`, `staging`, `curated`, or `bronze/silver/gold`. Schema changes in sources (new/renamed columns) break pipelines, so schema management, versioned migrations and contracts are essential.

## How It Works Internally

1. Designers model entities and relationships (ER diagram).
2. DDL (`CREATE SCHEMA`, `CREATE TABLE`) implements the design.
3. The DBMS stores the schema in its **system catalog / information schema**.
4. Permissions can be granted per schema.
5. Changes are applied through versioned migration scripts.

## Visual Explanation

![A schema defines tables and relationships](images/courses/c01/tables-keys.svg "A schema defines tables and relationships")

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

db.execute("ATTACH ':memory:' AS staging")
db.execute("CREATE TABLE staging.orders AS SELECT * FROM main.orders WHERE 0")
print("Schemas:", [r[1] for r in db.execute("PRAGMA database_list")])
for (sql,) in db.execute("SELECT sql FROM sqlite_master WHERE type = 'table'"):
    print(sql.split("(")[0].strip())
print("orders columns:", [c[1] for c in db.execute("PRAGMA table_info(orders)")])
```

## Expected Output

```output
Schemas: ['main', 'staging']
CREATE TABLE customers
CREATE TABLE orders
orders columns: ['order_id', 'customer_id', 'amount', 'order_date']
```

SQLite uses attached databases as schemas; in SQL Server you would write `CREATE SCHEMA staging;` and query `INFORMATION_SCHEMA.COLUMNS`.

## Comparisons

| Star schema | Snowflake schema |
|---|---|
| Fact + denormalized dimensions | Dimensions normalized into sub-tables |
| Fewer joins, faster BI | Less redundancy, more joins |
| Most common for Power BI | Used when dimensions are large/shared |

## Common Mistakes

- Everything in the default `dbo` schema — no separation or permission control.
- Applying schema changes manually in each environment.
- Not versioning schema changes with the pipeline code.

## Interview Questions

### Q: What is a database schema?
> level: Basic | type: Definition | exp: Fresher

The structure of a database — tables, columns, types, keys, relationships — and also a named container grouping database objects for organization and security.

### Q: What is the difference between star and snowflake schema?
> level: Intermediate | type: Comparison | exp: 1–2 years

A star schema has a central fact table joined to denormalized dimension tables. A snowflake schema normalizes dimensions into multiple related tables, reducing redundancy but adding joins.

### Q: How do you manage schema changes across dev, test and prod?
> level: Intermediate | type: Production engineering | exp: 1–2 years

Keep DDL in source control as versioned migrations (SSDT/DACPAC, Flyway, Liquibase, Delta table DDL), deploy through CI/CD to each environment, review changes, and test pipelines against the new schema.

## Practice

1. Query `INFORMATION_SCHEMA.TABLES` in any SQL Server you can access.
2. Design bronze/silver/gold schemas for sales data.

## Summary

- Schema = **structure** and **namespace**.
- Star vs snowflake for analytics.
- Version and deploy schema changes like code.
