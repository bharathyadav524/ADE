---
id: c01-t113
title: "What is a Primary Key?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [database, primary-key]
objectives:
  - "Define a primary key."
  - "Compare natural and surrogate keys."
  - "Enforce uniqueness."
prerequisites: [c01-t112]
related: [c01-t114]
glossary:
  - term: "Primary key"
    definition: "A column or set of columns whose values uniquely identify each row and cannot be NULL."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Primary Key?**

## Technical Definition

A **primary key (PK)** is a column or combination of columns (**composite key**) whose values **uniquely identify each row** in a table. It must be **unique** and **NOT NULL**, and a table has only **one** primary key. Most databases automatically create a **unique index** on it (in SQL Server, clustered by default). Keys can be **natural** (business values like PAN or email) or **surrogate** (system-generated like an identity number or GUID).

## Simple Explanation

The primary key is a roll number: no two students share it and every student has one, so you can always point to exactly one record.

## Why It Matters

Primary keys make deduplication, updates (MERGE/upserts), joins and incremental loads possible. In warehouses, dimensions use **surrogate keys** to handle history (SCD Type 2). Interviewers ask "how do you de-duplicate without a key?" to test this.

## How It Works Internally

1. Declare `PRIMARY KEY` in `CREATE TABLE`.
2. The DBMS builds a unique index on the key column(s).
3. Every insert/update checks uniqueness and non-null.
4. Foreign keys in other tables reference it.

## Visual Explanation

![The primary key identifies each row](images/courses/c01/tables-keys.svg "The primary key identifies each row")

## Practical Implementation

Try it yourself:

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE employees (emp_id INTEGER PRIMARY KEY, email TEXT UNIQUE NOT NULL, name TEXT)")
db.execute("CREATE TABLE enrolments (student_id INT, course_id TEXT, PRIMARY KEY (student_id, course_id))")

db.execute("INSERT INTO employees (email, name) VALUES ('asha@ade.in', 'Asha')")      # surrogate id generated
db.execute("INSERT INTO employees (email, name) VALUES ('ravi@ade.in', 'Ravi')")
print(db.execute("SELECT * FROM employees").fetchall())

db.execute("INSERT INTO enrolments VALUES (1, 'C01')")
db.execute("INSERT INTO enrolments VALUES (1, 'C02')")
try:
    db.execute("INSERT INTO enrolments VALUES (1, 'C01')")
except sqlite3.IntegrityError as e:
    print("Composite key blocked duplicate:", e)
```

## Expected Output

```output
[(1, 'asha@ade.in', 'Asha'), (2, 'ravi@ade.in', 'Ravi')]
Composite key blocked duplicate: UNIQUE constraint failed: enrolments.student_id, enrolments.course_id
```

## Comparisons

| Natural key | Surrogate key |
|---|---|
| Real business value (email, PAN) | System-generated (1, 2, 3 / GUID) |
| Has meaning | No business meaning |
| Can change (email updated) | Never changes |
| Can be long | Compact, fast joins |

## Common Mistakes

- Using a value that can change or be reused (phone number) as the PK.
- No primary key on staging/target tables, making MERGE impossible.
- Confusing PRIMARY KEY with UNIQUE (UNIQUE allows NULL in many DBMSs and you can have many).

## Interview Questions

### Q: What is a primary key?
> level: Basic | type: Definition | exp: Fresher

A column or set of columns that uniquely identifies each row; values must be unique and not null, and a table has only one.

### Q: What is the difference between a primary key and a unique key?
> level: Intermediate | type: Comparison | exp: 1–2 years

Both enforce uniqueness. A table has one primary key, which cannot be NULL; it can have many unique constraints, which may allow NULLs depending on the DBMS. The PK is the main identifier referenced by foreign keys.

### Q: Why do data warehouses use surrogate keys in dimensions?
> level: Intermediate | type: Architecture | exp: 1–2 years

They are stable and compact, insulate the warehouse from source key changes, allow combining multiple sources, and support SCD Type 2 history where the same business key has multiple versions.

## Practice

1. Design a composite key for a timetable (class, day, period).
2. Find duplicate emails in a table without constraints.

## Summary

- PK = **unique + not null identifier**.
- Natural vs surrogate; composite keys.
- Enables joins, MERGE and dedup.
