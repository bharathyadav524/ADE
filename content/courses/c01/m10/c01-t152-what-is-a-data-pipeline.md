---
id: c01-t152
title: "What is a Data Pipeline?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [data-engineering, pipeline]
objectives:
  - "Define a data pipeline."
  - "Describe stages, orchestration and monitoring."
  - "Build a mini pipeline."
prerequisites: [c01-t151]
related: [c01-t153]
glossary:
  - term: "Data pipeline"
    definition: "An automated sequence of steps that moves data from sources, transforms it and delivers it to destinations."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Data Pipeline?**

## Technical Definition

A **data pipeline** is an **automated series of steps that moves data from one or more sources to one or more destinations**, usually **ingesting, storing, transforming, validating and serving** it along the way. Pipelines are **orchestrated** (scheduled or event-triggered, with dependencies) by tools like **Azure Data Factory, Fabric pipelines, Airflow or Databricks Workflows**, and are **monitored** for failures, duration and data quality.

## Simple Explanation

A data pipeline is a water-supply system: water is collected from sources, cleaned at a treatment plant, stored in tanks, and delivered to every tap — automatically, every day.

## Why It Matters

Building and running pipelines is the core job of a data engineer. Good pipelines are **idempotent** (safe to rerun), **incremental**, **observable** and **tested**.

## How It Works Internally

1. **Trigger**: schedule (daily 2 AM), event (file arrived) or manual.
2. **Extract/ingest** from sources into raw storage.
3. **Transform**: clean, join, aggregate into curated tables.
4. **Validate**: counts, schema, business rules.
5. **Load/serve** to warehouse, BI, APIs.
6. **Monitor and alert** on failure or late data.

## Visual Explanation

![Stages of a data pipeline](images/courses/c01/data-pipeline.svg "Stages of a data pipeline")

## Practical Implementation

Try it yourself:

```python
import csv, io, json, sqlite3

def extract():
    return list(csv.DictReader(io.StringIO("id,city,amount\n1,hyderabad,500\n2,Pune,abc\n3,PUNE,300\n")))

def transform(rows):
    good, bad = [], []
    for r in rows:
        try:
            good.append((int(r["id"]), r["city"].strip().title(), float(r["amount"])))
        except ValueError:
            bad.append(r)
    return good, bad

def load(rows):
    db = sqlite3.connect(":memory:")
    db.execute("CREATE TABLE sales (id INT PRIMARY KEY, city TEXT, amount REAL)")
    db.executemany("INSERT OR REPLACE INTO sales VALUES (?, ?, ?)", rows)
    return db

raw = extract()
good, bad = transform(raw)
db = load(good)
print(json.dumps({"read": len(raw), "loaded": len(good), "rejected": len(bad)}))
print(db.execute("SELECT city, SUM(amount) FROM sales GROUP BY city").fetchall())
```

## Expected Output

```output
{"read": 3, "loaded": 2, "rejected": 1}
[('Hyderabad', 500.0), ('Pune', 300.0)]
```

## Comparisons

| Data pipeline | ETL |
|---|---|
| Any automated data movement/processing | A specific pattern: extract, transform, load |
| Can be streaming, ELT, reverse ETL | Traditionally batch |
| Broader term | One kind of pipeline |

## Common Mistakes

- Non-idempotent loads that duplicate data on rerun.
- No alerting — failures noticed by business users first.
- One huge pipeline that cannot be restarted from the failed step.

## Interview Questions

### Q: What is a data pipeline?
> level: Basic | type: Definition | exp: Fresher

An automated sequence of steps that moves data from sources to destinations, typically ingesting, transforming, validating and serving it, orchestrated and monitored.

### Q: What does idempotent mean for a pipeline?
> level: Intermediate | type: Production engineering | exp: 1–2 years

Running it multiple times for the same input/period gives the same final result without duplicates — achieved with MERGE/upsert on keys, partition overwrite, or delete-then-insert per batch.

### Q: How would you design a daily sales pipeline in Azure?
> level: Intermediate | type: Architecture | exp: 1–2 years

ADF triggers daily; copy activity ingests incrementally from source to ADLS bronze; Databricks notebooks clean to silver and aggregate to gold Delta tables with MERGE; data-quality checks; Power BI reads gold; logging to Log Analytics with alerts; all code in Git with CI/CD.

## Practice

1. Make the load idempotent and run it twice.
2. Add a step that writes rejected rows to a quarantine table.

## Summary

- Pipeline = **automated source → transform → destination**.
- Orchestrate, validate, monitor.
- Idempotent, incremental, observable.
