---
id: c22-t028
title: "Writing data and save modes"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [apache-spark, pyspark, writing-data-and-save-modes]
objectives:
  - Explain the concept in a short technical interview answer.
  - Understand execution mechanics and relevant syntax.
prerequisites: [c22-t027]
related: [c22-t029]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Writing data and save modes**

## Short Interview Definition

DataFrameWriter saves results with modes such as append, overwrite, errorifexists and ignore; file formats and partitioning options determine output behavior.

## Technical Definition

DataFrameWriter saves results with modes such as append, overwrite, errorifexists and ignore; file formats and partitioning options determine output behavior.

## Detailed Textbook Explanation

DataFrameWriter saves results with modes such as append, overwrite, errorifexists and ignore; file formats and partitioning options determine output behavior.

**Worked situation:** df.write.mode('overwrite').parquet(path) replaces a target path.

## Simple Explanation

Imagine a dataset too large for one computer. Spark divides work among executors, but the exact behavior depends on the operation. For this topic: df.write.mode('overwrite').parquet(path) replaces a target path.

## Why It Matters

DataFrameWriter saves results with modes such as append, overwrite, errorifexists and ignore; file formats and partitioning options determine output behavior. Knowing where computation happens, which operations trigger execution and when shuffles occur helps prevent slow or incorrect pipelines.

## How It Works Internally

1. **Input and plan:** Identify the input partitions, schema and transformation requested.
2. **Mechanism:** DataFrameWriter saves results with modes such as append, overwrite, errorifexists and ignore; file formats and partitioning options determine output behavior.
3. **Execution:** df.write.mode('overwrite').parquet(path) replaces a target path.
4. **Validation:** Inspect the logical/physical plan, task metrics, data types and output rows when applicable.

## Comparison Table

| Mode | Effect |
| --- | --- |
| append | Add records/files |
| overwrite | Replace target |
| errorifexists | Fail if exists |
| ignore | Skip if exists |

## Visual Explanation

Concept map for **Writing data and save modes**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Apache Spark & PySpark<br/>module: DataFrames"] --> T(["Writing data and save modes"])
  T --> D["What it is<br/>DataFrameWriter saves results with<br/>modes such as append, overwrite,<br/>errorifexists and ignore, file<br/>formats and ..."]
  T --> W["Why it matters<br/>DataFrameWriter saves results with<br/>modes such as append, overwrite,<br/>errorifexists and ignore, file ..."]
  D --> E["Real example<br/>df.write.mode('overwrite').parquet(path)<br/>replaces a target path."]
  D --> M["Watch out<br/>Assuming every transformation<br/>executes immediately instead of<br/>being lazy."]
```

## Real-World Example

df.write.mode('overwrite').parquet(path) replaces a target path.

## PySpark Syntax Reference

```python
from pyspark.sql import SparkSession, functions as F, Window
from pyspark.sql.types import StructType, StructField, IntegerType
# Assumes a configured SparkSession named spark and relevant DataFrames
df.write.mode("overwrite").parquet("/data/clean_orders")
```

**Runtime requirement:** PySpark and a compatible Java/Spark environment, plus the stated input tables or files, are required. This snippet was not executed here.

## Common Mistakes

- Assuming every transformation executes immediately instead of being lazy.
- Ignoring shuffles, skew, schema changes and partition counts.
- Using a Python UDF when an equivalent optimized built-in function exists.

## Troubleshooting

If a Spark job is slow or fails, inspect Spark UI stages, task duration, shuffle read/write, spills, executor memory and the physical plan. Reproduce on a small typed DataFrame, then verify correctness before tuning partitions or joins.

## Interview Questions

### Q: Writing data and save modes
> level: Basic | type: Definition

DataFrameWriter saves results with modes such as append, overwrite, errorifexists and ignore; file formats and partitioning options determine output behavior.

### Q: Explain what happens internally.
> level: Intermediate | type: Internal working

df.write.mode('overwrite').parquet(path) replaces a target path.

### Q: What would you check in production?
> level: Advanced | type: Troubleshooting

Inspect schema, partitioning, shuffle boundaries, skew, task metrics and output quality as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What is the main idea behind writing data and save modes?</summary>

**Answer:** DataFrameWriter saves results with modes such as append, overwrite, errorifexists and ignore; file formats and partitioning options determine output behavior. **Example:** df.write.mode('overwrite').parquet(path) replaces a target path.

</details>

## Practice

1. Identify the input, Spark operation and expected output.
2. Predict whether the operation triggers a shuffle or an action.
3. Explain how to verify its result using a small test dataset and Spark UI.

## Summary

- DataFrameWriter saves results with modes such as append, overwrite, errorifexists and ignore; file formats and partitioning options determine output behavior.
- df.write.mode('overwrite').parquet(path) replaces a target path.
