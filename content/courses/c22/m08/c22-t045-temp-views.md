---
id: c22-t045
title: "Temp views"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [apache-spark, pyspark, temp-views]
objectives:
  - Explain the concept in a short technical interview answer.
  - Understand execution mechanics and relevant syntax.
prerequisites: [c22-t044]
related: [c22-t046]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Temp views**

## Short Interview Definition

A temporary view is a session-scoped SQL name for a DataFrame or query; it is not automatically a persisted table.

## Technical Definition

A temporary view is a session-scoped SQL name for a DataFrame or query; it is not automatically a persisted table.

## Detailed Textbook Explanation

A temporary view is a session-scoped SQL name for a DataFrame or query; it is not automatically a persisted table.

**Worked situation:** df.createOrReplaceTempView('orders') enables spark.sql queries.

## Simple Explanation

Imagine a dataset too large for one computer. Spark divides work among executors, but the exact behavior depends on the operation. For this topic: df.createOrReplaceTempView('orders') enables spark.sql queries.

## Why It Matters

A temporary view is a session-scoped SQL name for a DataFrame or query; it is not automatically a persisted table. Knowing where computation happens, which operations trigger execution and when shuffles occur helps prevent slow or incorrect pipelines.

## How It Works Internally

1. **Input and plan:** Identify the input partitions, schema and transformation requested.
2. **Mechanism:** A temporary view is a session-scoped SQL name for a DataFrame or query; it is not automatically a persisted table.
3. **Execution:** df.createOrReplaceTempView('orders') enables spark.sql queries.
4. **Validation:** Inspect the logical/physical plan, task metrics, data types and output rows when applicable.

## Visual Explanation

Concept map for **Temp views**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Apache Spark & PySpark<br/>module: Spark SQL"] --> T(["Temp views"])
  T --> D["What it is<br/>A temporary view is a<br/>session-scoped SQL name for a<br/>DataFrame or query, it is not<br/>automatically a persisted table."]
  T --> W["Why it matters<br/>A temporary view is a<br/>session-scoped SQL name for a<br/>DataFrame or query, it is not<br/>automatically a ..."]
  D --> E["Real example<br/>df.createOrReplaceTempView('orders')<br/>enables spark.sql queries."]
  D --> M["Watch out<br/>Assuming every transformation<br/>executes immediately instead of<br/>being lazy."]
```

## Real-World Example

df.createOrReplaceTempView('orders') enables spark.sql queries.

## PySpark Syntax Reference

```python
from pyspark.sql import SparkSession, functions as F, Window
from pyspark.sql.types import StructType, StructField, IntegerType
# Assumes a configured SparkSession named spark and relevant DataFrames
df.createOrReplaceTempView("orders")
```

**Runtime requirement:** PySpark and a compatible Java/Spark environment, plus the stated input tables or files, are required. This snippet was not executed here.

## Common Mistakes

- Assuming every transformation executes immediately instead of being lazy.
- Ignoring shuffles, skew, schema changes and partition counts.
- Using a Python UDF when an equivalent optimized built-in function exists.

## Troubleshooting

If a Spark job is slow or fails, inspect Spark UI stages, task duration, shuffle read/write, spills, executor memory and the physical plan. Reproduce on a small typed DataFrame, then verify correctness before tuning partitions or joins.

## Interview Questions

### Q: Temp views
> level: Basic | type: Definition

A temporary view is a session-scoped SQL name for a DataFrame or query; it is not automatically a persisted table.

### Q: Explain what happens internally.
> level: Intermediate | type: Internal working

df.createOrReplaceTempView('orders') enables spark.sql queries.

### Q: What would you check in production?
> level: Advanced | type: Troubleshooting

Inspect schema, partitioning, shuffle boundaries, skew, task metrics and output quality as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What is the main idea behind temp views?</summary>

**Answer:** A temporary view is a session-scoped SQL name for a DataFrame or query; it is not automatically a persisted table. **Example:** df.createOrReplaceTempView('orders') enables spark.sql queries.

</details>

## Practice

1. Identify the input, Spark operation and expected output.
2. Predict whether the operation triggers a shuffle or an action.
3. Explain how to verify its result using a small test dataset and Spark UI.

## Summary

- A temporary view is a session-scoped SQL name for a DataFrame or query; it is not automatically a persisted table.
- df.createOrReplaceTempView('orders') enables spark.sql queries.
