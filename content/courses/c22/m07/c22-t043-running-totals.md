---
id: c22-t043
title: "Running totals"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [apache-spark, pyspark, running-totals]
objectives:
  - Explain the concept in a short technical interview answer.
  - Understand execution mechanics and relevant syntax.
prerequisites: [c22-t042]
related: [c22-t044]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Running totals**

## Short Interview Definition

Running totals use cumulative window aggregates over an ordered frame, often ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW.

## Technical Definition

Running totals use cumulative window aggregates over an ordered frame, often ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW.

## Detailed Textbook Explanation

Running totals use cumulative window aggregates over an ordered frame, often ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW.

**Worked situation:** Sum daily revenue from the first day through the current day.

## Simple Explanation

Imagine a dataset too large for one computer. Spark divides work among executors, but the exact behavior depends on the operation. For this topic: Sum daily revenue from the first day through the current day.

## Why It Matters

Running totals use cumulative window aggregates over an ordered frame, often ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW. Knowing where computation happens, which operations trigger execution and when shuffles occur helps prevent slow or incorrect pipelines.

## How It Works Internally

1. **Input and plan:** Identify the input partitions, schema and transformation requested.
2. **Mechanism:** Running totals use cumulative window aggregates over an ordered frame, often ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW.
3. **Execution:** Sum daily revenue from the first day through the current day.
4. **Validation:** Inspect the logical/physical plan, task metrics, data types and output rows when applicable.

## Visual Explanation

This diagram shows how **Running totals** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  EV["events 10:00:05, 10:00:40, 10:01:10"] --> TW["tumbling 1-min windows"]
  TW --> W1["10:00-10:01: 2 events"]
  TW --> W2["10:01-10:02: 1 event"]
  SL["sliding 2 min every 1 min: windows overlap"] -.-> TW
  SE["session: closes after inactivity gap"] -.-> TW
```

## Real-World Example

Sum daily revenue from the first day through the current day.

## Executed Python Illustration

```python
amounts=[10,20,30]
print([sum(amounts[:i]) for i in range(1,4)])
```

**Verified output:**

```text
[10, 30, 60]
```

This illustrates the calculation locally; it is not a Spark job.

## PySpark Syntax Reference

```python
from pyspark.sql import SparkSession, functions as F, Window
from pyspark.sql.types import StructType, StructField, IntegerType
# Assumes a configured SparkSession named spark and relevant DataFrames
w = Window.partitionBy("customer_id").orderBy("order_id").rowsBetween(Window.unboundedPreceding, Window.currentRow)
df.withColumn("running", F.sum("amount").over(w))
```

**Runtime requirement:** PySpark and a compatible Java/Spark environment, plus the stated input tables or files, are required. This snippet was not executed here.

## Common Mistakes

- Assuming every transformation executes immediately instead of being lazy.
- Ignoring shuffles, skew, schema changes and partition counts.
- Using a Python UDF when an equivalent optimized built-in function exists.

## Troubleshooting

If a Spark job is slow or fails, inspect Spark UI stages, task duration, shuffle read/write, spills, executor memory and the physical plan. Reproduce on a small typed DataFrame, then verify correctness before tuning partitions or joins.

## Interview Questions

### Q: Running totals
> level: Basic | type: Definition

Running totals use cumulative window aggregates over an ordered frame, often ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW.

### Q: Explain what happens internally.
> level: Intermediate | type: Internal working

Sum daily revenue from the first day through the current day.

### Q: What would you check in production?
> level: Advanced | type: Troubleshooting

Inspect schema, partitioning, shuffle boundaries, skew, task metrics and output quality as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What is the main idea behind running totals?</summary>

**Answer:** Running totals use cumulative window aggregates over an ordered frame, often ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW. **Example:** Sum daily revenue from the first day through the current day.

</details>

## Practice

1. Identify the input, Spark operation and expected output.
2. Predict whether the operation triggers a shuffle or an action.
3. Explain how to verify its result using a small test dataset and Spark UI.

## Summary

- Running totals use cumulative window aggregates over an ordered frame, often ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW.
- Sum daily revenue from the first day through the current day.
