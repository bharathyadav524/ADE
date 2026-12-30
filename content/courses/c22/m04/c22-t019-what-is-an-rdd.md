---
id: c22-t019
title: "What is an RDD?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [apache-spark, pyspark, what-is-an-rdd]
objectives:
  - Explain the concept in a short technical interview answer.
  - Understand execution mechanics and relevant syntax.
prerequisites: [c22-t018]
related: [c22-t020]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**What is an RDD?**

## Short Interview Definition

A Resilient Distributed Dataset (RDD) is an immutable partitioned collection with lineage-based fault recovery and low-level transformations and actions.

## Technical Definition

A Resilient Distributed Dataset (RDD) is an immutable partitioned collection with lineage-based fault recovery and low-level transformations and actions.

## Detailed Textbook Explanation

A Resilient Distributed Dataset (RDD) is an immutable partitioned collection with lineage-based fault recovery and low-level transformations and actions.

**Worked situation:** sc.parallelize([1,2,3]).map(...) creates a derived RDD.

## Simple Explanation

Imagine a dataset too large for one computer. Spark divides work among executors, but the exact behavior depends on the operation. For this topic: sc.parallelize([1,2,3]).map(...) creates a derived RDD.

## Why It Matters

A Resilient Distributed Dataset (RDD) is an immutable partitioned collection with lineage-based fault recovery and low-level transformations and actions. Knowing where computation happens, which operations trigger execution and when shuffles occur helps prevent slow or incorrect pipelines.

## How It Works Internally

1. **Input and plan:** Identify the input partitions, schema and transformation requested.
2. **Mechanism:** A Resilient Distributed Dataset (RDD) is an immutable partitioned collection with lineage-based fault recovery and low-level transformations and actions.
3. **Execution:** sc.parallelize([1,2,3]).map(...) creates a derived RDD.
4. **Validation:** Inspect the logical/physical plan, task metrics, data types and output rows when applicable.

## Visual Explanation

This diagram shows how **What is an RDD?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  RDD["RDD<br/>low-level, no schema, no optimizer"] --> DF["DataFrame<br/>named columns + schema"]
  DF --> CAT["Catalyst optimizer + Tungsten"] --> FAST["optimized physical plan"]
```

## Real-World Example

sc.parallelize([1,2,3]).map(...) creates a derived RDD.

## PySpark Syntax Reference

```python
from pyspark.sql import SparkSession, functions as F, Window
from pyspark.sql.types import StructType, StructField, IntegerType
# Assumes a configured SparkSession named spark and relevant DataFrames
rdd = spark.sparkContext.parallelize([1, 2, 3])
```

**Runtime requirement:** PySpark and a compatible Java/Spark environment, plus the stated input tables or files, are required. This snippet was not executed here.

## Common Mistakes

- Assuming every transformation executes immediately instead of being lazy.
- Ignoring shuffles, skew, schema changes and partition counts.
- Using a Python UDF when an equivalent optimized built-in function exists.

## Troubleshooting

If a Spark job is slow or fails, inspect Spark UI stages, task duration, shuffle read/write, spills, executor memory and the physical plan. Reproduce on a small typed DataFrame, then verify correctness before tuning partitions or joins.

## Interview Questions

### Q: What is an RDD?
> level: Basic | type: Definition

A Resilient Distributed Dataset (RDD) is an immutable partitioned collection with lineage-based fault recovery and low-level transformations and actions.

### Q: Explain what happens internally.
> level: Intermediate | type: Internal working

sc.parallelize([1,2,3]).map(...) creates a derived RDD.

### Q: What would you check in production?
> level: Advanced | type: Troubleshooting

Inspect schema, partitioning, shuffle boundaries, skew, task metrics and output quality as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is an rdd?</summary>

**Answer:** A Resilient Distributed Dataset (RDD) is an immutable partitioned collection with lineage-based fault recovery and low-level transformations and actions. **Example:** sc.parallelize([1,2,3]).map(...) creates a derived RDD.

</details>

## Practice

1. Identify the input, Spark operation and expected output.
2. Predict whether the operation triggers a shuffle or an action.
3. Explain how to verify its result using a small test dataset and Spark UI.

## Summary

- A Resilient Distributed Dataset (RDD) is an immutable partitioned collection with lineage-based fault recovery and low-level transformations and actions.
- sc.parallelize([1,2,3]).map(...) creates a derived RDD.
