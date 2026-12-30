---
id: c22-t024
title: "Creating DataFrames"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [apache-spark, pyspark, creating-dataframes]
objectives:
  - Explain the concept in a short technical interview answer.
  - Understand execution mechanics and relevant syntax.
prerequisites: [c22-t023]
related: [c22-t025]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Creating DataFrames**

## Short Interview Definition

PySpark DataFrames can be created from local rows, RDDs, files or queries using SparkSession.createDataFrame and reader APIs.

## Technical Definition

PySpark DataFrames can be created from local rows, RDDs, files or queries using SparkSession.createDataFrame and reader APIs.

## Detailed Textbook Explanation

PySpark DataFrames can be created from local rows, RDDs, files or queries using SparkSession.createDataFrame and reader APIs.

**Worked situation:** spark.createDataFrame([(1,20)], ['id','amount']) creates two columns.

## Simple Explanation

Imagine a dataset too large for one computer. Spark divides work among executors, but the exact behavior depends on the operation. For this topic: spark.createDataFrame([(1,20)], ['id','amount']) creates two columns.

## Why It Matters

PySpark DataFrames can be created from local rows, RDDs, files or queries using SparkSession.createDataFrame and reader APIs. Knowing where computation happens, which operations trigger execution and when shuffles occur helps prevent slow or incorrect pipelines.

## How It Works Internally

1. **Input and plan:** Identify the input partitions, schema and transformation requested.
2. **Mechanism:** PySpark DataFrames can be created from local rows, RDDs, files or queries using SparkSession.createDataFrame and reader APIs.
3. **Execution:** spark.createDataFrame([(1,20)], ['id','amount']) creates two columns.
4. **Validation:** Inspect the logical/physical plan, task metrics, data types and output rows when applicable.

## Visual Explanation

Concept map for **Creating DataFrames**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Apache Spark & PySpark<br/>module: DataFrames"] --> T(["Creating DataFrames"])
  T --> D["What it is<br/>PySpark DataFrames can be created<br/>from local rows, RDDs, files or<br/>queries using<br/>SparkSession.createDataFrame and<br/>reader ..."]
  T --> W["Why it matters<br/>PySpark DataFrames can be created<br/>from local rows, RDDs, files or<br/>queries using ..."]
  D --> E["Real example<br/>spark.createDataFrame((1,20),<br/>'id','amount') creates two<br/>columns."]
  D --> M["Watch out<br/>Assuming every transformation<br/>executes immediately instead of<br/>being lazy."]
```

## Real-World Example

spark.createDataFrame([(1,20)], ['id','amount']) creates two columns.

## PySpark Syntax Reference

```python
from pyspark.sql import SparkSession, functions as F, Window
from pyspark.sql.types import StructType, StructField, IntegerType
# Assumes a configured SparkSession named spark and relevant DataFrames
df = spark.createDataFrame([(1, 20), (2, 30)], ["id", "amount"])
```

**Runtime requirement:** PySpark and a compatible Java/Spark environment, plus the stated input tables or files, are required. This snippet was not executed here.

## Common Mistakes

- Assuming every transformation executes immediately instead of being lazy.
- Ignoring shuffles, skew, schema changes and partition counts.
- Using a Python UDF when an equivalent optimized built-in function exists.

## Troubleshooting

If a Spark job is slow or fails, inspect Spark UI stages, task duration, shuffle read/write, spills, executor memory and the physical plan. Reproduce on a small typed DataFrame, then verify correctness before tuning partitions or joins.

## Interview Questions

### Q: Creating DataFrames
> level: Basic | type: Definition

PySpark DataFrames can be created from local rows, RDDs, files or queries using SparkSession.createDataFrame and reader APIs.

### Q: Explain what happens internally.
> level: Intermediate | type: Internal working

spark.createDataFrame([(1,20)], ['id','amount']) creates two columns.

### Q: What would you check in production?
> level: Advanced | type: Troubleshooting

Inspect schema, partitioning, shuffle boundaries, skew, task metrics and output quality as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What is the main idea behind creating dataframes?</summary>

**Answer:** PySpark DataFrames can be created from local rows, RDDs, files or queries using SparkSession.createDataFrame and reader APIs. **Example:** spark.createDataFrame([(1,20)], ['id','amount']) creates two columns.

</details>

## Practice

1. Identify the input, Spark operation and expected output.
2. Predict whether the operation triggers a shuffle or an action.
3. Explain how to verify its result using a small test dataset and Spark UI.

## Summary

- PySpark DataFrames can be created from local rows, RDDs, files or queries using SparkSession.createDataFrame and reader APIs.
- spark.createDataFrame([(1,20)], ['id','amount']) creates two columns.
