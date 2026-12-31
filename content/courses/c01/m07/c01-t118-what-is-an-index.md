---
id: c01-t118
title: "What is an Index?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [database, index, performance]
objectives:
  - "Define an index and how a B-tree works."
  - "Compare clustered and non-clustered indexes."
  - "Measure index impact."
prerequisites: [c01-t117]
related: [c01-t119]
glossary:
  - term: "Index"
    definition: "A database structure that speeds up data retrieval on chosen columns at the cost of extra storage and slower writes."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is an Index?**

## Technical Definition

An **index** is a separate database structure — usually a **B-tree** — built on one or more columns that lets the DBMS **find rows quickly without scanning the whole table**. A **clustered index** defines the physical order of table rows (one per table in SQL Server); **non-clustered indexes** store key values with pointers to the rows. Indexes speed up reads (WHERE, JOIN, ORDER BY) but **cost storage and slow down writes**.

## Simple Explanation

An index is the index at the back of a textbook: instead of reading every page for "TCP", you look it up and jump to page 77.

## Why It Matters

Slow extraction queries, slow incremental loads (`WHERE modified_date > @watermark`) and slow lookups are often fixed with the right index. For bulk loads, engineers sometimes drop/disable indexes and rebuild them afterwards. Lakehouse equivalents are partitioning, Z-ordering and data skipping.

## How It Works Internally

1. The index stores sorted keys in a balanced tree of pages.
2. A lookup walks root → branch → leaf: about 3–4 page reads even for millions of rows.
3. Leaf entries point to the row (or contain it, for clustered indexes).
4. Every INSERT/UPDATE/DELETE must also update the index.
5. The optimizer decides whether using the index is cheaper than scanning, based on statistics.

## Visual Explanation

![B-tree index lookup](images/courses/c01/btree-index.svg "B-tree index lookup")

## Practical Implementation

Try it yourself:

```python
import sqlite3, time, random
random.seed(7)
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE events (id INTEGER PRIMARY KEY, user_id INT, amount INT)")
db.executemany("INSERT INTO events (user_id, amount) VALUES (?, ?)",
               [(random.randint(1, 50000), random.randint(1, 999)) for _ in range(300000)])

def timed(label):
    plan = db.execute("EXPLAIN QUERY PLAN SELECT SUM(amount) FROM events WHERE user_id = 4242").fetchone()[-1]
    t = time.perf_counter()
    for _ in range(20): db.execute("SELECT SUM(amount) FROM events WHERE user_id = 4242").fetchone()
    return plan, time.perf_counter() - t

plan1, t1 = timed("before")
db.execute("CREATE INDEX ix_events_user ON events(user_id)")
plan2, t2 = timed("after")
print("Before:", plan1)
print("After :", plan2)
print("Index made the lookup faster:", t2 < t1)
```

## Expected Output

```output
Before: SCAN events
After : SEARCH events USING INDEX ix_events_user (user_id=?)
Index made the lookup faster: True
```

The plan changed from a full **SCAN** to a **SEARCH using the index**. Exact timings depend on the machine, so only the comparison is printed.

## Comparisons

| Clustered index | Non-clustered index |
|---|---|
| Table rows stored in index order | Separate structure with pointers |
| One per table | Many per table |
| Great for range scans on the key | Great for selective lookups |
| Usually on the primary key | On frequently filtered/joined columns |

## Common Mistakes

- Indexing every column — slows inserts and wastes space.
- Functions on indexed columns (`WHERE YEAR(order_date) = 2026`) prevent index seeks; use ranges.
- Ignoring outdated statistics.

## Interview Questions

### Q: What is an index?
> level: Basic | type: Definition | exp: Fresher

A data structure, usually a B-tree, on one or more columns that lets the database find rows quickly without scanning the entire table.

### Q: What is the difference between clustered and non-clustered indexes?
> level: Intermediate | type: Comparison | exp: 1–2 years

A clustered index determines the physical order of rows and the table is stored in it (one per table). A non-clustered index is a separate sorted structure with pointers to rows; a table can have many.

### Q: Why can too many indexes hurt?
> level: Intermediate | type: Production engineering | exp: 1–2 years

Every insert, update and delete must maintain all indexes, slowing writes and bulk loads, increasing storage and log volume. Index only columns that queries really filter, join or sort on.

## Practice

1. Rewrite `WHERE substr(order_date,1,7) = '2026-12'` as an index-friendly range.
2. Find which columns in your main query should be indexed.

## Summary

- Index = **fast lookup structure (B-tree)**.
- Clustered (one) vs non-clustered (many).
- Faster reads, slower writes — index wisely.
