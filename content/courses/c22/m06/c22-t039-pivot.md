---
id: c22-t039
title: "Pivot"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [apache-spark, pyspark, pivot]
objectives:
  - Explain the concept in a short technical interview answer.
  - Understand execution mechanics and relevant syntax.
prerequisites: [c22-t038]
related: [c22-t040]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Pivot**

## Short Interview Definition

pivot converts values of a grouping column into separate aggregate columns, commonly after groupBy.

## Technical Definition

pivot converts values of a grouping column into separate aggregate columns, commonly after groupBy.

## Detailed Textbook Explanation

pivot converts values of a grouping column into separate aggregate columns, commonly after groupBy.

**Worked situation:** groupBy('city').pivot('month').sum('amount') makes month columns.

## Simple Explanation

Imagine a dataset too large for one computer. Spark divides work among executors, but the exact behavior depends on the operation. For this topic: groupBy('city').pivot('month').sum('amount') makes month columns.

## Why It Matters

pivot converts values of a grouping column into separate aggregate columns, commonly after groupBy. Knowing where computation happens, which operations trigger execution and when shuffles occur helps prevent slow or incorrect pipelines.

## How It Works Internally

1. **Input and plan:** Identify the input partitions, schema and transformation requested.
2. **Mechanism:** pivot converts values of a grouping column into separate aggregate columns, commonly after groupBy.
3. **Execution:** groupBy('city').pivot('month').sum('amount') makes month columns.
4. **Validation:** Inspect the logical/physical plan, task metrics, data types and output rows when applicable.

## Visual Explanation

Concept map for **Pivot**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Apache Spark & PySpark<br/>module: Transformations"] --> T(["Pivot"])
  T --> D["What it is<br/>pivot converts values of a<br/>grouping column into separate<br/>aggregate columns, commonly after<br/>groupBy."]
  T --> W["Why it matters<br/>pivot converts values of a<br/>grouping column into separate<br/>aggregate columns, commonly after<br/>groupBy."]
  D --> E["Real example<br/>groupBy('city').pivot('month').sum('amount')<br/>makes month columns."]
  D --> M["Watch out<br/>Assuming every transformation<br/>executes immediately instead of<br/>being lazy."]
```

## Real-World Example

groupBy('city').pivot('month').sum('amount') makes month columns.

## PySpark Syntax Reference

```python
from pyspark.sql import SparkSession, functions as F, Window
from pyspark.sql.types import StructType, StructField, IntegerType
# Assumes a configured SparkSession named spark and relevant DataFrames
df.groupBy("city").pivot("month").sum("amount")
```

**Runtime requirement:** PySpark and a compatible Java/Spark environment, plus the stated input tables or files, are required. This snippet was not executed here.

## Common Mistakes

- Assuming every transformation executes immediately instead of being lazy.
- Ignoring shuffles, skew, schema changes and partition counts.
- Using a Python UDF when an equivalent optimized built-in function exists.

## Troubleshooting

If a Spark job is slow or fails, inspect Spark UI stages, task duration, shuffle read/write, spills, executor memory and the physical plan. Reproduce on a small typed DataFrame, then verify correctness before tuning partitions or joins.

## Interview Questions

### Q: Pivot
> level: Basic | type: Definition

pivot converts values of a grouping column into separate aggregate columns, commonly after groupBy.

### Q: Explain what happens internally.
> level: Intermediate | type: Internal working

groupBy('city').pivot('month').sum('amount') makes month columns.

### Q: What would you check in production?
> level: Advanced | type: Troubleshooting

Inspect schema, partitioning, shuffle boundaries, skew, task metrics and output quality as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What is the main idea behind pivot?</summary>

**Answer:** pivot converts values of a grouping column into separate aggregate columns, commonly after groupBy. **Example:** groupBy('city').pivot('month').sum('amount') makes month columns.

</details>

## Practice

1. Identify the input, Spark operation and expected output.
2. Predict whether the operation triggers a shuffle or an action.
3. Explain how to verify its result using a small test dataset and Spark UI.

## Summary

- pivot converts values of a grouping column into separate aggregate columns, commonly after groupBy.
- groupBy('city').pivot('month').sum('amount') makes month columns.
