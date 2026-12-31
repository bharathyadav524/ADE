---
id: c01-t157
title: "What is ETL?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [data-engineering, etl]
objectives:
  - "Define ETL."
  - "Describe each phase and tools."
  - "Know when ETL is preferred."
prerequisites: [c01-t156]
related: [c01-t158]
glossary:
  - term: "ETL"
    definition: "Extract, Transform, Load: data is transformed in a processing layer before being loaded into the target."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is ETL?**

## Technical Definition

**ETL (Extract, Transform, Load)** is a data integration pattern where data is **extracted** from sources, **transformed in a separate processing engine** (staging server, ETL tool, Spark) — cleaned, joined, aggregated, conformed — and then **loaded** in its final form into the target, typically a **data warehouse**. Classic tools: SSIS, Informatica, Talend, ADF Mapping Data Flows.

## Simple Explanation

ETL is like preparing a meal in the kitchen and serving only the finished plate to the dining table.

## Why It Matters

Many enterprise warehouses were built with ETL, and data engineers maintain or migrate them. ETL is still preferred when data must be masked or filtered before landing in the target, or when the target cannot transform efficiently.

## How It Works Internally

1. **Extract** full or incremental data from sources.
2. Land in a staging area of the ETL engine.
3. **Transform**: cleanse, conform, look up keys, apply business rules.
4. **Load** into dimension and fact tables (SCD handling, surrogate keys).
5. Log row counts and errors.

## Visual Explanation

![ETL transforms before loading](images/courses/c01/etl-vs-elt.svg "ETL transforms before loading")

## Practical Implementation

Try it yourself:

```python
import csv, io, sqlite3

def extract():
    return list(csv.DictReader(io.StringIO("emp,salary,pan\nAsha,85000,ABCDE1234F\nRavi,72000,PQRSX5678K\n")))

def transform(rows):
    out = []
    for r in rows:
        band = "A" if int(r["salary"]) >= 80000 else "B"
        masked = r["pan"][:2] + "******" + r["pan"][-2:]          # sensitive data masked BEFORE load
        out.append((r["emp"], band, masked))
    return out

def load(rows):
    wh = sqlite3.connect(":memory:")
    wh.execute("CREATE TABLE dim_employee (name TEXT, salary_band TEXT, pan_masked TEXT)")
    wh.executemany("INSERT INTO dim_employee VALUES (?, ?, ?)", rows)
    return wh

wh = load(transform(extract()))
print(wh.execute("SELECT * FROM dim_employee").fetchall())
```

## Expected Output

```output
[('Asha', 'A', 'AB******4F'), ('Ravi', 'B', 'PQ******8K')]
```

The raw PAN never reaches the warehouse — a key reason to transform before loading.

## Comparisons

| ETL | ELT |
|---|---|
| Transform before load | Load raw, then transform in target |
| Separate engine | Warehouse/lakehouse compute |
| Target stores only clean data | Raw + clean both stored |
| Good for masking, limited targets | Good for cloud scale, reprocessing |

## Common Mistakes

- ETL server becoming a bottleneck as data grows.
- Losing raw data, so reprocessing after a logic bug is impossible.
- Complex logic hidden in GUI tools without version control.

## Interview Questions

### Q: What is ETL?
> level: Basic | type: Definition | exp: Fresher

Extract, Transform, Load: extract data from sources, transform it in a separate engine, then load the finished data into a target such as a data warehouse.

### Q: When would you choose ETL over ELT?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

When sensitive data must be masked or filtered before reaching the target, when the target has limited compute, for strict compliance, or when integrating with legacy ETL platforms.

### Q: What tools are used for ETL in Azure?
> level: Basic | type: Conceptual | exp: Fresher

Azure Data Factory (Copy + Mapping Data Flows), SSIS in ADF (Azure-SSIS IR), Databricks/Spark jobs, and third-party tools like Informatica.

## Practice

1. Add a transform that converts salary to annual INR lakhs.
2. List the ETL steps of one report you know.

## Summary

- ETL = **transform first, then load**.
- Separate engine; clean data in target.
- Good for masking and legacy warehouses.
