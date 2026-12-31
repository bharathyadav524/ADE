---
id: c01-t151
title: "What is a Dataset?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [data-engineering, dataset]
objectives:
  - "Define a dataset and its metadata."
  - "Profile a dataset."
  - "Describe dataset grain and partitioning."
prerequisites: [c01-t150]
related: [c01-t152]
glossary:
  - term: "Dataset"
    definition: "A collection of related data organized for a purpose, such as a table, a set of files or a data frame."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Dataset?**

## Technical Definition

A **dataset** is a **collection of related data organized for a specific purpose** — a database table, a folder of Parquet files, a CSV, a DataFrame or an API extract. It has **schema** (columns and types), **grain** (what one row represents), **size**, **lineage** (where it came from), **owner**, **freshness** and **quality** characteristics. In Azure Data Factory, a "dataset" is also the named reference to the data used by activities.

## Simple Explanation

A dataset is one well-defined collection like "all December orders, one row per order" — not a random pile of files.

## Why It Matters

Data engineers produce and consume datasets daily. Clear grain and documentation prevent double counting; metadata (owner, schema, refresh time) in a catalog (Purview, Unity Catalog) makes datasets discoverable and trustworthy.

## How It Works Internally

1. Define purpose and **grain** (one row = one order line? one order? one day per store?).
2. Define schema, keys and partitioning (e.g. by `order_date`).
3. Load and **profile**: counts, nulls, distinct values, ranges.
4. Register metadata: owner, description, refresh schedule, lineage.
5. Version or snapshot it when reproducibility matters (Delta time travel).

## Visual Explanation

![Dataset grain](images/courses/c01/dataset-grain.svg "Dataset grain")

## Practical Implementation

Try it yourself:

```python
import csv, io, statistics

data = io.StringIO("""order_id,city,amount,order_date
101,Hyderabad,500,2026-12-01
102,Pune,,2026-12-01
103,Hyderabad,250,2026-12-02
104,Chennai,900,2026-12-02
104,Chennai,900,2026-12-02
""")
rows = list(csv.DictReader(data))
amounts = [float(r["amount"]) for r in rows if r["amount"]]
ids = [r["order_id"] for r in rows]
print("Rows:", len(rows), "| Columns:", list(rows[0].keys()))
print("Null amount:", sum(1 for r in rows if not r["amount"]))
print("Duplicate order_id:", len(ids) - len(set(ids)))
print("Distinct cities:", sorted({r["city"] for r in rows}))
print("Amount min/median/max:", min(amounts), statistics.median(amounts), max(amounts))
```

## Expected Output

```output
Rows: 5 | Columns: ['order_id', 'city', 'amount', 'order_date']
Null amount: 1
Duplicate order_id: 1
Distinct cities: ['Chennai', 'Hyderabad', 'Pune']
Amount min/median/max: 250.0 700.0 900.0
```

Profiling revealed a missing amount and a duplicate order — the grain "one row per order" is violated until cleaned.

## Comparisons

| Dataset | Database |
|---|---|
| One collection for a purpose | System holding many datasets |
| `sales_2026_12.parquet`, `dim_customer` | `SalesDB` |
| Has grain, owner, schema | Has DBMS, users, security |

## Common Mistakes

- Unclear grain → joins multiply rows and totals are wrong.
- No owner or description — nobody knows if it can be trusted.
- Overwriting datasets without history.

## Interview Questions

### Q: What is a dataset?
> level: Basic | type: Definition | exp: Fresher

A collection of related data organized for a purpose — a table, set of files or DataFrame — with a schema, grain and metadata.

### Q: What is the grain of a dataset and why does it matter?
> level: Intermediate | type: Conceptual | exp: 1–2 years

Grain is what one row represents (one order, one order line, one customer per day). It determines valid aggregations and joins; mixing grains causes double counting.

### Q: What metadata should a production dataset have?
> level: Intermediate | type: Production engineering | exp: 1–2 years

Owner, description, schema with column descriptions, grain, keys, source and lineage, refresh schedule/SLA, data classification (PII), quality checks and location, registered in a catalog such as Purview or Unity Catalog.

## Practice

1. Write the grain of three tables you know.
2. Add a check that each order_date is a valid date.

## Summary

- Dataset = **organized collection for a purpose**.
- Know its grain, schema, owner, lineage.
- Profile before use.
