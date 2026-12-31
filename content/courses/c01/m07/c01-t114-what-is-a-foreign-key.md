---
id: c01-t114
title: "What is a Foreign Key?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [database, foreign-key]
objectives:
  - "Define a foreign key."
  - "Explain referential integrity and ON DELETE actions."
  - "Find orphan records."
prerequisites: [c01-t113]
related: [c01-t115]
glossary:
  - term: "Foreign key"
    definition: "A column whose values must match a primary (or unique) key in another table, enforcing a relationship."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Foreign Key?**

## Technical Definition

A **foreign key (FK)** is a column (or set of columns) in one table that **references the primary key (or a unique key) of another table**, creating a relationship and enforcing **referential integrity**: you cannot insert an FK value that does not exist in the parent, and you cannot delete a parent row still referenced — unless an action like **ON DELETE CASCADE** or **SET NULL** is defined.

## Simple Explanation

An order slip has a customer number. The foreign key rule says that number must belong to a real customer in the customer register.

## Why It Matters

FKs prevent **orphan records** (orders for non-existent customers). In warehouses, fact tables hold FKs to dimensions; they are often not enforced for load speed, so pipelines must check for orphans and use an "Unknown" dimension member.

## How It Works Internally

1. Declare `REFERENCES parent(key)`.
2. On insert/update of the child, the DBMS checks the parent key exists.
3. On delete/update of the parent, it applies the defined action (restrict, cascade, set null).
4. An index on the FK column speeds up these checks and joins.

## Visual Explanation

![Foreign key points to the parent's primary key](images/courses/c01/tables-keys.svg "Foreign key points to the parent's primary key")

## Practical Implementation

Try it yourself:

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("PRAGMA foreign_keys = ON")
db.executescript("""
CREATE TABLE customers (customer_id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT);
CREATE TABLE orders (order_id INTEGER PRIMARY KEY, customer_id INTEGER REFERENCES customers(customer_id),
                     amount REAL CHECK (amount > 0), order_date TEXT);
INSERT INTO customers VALUES (1,'Asha','Hyderabad'),(2,'Ravi','Pune'),(3,'Kiran','Chennai');
INSERT INTO orders VALUES (101,1,500,'2026-12-01'),(102,1,250,'2026-12-03'),(103,2,300,'2026-12-03');
""")

try:
    db.execute("INSERT INTO orders VALUES (200, 99, 100, '2026-12-09')")
except sqlite3.IntegrityError as e:
    print("Blocked orphan order:", e)
try:
    db.execute("DELETE FROM customers WHERE customer_id = 1")
except sqlite3.IntegrityError as e:
    print("Blocked parent delete:", e)

db.execute("CREATE TABLE stg_orders (order_id INT, customer_id INT)")
db.executemany("INSERT INTO stg_orders VALUES (?, ?)", [(301, 2), (302, 77)])
print("Orphans in staging:", db.execute("""
    SELECT s.order_id, s.customer_id FROM stg_orders s
    LEFT JOIN customers c ON c.customer_id = s.customer_id WHERE c.customer_id IS NULL""").fetchall())
```

## Expected Output

```output
Blocked orphan order: FOREIGN KEY constraint failed
Blocked parent delete: FOREIGN KEY constraint failed
Orphans in staging: [(302, 77)]
```

## Comparisons

| ON DELETE action | Effect on child rows |
|---|---|
| NO ACTION / RESTRICT | Parent delete is blocked |
| CASCADE | Child rows deleted too |
| SET NULL | Child FK set to NULL |
| SET DEFAULT | Child FK set to default |

## Common Mistakes

- Using CASCADE carelessly and deleting large amounts of history.
- No index on FK columns → slow joins and deletes.
- Loading facts before dimensions, creating orphans.

## Interview Questions

### Q: What is a foreign key?
> level: Basic | type: Definition | exp: Fresher

A column in one table that references the primary key of another table, enforcing that related values exist (referential integrity).

### Q: What is referential integrity?
> level: Intermediate | type: Conceptual | exp: 1–2 years

The guarantee that relationships between tables stay valid: every foreign key value matches an existing parent key, so there are no orphan records.

### Q: How do you handle facts that reference missing dimension members in a warehouse?
> level: Advanced | type: Scenario-based | exp: 3–4 years

Map them to an "Unknown" (-1) member or create inferred/late-arriving dimension rows, log them, and update when the real dimension data arrives. Load dimensions before facts to minimize this.

## Practice

1. Add `ON DELETE CASCADE` and test deleting a customer.
2. Write the orphan check for your own two tables.

## Summary

- FK = **link to a parent key**.
- Enforces referential integrity; prevents orphans.
- Index FKs; check orphans in pipelines.
