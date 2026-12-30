---
id: c22-t049
title: "repartition vs coalesce"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [apache-spark, pyspark, repartition-vs-coalesce]
objectives:
  - Explain the concept in a short technical interview answer.
  - Understand execution mechanics and relevant syntax.
prerequisites: [c22-t048]
related: [c22-t050]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**repartition vs coalesce**

## Short Interview Definition

repartition changes partition count using a shuffle and can repartition by key, while coalesce typically reduces partitions with less movement and may preserve skew.

## Technical Definition

repartition changes partition count using a shuffle and can repartition by key, while coalesce typically reduces partitions with less movement and may preserve skew.

## Detailed Textbook Explanation

repartition changes partition count using a shuffle and can repartition by key, while coalesce typically reduces partitions with less movement and may preserve skew.

**Worked situation:** df.repartition(8,'city') redistributes rows; df.coalesce(2) reduces partitions.

## Simple Explanation

Imagine a dataset too large for one computer. Spark divides work among executors, but the exact behavior depends on the operation. For this topic: df.repartition(8,'city') redistributes rows; df.coalesce(2) reduces partitions.

## Why It Matters

repartition changes partition count using a shuffle and can repartition by key, while coalesce typically reduces partitions with less movement and may preserve skew. Knowing where computation happens, which operations trigger execution and when shuffles occur helps prevent slow or incorrect pipelines.

## How It Works Internally

1. **Input and plan:** Identify the input partitions, schema and transformation requested.
2. **Mechanism:** repartition changes partition count using a shuffle and can repartition by key, while coalesce typically reduces partitions with less movement and may preserve skew.
3. **Execution:** df.repartition(8,'city') redistributes rows; df.coalesce(2) reduces partitions.
4. **Validation:** Inspect the logical/physical plan, task metrics, data types and output rows when applicable.

## Visual Explanation

This diagram shows how **repartition vs coalesce** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

## Comparison Table

| Method | Shuffle | Caution |
| --- | --- | --- |
| repartition | Yes | Network cost |
| coalesce | Usually less | Can preserve skew |

## Real-World Example

df.repartition(8,'city') redistributes rows; df.coalesce(2) reduces partitions.

## PySpark Syntax Reference

```python
from pyspark.sql import SparkSession, functions as F, Window
from pyspark.sql.types import StructType, StructField, IntegerType
# Assumes a configured SparkSession named spark and relevant DataFrames
df.repartition(8, "city")
df.coalesce(2)
```

**Runtime requirement:** PySpark and a compatible Java/Spark environment, plus the stated input tables or files, are required. This snippet was not executed here.

## Common Mistakes

- Assuming every transformation executes immediately instead of being lazy.
- Ignoring shuffles, skew, schema changes and partition counts.
- Using a Python UDF when an equivalent optimized built-in function exists.

## Troubleshooting

If a Spark job is slow or fails, inspect Spark UI stages, task duration, shuffle read/write, spills, executor memory and the physical plan. Reproduce on a small typed DataFrame, then verify correctness before tuning partitions or joins.

## Interview Questions

### Q: repartition vs coalesce
> level: Basic | type: Definition

repartition changes partition count using a shuffle and can repartition by key, while coalesce typically reduces partitions with less movement and may preserve skew.

### Q: Explain what happens internally.
> level: Intermediate | type: Internal working

df.repartition(8,'city') redistributes rows; df.coalesce(2) reduces partitions.

### Q: What would you check in production?
> level: Advanced | type: Troubleshooting

Inspect schema, partitioning, shuffle boundaries, skew, task metrics and output quality as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What is the main idea behind repartition vs coalesce?</summary>

**Answer:** repartition changes partition count using a shuffle and can repartition by key, while coalesce typically reduces partitions with less movement and may preserve skew. **Example:** df.repartition(8,'city') redistributes rows; df.coalesce(2) reduces partitions.

</details>

## Practice

1. Identify the input, Spark operation and expected output.
2. Predict whether the operation triggers a shuffle or an action.
3. Explain how to verify its result using a small test dataset and Spark UI.

## Summary

- repartition changes partition count using a shuffle and can repartition by key, while coalesce typically reduces partitions with less movement and may preserve skew.
- df.repartition(8,'city') redistributes rows; df.coalesce(2) reduces partitions.
