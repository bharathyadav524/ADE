---
id: c01-t158
title: "What is ELT?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [data-engineering, elt]
objectives:
  - "Define ELT."
  - "Explain why cloud made ELT popular."
  - "Implement ELT in SQL."
prerequisites: [c01-t157]
related: [c01-t159]
glossary:
  - term: "ELT"
    definition: "Extract, Load, Transform: raw data is loaded first and transformed inside the target platform."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is ELT?**

## Technical Definition

**ELT (Extract, Load, Transform)** **loads raw data into the target platform first** — a cloud data warehouse or lakehouse — and then **transforms it there** using the platform's scalable compute (SQL, Spark), often with tools like **dbt** or Databricks. It keeps raw data for reprocessing and separates ingestion from business logic.

## Simple Explanation

ELT is like bringing all groceries home first and cooking later in your own big kitchen whenever you decide what to make.

## Why It Matters

Modern cloud platforms (Databricks, Snowflake, Synapse, Fabric) favour ELT: cheap storage, elastic compute, and the medallion architecture (bronze raw → silver → gold) is ELT in practice.

## How It Works Internally

1. **Extract** from sources with simple copy tools.
2. **Load** raw data as-is into bronze/staging.
3. **Transform** with SQL/Spark inside the platform into silver and gold.
4. Re-run transformations anytime from stored raw data.
5. Version transformations as code (dbt, notebooks) with tests.

## Visual Explanation

![ELT loads raw first](images/courses/c01/etl-vs-elt.svg "ELT loads raw first")

## Practical Implementation

Try it yourself:

```python
import sqlite3, json
lake = sqlite3.connect(":memory:")
lake.execute("CREATE TABLE bronze_events (payload TEXT)")          # load raw JSON as-is
events = [{"user": "asha", "action": "view", "lesson": "c01-t158"},
          {"user": "ravi", "action": "complete", "lesson": "c01-t157"},
          {"user": "asha", "action": "complete", "lesson": "c01-t158"}]
lake.executemany("INSERT INTO bronze_events VALUES (?)", [(json.dumps(e),) for e in events])

lake.execute("""CREATE TABLE silver_events AS
SELECT json_extract(payload, '$.user') AS user, json_extract(payload, '$.action') AS action,
       json_extract(payload, '$.lesson') AS lesson FROM bronze_events""")
lake.execute("""CREATE TABLE gold_completions AS
SELECT user, COUNT(*) AS completed FROM silver_events WHERE action = 'complete' GROUP BY user""")
print(lake.execute("SELECT * FROM gold_completions ORDER BY user").fetchall())
print("Raw rows kept for reprocessing:", lake.execute("SELECT COUNT(*) FROM bronze_events").fetchone()[0])
```

## Expected Output

```output
[('asha', 1), ('ravi', 1)]
Raw rows kept for reprocessing: 3
```

## Comparisons

| Point | ETL | ELT |
|---|---|---|
| Transform location | Separate engine | Inside target platform |
| Raw data kept | Usually not | Yes (bronze) |
| Scalability | Limited by ETL server | Elastic cloud compute |
| Typical tools | SSIS, Informatica | dbt, Databricks, Snowflake |

## Common Mistakes

- Loading sensitive raw data without access controls.
- Letting bronze become a swamp with no catalog or retention.
- Transforming in BI tools instead of the platform.

## Interview Questions

### Q: What is ELT?
> level: Basic | type: Definition | exp: Fresher

Extract, Load, Transform: raw data is loaded into the target platform first and transformed there using its compute.

### Q: What is the difference between ETL and ELT?
> level: Basic | type: Comparison | exp: Fresher

ETL transforms data in a separate engine before loading clean data. ELT loads raw data first and transforms inside the warehouse/lakehouse, keeping raw data and using scalable cloud compute.

### Q: Why did ELT become popular with cloud platforms?
> level: Intermediate | type: Conceptual | exp: 1–2 years

Cheap scalable storage and elastic compute make it practical to store raw data and transform in-platform; SQL-based tools like dbt made transformations versioned and testable; and reprocessing from raw is easy when logic changes.

## Practice

1. Add a silver rule that drops events without a lesson.
2. Draw your platform as bronze/silver/gold.

## Summary

- ELT = **load raw, transform in platform**.
- Keeps raw data; scales with cloud compute.
- Medallion architecture is ELT.
