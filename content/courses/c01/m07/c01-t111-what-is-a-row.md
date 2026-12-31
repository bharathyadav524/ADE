---
id: c01-t111
title: "What is a Row?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [database, row]
objectives:
  - "Define a row/record."
  - "Insert, update and delete rows."
  - "Identify duplicate rows."
prerequisites: [c01-t110]
related: [c01-t112]
glossary:
  - term: "Row"
    definition: "A single record in a table containing one value for each column."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Row?**

## Technical Definition

A **row** (also **record** or **tuple**) is a **single entry in a table** representing one instance of the entity — one customer, one order — holding one value (or NULL) for each column. Rows are added with `INSERT`, changed with `UPDATE`, removed with `DELETE`, and uniquely identified by the **primary key**. In relational theory rows have no inherent order; use `ORDER BY`.

## Simple Explanation

If the table is a register, a row is one line in it — everything about one student.

## Why It Matters

Row counts are the most basic pipeline check (source vs target). Duplicate rows, missing rows and late-arriving rows are classic data issues. Row-level operations (upserts with MERGE) are central to incremental loads.

## How It Works Internally

1. INSERT validates and writes a new row to a data page and the log.
2. UPDATE locates rows (via index or scan) and changes values.
3. DELETE removes rows (logged, can be rolled back).
4. The primary key ensures each row is unique and addressable.

## Visual Explanation

![A row is one record](images/courses/c01/tables-keys.svg "A row is one record")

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

db.execute("INSERT INTO orders VALUES (104, 3, 700, '2026-12-05')")
db.execute("UPDATE orders SET amount = 275 WHERE order_id = 102")
db.execute("DELETE FROM orders WHERE order_id = 103")
for r in db.execute("SELECT * FROM orders ORDER BY order_id"):
    print(r)

db.execute("CREATE TABLE raw (city TEXT, amount INT)")
db.executemany("INSERT INTO raw VALUES (?, ?)", [("HYD", 5), ("HYD", 5), ("PUN", 3)])
print("Duplicates:", db.execute("SELECT city, amount, COUNT(*) FROM raw GROUP BY city, amount HAVING COUNT(*) > 1").fetchall())
```

## Expected Output

```output
(101, 1, 500.0, '2026-12-01')
(102, 1, 275.0, '2026-12-03')
(104, 3, 700.0, '2026-12-05')
Duplicates: [('HYD', 5, 2)]
```

## Comparisons

| Row | Column |
|---|---|
| One record (horizontal) | One attribute (vertical) |
| A customer | All customers' cities |
| Identified by primary key | Identified by name and type |

## Common Mistakes

- UPDATE/DELETE without WHERE — changes every row.
- Assuming rows come back in insert order without ORDER BY.
- No primary key, so duplicates cannot be detected or fixed easily.

## Interview Questions

### Q: What is a row in a database?
> level: Basic | type: Definition | exp: Fresher

A single record in a table representing one entity instance, with one value for each column.

### Q: How do you find duplicate rows in SQL?
> level: Intermediate | type: Coding | exp: 1–2 years

Group by the columns that define a duplicate and filter with `HAVING COUNT(*) > 1`; or use `ROW_NUMBER() OVER (PARTITION BY key ORDER BY ...)` and keep rows where it equals 1.

### Q: How do you validate row counts in a pipeline?
> level: Intermediate | type: Production engineering | exp: 1–2 years

Capture source row count (and ideally sums/checksums) at extraction, compare with rows written to the target, log both, and fail or alert on mismatch beyond tolerance.

## Practice

1. Delete duplicates from `raw` keeping one copy.
2. Write an UPDATE that increases all Pune order amounts by 10%.

## Summary

- Row = **one record**.
- INSERT / UPDATE / DELETE — always with WHERE.
- Row counts and duplicates are key checks.
