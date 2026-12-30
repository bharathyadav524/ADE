---
id: c22-t050
title: "Partition pruning"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [apache-spark, pyspark, partition-pruning]
objectives:
  - Explain the concept in a short technical interview answer.
  - Understand execution mechanics and relevant syntax.
prerequisites: [c22-t049]
related: [c22-t051]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Partition pruning**

## Short Interview Definition

Partition pruning skips storage partitions that cannot match a query predicate, reducing file scanning when metadata and filters support it.

## Technical Definition

Partition pruning skips storage partitions that cannot match a query predicate, reducing file scanning when metadata and filters support it.

## Detailed Textbook Explanation

Partition pruning skips storage partitions that cannot match a query predicate, reducing file scanning when metadata and filters support it.

**Worked situation:** A date filter reads only order_date=2026-12-09 files.

## Simple Explanation

Imagine a dataset too large for one computer. Spark divides work among executors, but the exact behavior depends on the operation. For this topic: A date filter reads only order_date=2026-12-09 files.

## Why It Matters

Partition pruning skips storage partitions that cannot match a query predicate, reducing file scanning when metadata and filters support it. Knowing where computation happens, which operations trigger execution and when shuffles occur helps prevent slow or incorrect pipelines.

## How It Works Internally

1. **Input and plan:** Identify the input partitions, schema and transformation requested.
2. **Mechanism:** Partition pruning skips storage partitions that cannot match a query predicate, reducing file scanning when metadata and filters support it.
3. **Execution:** A date filter reads only order_date=2026-12-09 files.
4. **Validation:** Inspect the logical/physical plan, task metrics, data types and output rows when applicable.

## Visual Explanation

This diagram shows how **Partition pruning** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  subgraph BEFORE["skewed partitions"]
    P1["P1: 9M rows (key 'IN')"]
    P2["P2: 0.5M"]
    P3["P3: 0.5M"]
  end
  BEFORE --> FIX["salting / AQE skew join / broadcast small table"]
  FIX --> AFTER["balanced partitions ~3.3M each"]
  NOTE["repartition(n): full shuffle<br/>coalesce(n): merge, no full shuffle"] -.-> FIX
```

## Real-World Example

A date filter reads only order_date=2026-12-09 files.

## PySpark Syntax Reference

```python
from pyspark.sql import SparkSession, functions as F, Window
from pyspark.sql.types import StructType, StructField, IntegerType
# Assumes a configured SparkSession named spark and relevant DataFrames
spark.read.parquet("/data/orders").filter(F.col("order_date") == "2026-12-09")
```

**Runtime requirement:** PySpark and a compatible Java/Spark environment, plus the stated input tables or files, are required. This snippet was not executed here.

## Common Mistakes

- Assuming every transformation executes immediately instead of being lazy.
- Ignoring shuffles, skew, schema changes and partition counts.
- Using a Python UDF when an equivalent optimized built-in function exists.

## Troubleshooting

If a Spark job is slow or fails, inspect Spark UI stages, task duration, shuffle read/write, spills, executor memory and the physical plan. Reproduce on a small typed DataFrame, then verify correctness before tuning partitions or joins.

## Interview Questions

### Q: Partition pruning
> level: Basic | type: Definition

Partition pruning skips storage partitions that cannot match a query predicate, reducing file scanning when metadata and filters support it.

### Q: Explain what happens internally.
> level: Intermediate | type: Internal working

A date filter reads only order_date=2026-12-09 files.

### Q: What would you check in production?
> level: Advanced | type: Troubleshooting

Inspect schema, partitioning, shuffle boundaries, skew, task metrics and output quality as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What is the main idea behind partition pruning?</summary>

**Answer:** Partition pruning skips storage partitions that cannot match a query predicate, reducing file scanning when metadata and filters support it. **Example:** A date filter reads only order_date=2026-12-09 files.

</details>

## Practice

1. Identify the input, Spark operation and expected output.
2. Predict whether the operation triggers a shuffle or an action.
3. Explain how to verify its result using a small test dataset and Spark UI.

## Summary

- Partition pruning skips storage partitions that cannot match a query predicate, reducing file scanning when metadata and filters support it.
- A date filter reads only order_date=2026-12-09 files.
