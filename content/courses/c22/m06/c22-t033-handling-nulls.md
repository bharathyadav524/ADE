---
id: c22-t033
title: "Handling nulls"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [apache-spark, pyspark, handling-nulls]
objectives:
  - Explain the concept in a short technical interview answer.
  - Understand execution mechanics and relevant syntax.
prerequisites: [c22-t032]
related: [c22-t034]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Handling nulls**

## Short Interview Definition

PySpark null handling uses isNull, isNotNull, fillna, dropna and coalesce; SQL null comparisons follow three-valued logic.

## Technical Definition

PySpark null handling uses isNull, isNotNull, fillna, dropna and coalesce; SQL null comparisons follow three-valued logic.

## Detailed Textbook Explanation

PySpark null handling uses isNull, isNotNull, fillna, dropna and coalesce; SQL null comparisons follow three-valued logic.

**Worked situation:** df.filter(F.col('id').isNotNull()) removes rows missing IDs.

## Simple Explanation

Imagine a dataset too large for one computer. Spark divides work among executors, but the exact behavior depends on the operation. For this topic: df.filter(F.col('id').isNotNull()) removes rows missing IDs.

## Why It Matters

PySpark null handling uses isNull, isNotNull, fillna, dropna and coalesce; SQL null comparisons follow three-valued logic. Knowing where computation happens, which operations trigger execution and when shuffles occur helps prevent slow or incorrect pipelines.

## How It Works Internally

1. **Input and plan:** Identify the input partitions, schema and transformation requested.
2. **Mechanism:** PySpark null handling uses isNull, isNotNull, fillna, dropna and coalesce; SQL null comparisons follow three-valued logic.
3. **Execution:** df.filter(F.col('id').isNotNull()) removes rows missing IDs.
4. **Validation:** Inspect the logical/physical plan, task metrics, data types and output rows when applicable.

## Visual Explanation

Concept map for **Handling nulls**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Apache Spark & PySpark<br/>module: Transformations"] --> T(["Handling nulls"])
  T --> D["What it is<br/>PySpark null handling uses isNull,<br/>isNotNull, fillna, dropna and<br/>coalesce, SQL null comparisons<br/>follow three-valued ..."]
  T --> W["Why it matters<br/>PySpark null handling uses isNull,<br/>isNotNull, fillna, dropna and<br/>coalesce, SQL null comparisons ..."]
  D --> E["Real example<br/>df.filter(F.col('id').isNotNull())<br/>removes rows missing IDs."]
  D --> M["Watch out<br/>Assuming every transformation<br/>executes immediately instead of<br/>being lazy."]
```

## Real-World Example

df.filter(F.col('id').isNotNull()) removes rows missing IDs.

## PySpark Syntax Reference

```python
from pyspark.sql import SparkSession, functions as F, Window
from pyspark.sql.types import StructType, StructField, IntegerType
# Assumes a configured SparkSession named spark and relevant DataFrames
df.filter(F.col("id").isNotNull()).fillna({"amount": 0})
```

**Runtime requirement:** PySpark and a compatible Java/Spark environment, plus the stated input tables or files, are required. This snippet was not executed here.

## Common Mistakes

- Assuming every transformation executes immediately instead of being lazy.
- Ignoring shuffles, skew, schema changes and partition counts.
- Using a Python UDF when an equivalent optimized built-in function exists.

## Troubleshooting

If a Spark job is slow or fails, inspect Spark UI stages, task duration, shuffle read/write, spills, executor memory and the physical plan. Reproduce on a small typed DataFrame, then verify correctness before tuning partitions or joins.

## Interview Questions

### Q: Handling nulls
> level: Basic | type: Definition

PySpark null handling uses isNull, isNotNull, fillna, dropna and coalesce; SQL null comparisons follow three-valued logic.

### Q: Explain what happens internally.
> level: Intermediate | type: Internal working

df.filter(F.col('id').isNotNull()) removes rows missing IDs.

### Q: What would you check in production?
> level: Advanced | type: Troubleshooting

Inspect schema, partitioning, shuffle boundaries, skew, task metrics and output quality as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What is the main idea behind handling nulls?</summary>

**Answer:** PySpark null handling uses isNull, isNotNull, fillna, dropna and coalesce; SQL null comparisons follow three-valued logic. **Example:** df.filter(F.col('id').isNotNull()) removes rows missing IDs.

</details>

## Practice

1. Identify the input, Spark operation and expected output.
2. Predict whether the operation triggers a shuffle or an action.
3. Explain how to verify its result using a small test dataset and Spark UI.

## Summary

- PySpark null handling uses isNull, isNotNull, fillna, dropna and coalesce; SQL null comparisons follow three-valued logic.
- df.filter(F.col('id').isNotNull()) removes rows missing IDs.
