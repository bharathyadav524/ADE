---
id: c01-t108
title: "What is a Relational Database?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [database, relational, rdbms]
objectives:
  - "Define a relational database."
  - "Explain relations, keys and joins."
  - "Write a join."
prerequisites: [c01-t107]
related: [c01-t109]
glossary:
  - term: "Relational database"
    definition: "A database that stores data in related tables of rows and columns, linked by keys and queried with SQL."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Relational Database?**

## Technical Definition

A **relational database** stores data in **tables (relations)** made of **rows** and **columns**, with a defined **schema**. Tables are linked through **primary and foreign keys**, and data is queried with **SQL**, combining tables with **joins**. It enforces integrity constraints and supports **ACID transactions**. It is based on E. F. Codd's relational model.

## Simple Explanation

Instead of writing the customer's full address on every order, you keep customers in one table and orders in another, linked by customer ID. Join them when you need both.

## Why It Matters

Most business systems of record (ERP, banking, CRM back ends) are relational, and data warehouses use relational star schemas. SQL joins and keys are the most tested interview topic for data engineers.

## How It Works Internally

1. Design entities as tables (customers, orders).
2. Give each table a primary key.
3. Link related tables with foreign keys.
4. **Normalize** to avoid duplicated data.
5. Use joins to combine rows that share key values.

## Visual Explanation

![Related tables linked by keys](images/courses/c01/tables-keys.svg "Related tables linked by keys")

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

sql = """
SELECT c.name, COUNT(o.order_id) AS orders, COALESCE(SUM(o.amount), 0) AS total
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id
GROUP BY c.name ORDER BY total DESC
"""
for row in db.execute(sql):
    print(row)
```

## Expected Output

```output
('Asha', 2, 750.0)
('Ravi', 1, 300.0)
('Kiran', 0, 0)
```

The `LEFT JOIN` keeps Kiran even though Kiran has no orders — a classic interview detail.

## Comparisons

| Relational | Non-relational |
|---|---|
| Fixed schema, tables | Flexible models |
| Joins across tables | Data often embedded/denormalized |
| Strong consistency (ACID) | Often eventual consistency, scale-out |
| SQL Server, PostgreSQL | Cosmos DB, MongoDB, Cassandra |

## Common Mistakes

- INNER JOIN when you needed LEFT JOIN (rows silently disappear).
- Joining on non-unique keys → duplicated rows and inflated totals.
- Storing lists in one column instead of a child table.

## Interview Questions

### Q: What is a relational database?
> level: Basic | type: Definition | exp: Fresher

A database that organizes data into related tables of rows and columns with a schema, linked by keys and queried with SQL, supporting constraints and ACID transactions.

### Q: What is normalization?
> level: Intermediate | type: Conceptual | exp: 1–2 years

Organizing tables to reduce redundancy and update anomalies by splitting data into related tables (1NF, 2NF, 3NF) so each fact is stored once.

### Q: Why might a join return more rows than expected?
> level: Intermediate | type: Troubleshooting | exp: 1–2 years

The join key is not unique on one side (one-to-many or many-to-many), so each match multiplies rows. Check key uniqueness and aggregate or deduplicate before joining.

## Practice

1. Change the query to an INNER JOIN and compare.
2. Find customers with no orders using `WHERE o.order_id IS NULL`.

## Summary

- Relational = **tables + keys + SQL + ACID**.
- Normalize and join on keys.
- Watch join types and key uniqueness.
