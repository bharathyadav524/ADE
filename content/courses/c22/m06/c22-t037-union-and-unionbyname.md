---
id: c22-t037
title: "Union and unionByName"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [apache-spark, pyspark, union-and-unionbyname]
objectives:
  - Explain the concept in a short technical interview answer.
  - Understand execution mechanics and relevant syntax.
prerequisites: [c22-t036]
related: [c22-t038]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Union and unionByName**

## Short Interview Definition

union combines rows by column position, while unionByName aligns columns by name, optionally allowing missing columns as nulls.

## Technical Definition

union combines rows by column position, while unionByName aligns columns by name, optionally allowing missing columns as nulls.

## Detailed Textbook Explanation

union combines rows by column position, while unionByName aligns columns by name, optionally allowing missing columns as nulls.

**Worked situation:** df1.unionByName(df2,allowMissingColumns=True) handles reordered schemas.

## Simple Explanation

Imagine a dataset too large for one computer. Spark divides work among executors, but the exact behavior depends on the operation. For this topic: df1.unionByName(df2,allowMissingColumns=True) handles reordered schemas.

## Why It Matters

union combines rows by column position, while unionByName aligns columns by name, optionally allowing missing columns as nulls. Knowing where computation happens, which operations trigger execution and when shuffles occur helps prevent slow or incorrect pipelines.

## How It Works Internally

1. **Input and plan:** Identify the input partitions, schema and transformation requested.
2. **Mechanism:** union combines rows by column position, while unionByName aligns columns by name, optionally allowing missing columns as nulls.
3. **Execution:** df1.unionByName(df2,allowMissingColumns=True) handles reordered schemas.
4. **Validation:** Inspect the logical/physical plan, task metrics, data types and output rows when applicable.

## Comparison Table

| Method | Alignment |
| --- | --- |
| union | Column position |
| unionByName | Column name |

## Visual Explanation

Concept map for **Union and unionByName**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Apache Spark & PySpark<br/>module: Transformations"] --> T(["Union and unionByName"])
  T --> D["What it is<br/>union combines rows by column<br/>position, while unionByName aligns<br/>columns by name, optionally<br/>allowing missing columns ..."]
  T --> W["Why it matters<br/>union combines rows by column<br/>position, while unionByName aligns<br/>columns by name, optionally ..."]
  D --> E["Real example<br/>df1.unionByName(df2,allowMissingColumns=True)<br/>handles reordered schemas."]
  D --> M["Watch out<br/>Assuming every transformation<br/>executes immediately instead of<br/>being lazy."]
```

## Real-World Example

df1.unionByName(df2,allowMissingColumns=True) handles reordered schemas.

## PySpark Syntax Reference

```python
from pyspark.sql import SparkSession, functions as F, Window
from pyspark.sql.types import StructType, StructField, IntegerType
# Assumes a configured SparkSession named spark and relevant DataFrames
df1.unionByName(df2, allowMissingColumns=True)
```

**Runtime requirement:** PySpark and a compatible Java/Spark environment, plus the stated input tables or files, are required. This snippet was not executed here.

## Common Mistakes

- Assuming every transformation executes immediately instead of being lazy.
- Ignoring shuffles, skew, schema changes and partition counts.
- Using a Python UDF when an equivalent optimized built-in function exists.

## Troubleshooting

If a Spark job is slow or fails, inspect Spark UI stages, task duration, shuffle read/write, spills, executor memory and the physical plan. Reproduce on a small typed DataFrame, then verify correctness before tuning partitions or joins.

## Interview Questions

### Q: Union and unionByName
> level: Basic | type: Definition

union combines rows by column position, while unionByName aligns columns by name, optionally allowing missing columns as nulls.

### Q: Explain what happens internally.
> level: Intermediate | type: Internal working

df1.unionByName(df2,allowMissingColumns=True) handles reordered schemas.

### Q: What would you check in production?
> level: Advanced | type: Troubleshooting

Inspect schema, partitioning, shuffle boundaries, skew, task metrics and output quality as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What is the main idea behind union and unionbyname?</summary>

**Answer:** union combines rows by column position, while unionByName aligns columns by name, optionally allowing missing columns as nulls. **Example:** df1.unionByName(df2,allowMissingColumns=True) handles reordered schemas.

</details>

## Practice

1. Identify the input, Spark operation and expected output.
2. Predict whether the operation triggers a shuffle or an action.
3. Explain how to verify its result using a small test dataset and Spark UI.

## Summary

- union combines rows by column position, while unionByName aligns columns by name, optionally allowing missing columns as nulls.
- df1.unionByName(df2,allowMissingColumns=True) handles reordered schemas.
