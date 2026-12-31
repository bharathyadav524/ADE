---
id: c01-t116
title: "What is a Query?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [database, query, sql]
objectives:
  - "Define a query."
  - "Know the logical processing order of SELECT."
  - "Write filtering and aggregation queries."
prerequisites: [c01-t115]
related: [c01-t117]
glossary:
  - term: "Query"
    definition: "A request to a database to retrieve or modify data, usually written in SQL."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Query?**

## Technical Definition

A **query** is a **request to a database** to **retrieve or manipulate data**, typically written in SQL. A `SELECT` query is **declarative**: you describe the result and the optimizer decides how to get it. Its **logical processing order** is: `FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT/TOP` — different from the order it is written.

## Simple Explanation

A query is a precise question: "Show me each city's total sales in December, only cities above ₹500, highest first."

## Why It Matters

Queries are the daily language of data engineers: extraction queries, transformations, validation checks, and BI. Knowing the logical order explains why you cannot use a SELECT alias in WHERE, and why HAVING exists.

## How It Works Internally

1. Parser checks syntax and names.
2. Optimizer builds candidate plans using statistics and indexes.
3. Executor follows the chosen plan: read → filter → join → group → sort.
4. Results are streamed back to the client.

## Visual Explanation

![Logical order of a SELECT](images/courses/c01/sql-logical-order.svg "Logical order of a SELECT")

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
SELECT c.city, SUM(o.amount) AS total, COUNT(*) AS orders
FROM orders o
JOIN customers c ON c.customer_id = o.customer_id
WHERE o.order_date >= '2026-12-01'
GROUP BY c.city
HAVING SUM(o.amount) > 200
ORDER BY total DESC
"""
for row in db.execute(sql):
    print(row)
try:
    db.execute("SELECT amount * 2 AS doubled FROM orders WHERE doubled > 600").fetchall()
    print("This dialect allowed alias in WHERE")
except sqlite3.OperationalError as e:
    print("Alias in WHERE:", e)
```

## Expected Output

```output
('Hyderabad', 750.0, 2)
('Pune', 300.0, 1)
This dialect allowed alias in WHERE
```

SQLite is lenient in some cases; SQL Server and PostgreSQL reject aliases in WHERE because WHERE is processed before SELECT. Write the expression again or use a subquery/CTE to be portable.

## Comparisons

| WHERE | HAVING |
|---|---|
| Filters rows before grouping | Filters groups after aggregation |
| Cannot use aggregates | Uses aggregates (`SUM`, `COUNT`) |
| `WHERE amount > 100` | `HAVING SUM(amount) > 500` |

## Common Mistakes

- Aggregate in WHERE (`WHERE SUM(x) > 10`) — use HAVING.
- Relying on aliases in WHERE across dialects.
- No ORDER BY but expecting sorted output.

## Interview Questions

### Q: What is a query?
> level: Basic | type: Definition | exp: Fresher

A request to a database to retrieve or modify data, usually written in SQL, such as a SELECT statement.

### Q: What is the logical order of execution of a SELECT statement?
> level: Intermediate | type: Internal working | exp: 1–2 years

FROM and JOINs, WHERE, GROUP BY, HAVING, SELECT (expressions and aliases), DISTINCT, ORDER BY, then LIMIT/OFFSET or TOP.

### Q: What is the difference between WHERE and HAVING?
> level: Basic | type: Comparison | exp: Fresher

WHERE filters individual rows before grouping and cannot use aggregates; HAVING filters groups after GROUP BY and can use aggregates.

## Practice

1. Write a query for the customer with the highest total.
2. Rewrite the alias query using a CTE.

## Summary

- Query = **declarative question** to the DB.
- Logical order: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.
- WHERE rows, HAVING groups.
