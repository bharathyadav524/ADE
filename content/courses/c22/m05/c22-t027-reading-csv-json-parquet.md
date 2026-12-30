---
id: c22-t027
title: "Reading CSV, JSON, Parquet"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [apache-spark, pyspark, reading-csv-json-parquet]
objectives:
  - Explain the concept in a short technical interview answer.
  - Understand execution mechanics and relevant syntax.
prerequisites: [c22-t026]
related: [c22-t028]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Reading CSV, JSON, Parquet**

## Short Interview Definition

Spark readers load CSV, JSON and Parquet through format-specific options; explicit schemas improve correctness and avoid costly inference.

## Technical Definition

Spark readers load CSV, JSON and Parquet through format-specific options; explicit schemas improve correctness and avoid costly inference.

## Detailed Textbook Explanation

Spark readers load CSV, JSON and Parquet through format-specific options; explicit schemas improve correctness and avoid costly inference.

**Worked situation:** spark.read.schema(schema).csv(path) reads typed records.

## Simple Explanation

Imagine a dataset too large for one computer. Spark divides work among executors, but the exact behavior depends on the operation. For this topic: spark.read.schema(schema).csv(path) reads typed records.

## Why It Matters

Spark readers load CSV, JSON and Parquet through format-specific options; explicit schemas improve correctness and avoid costly inference. Knowing where computation happens, which operations trigger execution and when shuffles occur helps prevent slow or incorrect pipelines.

## How It Works Internally

1. **Input and plan:** Identify the input partitions, schema and transformation requested.
2. **Mechanism:** Spark readers load CSV, JSON and Parquet through format-specific options; explicit schemas improve correctness and avoid costly inference.
3. **Execution:** spark.read.schema(schema).csv(path) reads typed records.
4. **Validation:** Inspect the logical/physical plan, task metrics, data types and output rows when applicable.

## Visual Explanation

This diagram shows how **Reading CSV, JSON, Parquet** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  subgraph ROW["Row-based (CSV, Avro)"]
    R1["1, Asha, 500"]
    R2["2, Ravi, 300"]
  end
  subgraph COL["Columnar (Parquet, ORC)"]
    C1["id: 1, 2"]
    C2["name: Asha, Ravi"]
    C3["amount: 500, 300"]
  end
  Q["SUM(amount)"] -->|"reads only amount column"| C3
```

## Comparison Table

| Format | Reader | Schema |
| --- | --- | --- |
| CSV | spark.read.csv | Supply schema |
| JSON | spark.read.json | Nested schema |
| Parquet | spark.read.parquet | Embedded schema |

## Real-World Example

spark.read.schema(schema).csv(path) reads typed records.

## PySpark Syntax Reference

```python
from pyspark.sql import SparkSession, functions as F, Window
from pyspark.sql.types import StructType, StructField, IntegerType
# Assumes a configured SparkSession named spark and relevant DataFrames
df = spark.read.schema(schema).option("header", True).csv("/data/orders.csv")
```

**Runtime requirement:** PySpark and a compatible Java/Spark environment, plus the stated input tables or files, are required. This snippet was not executed here.

## Common Mistakes

- Assuming every transformation executes immediately instead of being lazy.
- Ignoring shuffles, skew, schema changes and partition counts.
- Using a Python UDF when an equivalent optimized built-in function exists.

## Troubleshooting

If a Spark job is slow or fails, inspect Spark UI stages, task duration, shuffle read/write, spills, executor memory and the physical plan. Reproduce on a small typed DataFrame, then verify correctness before tuning partitions or joins.

## Interview Questions

### Q: Reading CSV, JSON, Parquet
> level: Basic | type: Definition

Spark readers load CSV, JSON and Parquet through format-specific options; explicit schemas improve correctness and avoid costly inference.

### Q: Explain what happens internally.
> level: Intermediate | type: Internal working

spark.read.schema(schema).csv(path) reads typed records.

### Q: What would you check in production?
> level: Advanced | type: Troubleshooting

Inspect schema, partitioning, shuffle boundaries, skew, task metrics and output quality as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What is the main idea behind reading csv, json, parquet?</summary>

**Answer:** Spark readers load CSV, JSON and Parquet through format-specific options; explicit schemas improve correctness and avoid costly inference. **Example:** spark.read.schema(schema).csv(path) reads typed records.

</details>

## Practice

1. Identify the input, Spark operation and expected output.
2. Predict whether the operation triggers a shuffle or an action.
3. Explain how to verify its result using a small test dataset and Spark UI.

## Summary

- Spark readers load CSV, JSON and Parquet through format-specific options; explicit schemas improve correctness and avoid costly inference.
- spark.read.schema(schema).csv(path) reads typed records.
