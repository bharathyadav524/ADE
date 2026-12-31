---
id: c01-t162
title: "What is a Data Lake?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [data-engineering, data-lake]
objectives:
  - "Define a data lake."
  - "Explain zones and file layout."
  - "Avoid the data swamp."
prerequisites: [c01-t161]
related: [c01-t163]
glossary:
  - term: "Data lake"
    definition: "A centralized repository on low-cost object storage that holds raw and processed data of any format at any scale."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is a Data Lake?**

## Technical Definition

A **data lake** is a **centralized repository on scalable, low-cost object storage** (Azure Data Lake Storage Gen2, Amazon S3) that stores **data of any type and format** — structured, semi-structured and unstructured — **in its native form**, using **schema-on-read**. It is organized into **zones** (raw/bronze, cleansed/silver, curated/gold) and folders/partitions (e.g. `/sales/year=2026/month=12/`). Without governance it becomes a **data swamp**.

## Simple Explanation

A data lake is a huge, cheap storage lake where every stream (source) pours water in as it is; you filter and bottle it later as needed.

## Why It Matters

ADLS Gen2 is the foundation of Azure data platforms: ADF lands data there, Databricks/Synapse process it, and Delta Lake tables live there. Designing folder structure, partitioning, file sizes and access control is a core data engineering task.

## How It Works Internally

1. Sources land files in the raw zone unchanged (with load metadata).
2. Hierarchical namespace provides real folders and ACLs (ADLS Gen2).
3. Processing engines read files, apply schema and write to silver/gold.
4. Partition folders allow engines to skip irrelevant data.
5. A catalog (Unity Catalog, Purview) documents datasets and permissions.

## Visual Explanation

![Zones of a data lake](images/courses/c01/data-lake-zones.svg "Zones of a data lake")

## Practical Implementation

Try it yourself:

```python
from pathlib import Path
import json

lake = Path("lake")
for zone, name, content in [
    ("bronze", "sales/2026/12/31/orders_0700.json", json.dumps([{"id": 1, "amount": "500"}])),
    ("silver", "sales/order_date=2026-12-31/part-0000.csv", "id,amount\n1,500.0\n"),
    ("gold",   "sales_daily/order_date=2026-12-31/part-0000.csv", "order_date,revenue\n2026-12-31,500.0\n"),
]:
    p = lake / zone / name
    p.parent.mkdir(parents=True, exist_ok=True); p.write_text(content)

for f in sorted(lake.rglob("*.*")):
    print(f.as_posix())
wanted = [p.as_posix() for p in lake.glob("silver/sales/order_date=2026-12-31/*")]
print("Partition pruning reads only:", wanted)
```

## Expected Output

```output
lake/bronze/sales/2026/12/31/orders_0700.json
lake/gold/sales_daily/order_date=2026-12-31/part-0000.csv
lake/silver/sales/order_date=2026-12-31/part-0000.csv
Partition pruning reads only: ['lake/silver/sales/order_date=2026-12-31/part-0000.csv']
```

## Comparisons

| Data lake | Data warehouse |
|---|---|
| Any format, raw + processed | Structured, modelled |
| Schema-on-read | Schema-on-write |
| Cheap object storage | Optimized analytical engine |
| Data science, ML, staging | BI, reporting |

## Common Mistakes

- No zones/naming standards → data swamp.
- Millions of tiny files.
- Broad access to raw zone with sensitive data.

## Interview Questions

### Q: What is a data lake?
> level: Basic | type: Definition | exp: Fresher

A centralized repository on low-cost object storage that stores structured, semi-structured and unstructured data in native formats at any scale, using schema-on-read.

### Q: What is the difference between a data lake and a data warehouse?
> level: Basic | type: Comparison | exp: Fresher

A lake stores raw and processed data of any format cheaply with schema-on-read; a warehouse stores structured, modelled data with schema-on-write in an engine optimized for BI queries.

### Q: What is a data swamp and how do you prevent it?
> level: Intermediate | type: Production engineering | exp: 1–2 years

A lake where data is undocumented, duplicated, low-quality and untrusted. Prevent it with zones and naming standards, a data catalog with owners, quality checks, retention policies, access control and lineage.

## Practice

1. Design a folder layout for three source systems.
2. Explain why `year=/month=` folders speed up queries.

## Summary

- Lake = **cheap storage for any data, schema-on-read**.
- Zones: bronze → silver → gold.
- Governance prevents the swamp.
