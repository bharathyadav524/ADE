---
id: c22-t032
title: "when and otherwise"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [apache-spark, pyspark, when-and-otherwise]
objectives:
  - Explain the concept in a short technical interview answer.
  - Understand execution mechanics and relevant syntax.
prerequisites: [c22-t031]
related: [c22-t033]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**when and otherwise**

## Short Interview Definition

when and otherwise build conditional column expressions similar to SQL CASE, returning values based on Boolean predicates.

## Technical Definition

when and otherwise build conditional column expressions similar to SQL CASE, returning values based on Boolean predicates.

## Detailed Textbook Explanation

when and otherwise build conditional column expressions similar to SQL CASE, returning values based on Boolean predicates.

**Worked situation:** F.when(F.col('amount')>100,'High').otherwise('Normal').

## Simple Explanation

Imagine a dataset too large for one computer. Spark divides work among executors, but the exact behavior depends on the operation. For this topic: F.when(F.col('amount')>100,'High').otherwise('Normal').

## Why It Matters

when and otherwise build conditional column expressions similar to SQL CASE, returning values based on Boolean predicates. Knowing where computation happens, which operations trigger execution and when shuffles occur helps prevent slow or incorrect pipelines.

## How It Works Internally

1. **Input and plan:** Identify the input partitions, schema and transformation requested.
2. **Mechanism:** when and otherwise build conditional column expressions similar to SQL CASE, returning values based on Boolean predicates.
3. **Execution:** F.when(F.col('amount')>100,'High').otherwise('Normal').
4. **Validation:** Inspect the logical/physical plan, task metrics, data types and output rows when applicable.

## Visual Explanation

Concept map for **when and otherwise**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Apache Spark & PySpark<br/>module: Transformations"] --> T(["when and otherwise"])
  T --> D["What it is<br/>when and otherwise build<br/>conditional column expressions<br/>similar to SQL CASE, returning<br/>values based on Boolean ..."]
  T --> W["Why it matters<br/>when and otherwise build<br/>conditional column expressions<br/>similar to SQL CASE, returning<br/>values based ..."]
  D --> E["Real example<br/>F.when(F.col('amount')100,'High').otherwise('Normal')."]
  D --> M["Watch out<br/>Assuming every transformation<br/>executes immediately instead of<br/>being lazy."]
```

## Real-World Example

F.when(F.col('amount')>100,'High').otherwise('Normal').

## PySpark Syntax Reference

```python
from pyspark.sql import SparkSession, functions as F, Window
from pyspark.sql.types import StructType, StructField, IntegerType
# Assumes a configured SparkSession named spark and relevant DataFrames
df.withColumn("priority", F.when(F.col("amount") > 100, "High").otherwise("Normal"))
```

**Runtime requirement:** PySpark and a compatible Java/Spark environment, plus the stated input tables or files, are required. This snippet was not executed here.

## Common Mistakes

- Assuming every transformation executes immediately instead of being lazy.
- Ignoring shuffles, skew, schema changes and partition counts.
- Using a Python UDF when an equivalent optimized built-in function exists.

## Troubleshooting

If a Spark job is slow or fails, inspect Spark UI stages, task duration, shuffle read/write, spills, executor memory and the physical plan. Reproduce on a small typed DataFrame, then verify correctness before tuning partitions or joins.

## Interview Questions

### Q: when and otherwise
> level: Basic | type: Definition

when and otherwise build conditional column expressions similar to SQL CASE, returning values based on Boolean predicates.

### Q: Explain what happens internally.
> level: Intermediate | type: Internal working

F.when(F.col('amount')>100,'High').otherwise('Normal').

### Q: What would you check in production?
> level: Advanced | type: Troubleshooting

Inspect schema, partitioning, shuffle boundaries, skew, task metrics and output quality as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What is the main idea behind when and otherwise?</summary>

**Answer:** when and otherwise build conditional column expressions similar to SQL CASE, returning values based on Boolean predicates. **Example:** F.when(F.col('amount')>100,'High').otherwise('Normal').

</details>

## Practice

1. Identify the input, Spark operation and expected output.
2. Predict whether the operation triggers a shuffle or an action.
3. Explain how to verify its result using a small test dataset and Spark UI.

## Summary

- when and otherwise build conditional column expressions similar to SQL CASE, returning values based on Boolean predicates.
- F.when(F.col('amount')>100,'High').otherwise('Normal').
