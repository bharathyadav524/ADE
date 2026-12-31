---
id: c01-t106
title: "What is a Database?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [database, fundamentals]
objectives:
  - "Define a database."
  - "Explain why databases beat files for shared data."
  - "Run basic database operations."
prerequisites: [c01-t105]
related: [c01-t107]
glossary:
  - term: "Database"
    definition: "An organized, persistent collection of data managed by software so it can be stored, queried and updated safely."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Database?**

## Technical Definition

A **database** is an **organized, persistent collection of data**, stored electronically and managed by a **database management system (DBMS)** so that many users and applications can **store, query, update and protect** it efficiently and consistently. Databases can be relational (tables + SQL) or non-relational (documents, key-value, graphs).

## Simple Explanation

A database is a digital register that many people can read and update at the same time without tearing pages or overwriting each other's entries, and that can quickly answer questions like "all orders from Pune".

## Why It Matters

Databases are the main source and destination of data pipelines: OLTP systems (Azure SQL, PostgreSQL) generate data; warehouses (Synapse, Databricks SQL) serve analytics. Understanding them is fundamental for SQL interviews and pipeline design.

## How It Works Internally

1. Data is stored in files on disk in pages, managed by the DBMS.
2. Applications send queries (SQL) over a connection.
3. The DBMS checks permissions, plans the query, reads pages via memory cache and indexes.
4. Changes are written to a transaction log first for safety.
5. Results are returned to the client.

## Visual Explanation

![A database is managed by a DBMS](images/courses/c01/dbms-architecture.svg "A database is managed by a DBMS")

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

print(db.execute("SELECT COUNT(*) FROM customers").fetchone()[0], "customers")
db.execute("UPDATE customers SET city = 'Bengaluru' WHERE customer_id = 3")
for row in db.execute("SELECT name, city FROM customers ORDER BY customer_id"):
    print(row)
```

## Expected Output

```output
3 customers
('Asha', 'Hyderabad')
('Ravi', 'Pune')
('Kiran', 'Bengaluru')
```

## Comparisons

| Files (CSV/Excel) | Database |
|---|---|
| One user edits safely at a time | Many concurrent users |
| No enforced types/rules | Types, constraints, keys |
| Scan whole file to search | Indexes for fast lookup |
| Manual backup | Backup, recovery, transactions |

## Common Mistakes

- Using Excel/CSV as a shared "database" for operational data.
- No backups or untested restores.
- Giving every app admin rights on the database.

## Interview Questions

### Q: What is a database?
> level: Basic | type: Definition | exp: Fresher

An organized, persistent collection of data managed by a DBMS so it can be stored, queried, updated and protected efficiently by many users.

### Q: Why use a database instead of files?
> level: Basic | type: Comparison | exp: Fresher

Databases provide concurrent access, data types and constraints, indexes for fast queries, transactions for consistency, security, and backup/recovery, which files do not.

### Q: What is the difference between OLTP and OLAP databases?
> level: Intermediate | type: Comparison | exp: 1–2 years

OLTP systems handle many small, fast transactions (insert order, update stock) with normalized schemas. OLAP systems handle large analytical queries over history with denormalized/columnar storage, like data warehouses.

## Practice

1. Insert a new customer and count again.
2. Name the database behind one application you use at work.

## Summary

- Database = **organized persistent data managed by a DBMS**.
- Concurrency, rules, speed, safety.
- OLTP vs OLAP.
