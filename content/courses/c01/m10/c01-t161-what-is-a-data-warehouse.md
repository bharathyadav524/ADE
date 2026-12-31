---
id: c01-t161
title: "What is a Data Warehouse?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [data-engineering, data-warehouse]
objectives:
  - "Define a data warehouse."
  - "Explain star schema, facts and dimensions."
  - "Query a star schema."
prerequisites: [c01-t160]
related: [c01-t162]
glossary:
  - term: "Data warehouse"
    definition: "A central repository of integrated, historical, structured data optimized for analytics and reporting."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Data Warehouse?**

## Technical Definition

A **data warehouse** is a **central repository of integrated, cleaned, historical data** from many sources, **organized for analytical queries and reporting** rather than transactions. Bill Inmon described it as **subject-oriented, integrated, time-variant and non-volatile**. Data is usually modelled as **star schemas** (Kimball) with **fact** and **dimension** tables, stored in columnar, massively parallel engines: Azure Synapse dedicated SQL pool, Fabric Warehouse, Snowflake, BigQuery, Redshift.

## Simple Explanation

Operational systems are busy shop counters. The data warehouse is the head office archive where all branches' records are cleaned, combined and kept for years so managers can analyze trends.

## Why It Matters

Most BI dashboards read from a warehouse or a lakehouse gold layer. Data engineers design dimensional models, load facts and slowly changing dimensions, and tune performance (distribution, partitioning, columnstore).

## How It Works Internally

1. ETL/ELT loads data from sources into staging.
2. Dimensions are loaded/updated first (with surrogate keys, SCD history).
3. Facts are loaded with foreign keys to dimensions.
4. Columnar storage and MPP engines scan large data in parallel.
5. BI tools query aggregates across dimensions.

## Visual Explanation

![Star schema](images/courses/c01/star-schema.svg "Star schema")

## Practical Implementation

Try it yourself:

```python
import sqlite3
dw = sqlite3.connect(":memory:")
dw.executescript("""
CREATE TABLE dim_product (product_key INT PRIMARY KEY, name TEXT, category TEXT);
CREATE TABLE dim_date (date_key INT PRIMARY KEY, month TEXT);
CREATE TABLE fact_sales (date_key INT, product_key INT, qty INT, amount REAL);
INSERT INTO dim_product VALUES (1,'Pen','Stationery'),(2,'Notebook','Stationery'),(3,'Laptop','Electronics');
INSERT INTO dim_date VALUES (20261130,'2026-11'),(20261201,'2026-12');
INSERT INTO fact_sales VALUES (20261130,1,10,100),(20261201,2,5,250),(20261201,3,1,55000),(20261201,1,20,200);
""")
q = """SELECT d.month, p.category, SUM(f.qty) qty, SUM(f.amount) revenue
FROM fact_sales f JOIN dim_product p USING (product_key) JOIN dim_date d USING (date_key)
GROUP BY d.month, p.category ORDER BY d.month, revenue DESC"""
for r in dw.execute(q):
    print(r)
```

## Expected Output

```output
('2026-11', 'Stationery', 10, 100.0)
('2026-12', 'Electronics', 1, 55000.0)
('2026-12', 'Stationery', 25, 450.0)
```

## Comparisons

| OLTP database | Data warehouse |
|---|---|
| Run the business (transactions) | Analyze the business |
| Current data | Historical data |
| Normalized | Dimensional (star) |
| Many small reads/writes | Large scans and aggregations |
| Row store | Columnar, MPP |

## Common Mistakes

- Running heavy reports directly on OLTP systems.
- Facts and dimensions at mismatched grain.
- No history handling for changing dimensions (SCD).

## Interview Questions

### Q: What is a data warehouse?
> level: Basic | type: Definition | exp: Fresher

A central repository of integrated, historical, cleaned data from multiple sources, modelled and optimized for analytics and reporting.

### Q: What are fact and dimension tables?
> level: Basic | type: Conceptual | exp: Fresher

Fact tables store measurable events (quantity, amount) at a defined grain with keys to dimensions. Dimension tables store descriptive attributes (product, customer, date) used to filter and group facts.

### Q: What is a slowly changing dimension Type 2?
> level: Intermediate | type: Internal working | exp: 1–2 years

A technique that keeps history by inserting a new row with a new surrogate key whenever a tracked attribute changes, with effective-from/to dates and a current flag, so facts link to the attribute values valid at that time.

## Practice

1. Add a dim_store and revenue by region.
2. Write the SCD2 columns you would add to dim_customer.

## Summary

- Warehouse = **integrated historical data for analytics**.
- Star schema: facts + dimensions.
- Columnar, MPP engines; SCD for history.
