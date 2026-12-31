---
id: c01-t154
title: "What is Data Transformation?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [data-engineering, transformation]
objectives:
  - "Define data transformation."
  - "List common transformations."
  - "Write set-based transformations in SQL."
prerequisites: [c01-t153]
related: [c01-t155]
glossary:
  - term: "Data transformation"
    definition: "Converting data from its source form into a structure and format suitable for analysis or use."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Data Transformation?**

## Technical Definition

**Data transformation** is **converting data from its source shape into the structure, format and meaning needed by consumers**. Common transformations: **type casting**, **standardizing** values, **filtering**, **deduplicating**, **joining/enriching**, **aggregating**, **pivoting/unpivoting**, **deriving** new columns, **flattening** nested data, and **modelling** into facts and dimensions. Done with SQL, Spark (PySpark), dbt, ADF Mapping Data Flows.

## Simple Explanation

Raw cotton becomes cloth through spinning, weaving and dyeing. Raw data becomes a useful table through cleaning, joining and summarizing.

## Why It Matters

Transformations hold the business logic: what counts as revenue, which customers are active. They must be correct, tested, documented and performant (set-based, partition-aware).

## How It Works Internally

1. Read input datasets (bronze/silver).
2. Apply row-level transformations (cast, clean, derive).
3. Combine datasets (joins, unions).
4. Apply set-level logic (group, window functions, dedupe).
5. Write output with a defined schema (MERGE/overwrite partition).

## Visual Explanation

![Transformations move data from bronze to gold](images/courses/c01/data-lake-zones.svg "Transformations move data from bronze to gold")

## Practical Implementation

Try it yourself:

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE raw_orders (id INT, cust TEXT, amount TEXT, ts TEXT);
INSERT INTO raw_orders VALUES (1,'c1','500','2026-12-01T10:00'),(2,'c2','300','2026-12-01T12:00'),
                              (2,'c2','300','2026-12-01T12:00'),(3,'c1','250','2026-12-02T09:00');
CREATE TABLE customers (cust TEXT, name TEXT, city TEXT);
INSERT INTO customers VALUES ('c1','Asha','Hyderabad'),('c2','Ravi','Pune');
""")
sql = """
WITH dedup AS (SELECT DISTINCT * FROM raw_orders),
typed AS (SELECT id, cust, CAST(amount AS REAL) AS amount, DATE(ts) AS order_date FROM dedup)
SELECT c.city, t.order_date, COUNT(*) AS orders, SUM(t.amount) AS revenue
FROM typed t JOIN customers c USING (cust)
GROUP BY c.city, t.order_date ORDER BY t.order_date, c.city
"""
for r in db.execute(sql):
    print(r)
```

## Expected Output

```output
('Hyderabad', '2026-12-01', 1, 500.0)
('Pune', '2026-12-01', 1, 300.0)
('Hyderabad', '2026-12-02', 1, 250.0)
```

Deduplicate → cast types → derive date → join (enrich) → aggregate: five common transformations in one set-based query.

## Comparisons

| Row-level (narrow) | Set-level (wide) |
|---|---|
| Cast, trim, derive column, filter | Group by, join, window, distinct |
| No data movement between partitions in Spark | Requires shuffle in Spark |
| Cheap | More expensive |

## Common Mistakes

- Row-by-row loops instead of set-based SQL/Spark.
- Business logic copied into many reports instead of one curated model.
- Transformations without tests or documentation.

## Interview Questions

### Q: What is data transformation?
> level: Basic | type: Definition | exp: Fresher

Converting data from its source form into the structure, format and meaning required for analysis — casting, cleaning, joining, aggregating and modelling.

### Q: What is the difference between narrow and wide transformations in Spark?
> level: Intermediate | type: Internal working | exp: 1–2 years

Narrow transformations (select, filter, withColumn) compute each output partition from one input partition without moving data. Wide transformations (groupBy, join, distinct) need data from many partitions and trigger a shuffle across the network.

### Q: Where should business logic live in a data platform?
> level: Intermediate | type: Architecture | exp: 1–2 years

In version-controlled, tested transformation code that builds curated (silver/gold) models — e.g., dbt/SQL or Databricks jobs — so all reports reuse one definition rather than duplicating logic in each dashboard.

## Practice

1. Add a column classifying revenue as high/low with CASE.
2. Rewrite the dedup step with ROW_NUMBER().

## Summary

- Transformation = **reshape data for its use**.
- Cast, clean, join, aggregate, model.
- Set-based, tested, documented.
