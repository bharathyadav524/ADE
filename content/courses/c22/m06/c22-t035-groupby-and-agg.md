---
id: c22-t035
title: "groupBy and agg"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [apache-spark, pyspark, groupby-and-agg]
objectives:
  - Explain the concept in a short technical interview answer.
  - Understand execution mechanics and relevant syntax.
prerequisites: [c22-t034]
related: [c22-t036]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**groupBy and agg**

## Short Interview Definition

groupBy groups rows by keys and agg computes aggregates such as sum, count or avg, usually requiring a shuffle.

## Technical Definition

groupBy groups rows by keys and agg computes aggregates such as sum, count or avg, usually requiring a shuffle.

## Detailed Textbook Explanation

groupBy groups rows by keys and agg computes aggregates such as sum, count or avg, usually requiring a shuffle.

**Worked situation:** df.groupBy('city').agg(F.sum('amount')) produces city totals.

## Simple Explanation

Imagine a dataset too large for one computer. Spark divides work among executors, but the exact behavior depends on the operation. For this topic: df.groupBy('city').agg(F.sum('amount')) produces city totals.

## Why It Matters

groupBy groups rows by keys and agg computes aggregates such as sum, count or avg, usually requiring a shuffle. Knowing where computation happens, which operations trigger execution and when shuffles occur helps prevent slow or incorrect pipelines.

## How It Works Internally

1. **Input and plan:** Identify the input partitions, schema and transformation requested.
2. **Mechanism:** groupBy groups rows by keys and agg computes aggregates such as sum, count or avg, usually requiring a shuffle.
3. **Execution:** df.groupBy('city').agg(F.sum('amount')) produces city totals.
4. **Validation:** Inspect the logical/physical plan, task metrics, data types and output rows when applicable.

## Visual Explanation

Concept map for **groupBy and agg**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Apache Spark & PySpark<br/>module: Transformations"] --> T(["groupBy and agg"])
  T --> D["What it is<br/>groupBy groups rows by keys and<br/>agg computes aggregates such as<br/>sum, count or avg, usually<br/>requiring a shuffle."]
  T --> W["Why it matters<br/>groupBy groups rows by keys and<br/>agg computes aggregates such as<br/>sum, count or avg, usually ..."]
  D --> E["Real example<br/>df.groupBy('city').agg(F.sum('amount'))<br/>produces city totals."]
  D --> M["Watch out<br/>Assuming every transformation<br/>executes immediately instead of<br/>being lazy."]
```

## Real-World Example

df.groupBy('city').agg(F.sum('amount')) produces city totals.

## Executed Python Illustration

```python
from collections import defaultdict
g=defaultdict(int)
for city,amount in [("HYD",10),("HYD",20),("BLR",5)]:g[city]+=amount
print(dict(sorted(g.items())))
```

**Verified output:**

```text
{'BLR': 5, 'HYD': 30}
```

This illustrates the calculation locally; it is not a Spark job.

## PySpark Syntax Reference

```python
from pyspark.sql import SparkSession, functions as F, Window
from pyspark.sql.types import StructType, StructField, IntegerType
# Assumes a configured SparkSession named spark and relevant DataFrames
df.groupBy("city").agg(F.sum("amount").alias("revenue"))
```

**Runtime requirement:** PySpark and a compatible Java/Spark environment, plus the stated input tables or files, are required. This snippet was not executed here.

## Common Mistakes

- Assuming every transformation executes immediately instead of being lazy.
- Ignoring shuffles, skew, schema changes and partition counts.
- Using a Python UDF when an equivalent optimized built-in function exists.

## Troubleshooting

If a Spark job is slow or fails, inspect Spark UI stages, task duration, shuffle read/write, spills, executor memory and the physical plan. Reproduce on a small typed DataFrame, then verify correctness before tuning partitions or joins.

## Interview Questions

### Q: groupBy and agg
> level: Basic | type: Definition

groupBy groups rows by keys and agg computes aggregates such as sum, count or avg, usually requiring a shuffle.

### Q: Explain what happens internally.
> level: Intermediate | type: Internal working

df.groupBy('city').agg(F.sum('amount')) produces city totals.

### Q: What would you check in production?
> level: Advanced | type: Troubleshooting

Inspect schema, partitioning, shuffle boundaries, skew, task metrics and output quality as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What is the main idea behind groupby and agg?</summary>

**Answer:** groupBy groups rows by keys and agg computes aggregates such as sum, count or avg, usually requiring a shuffle. **Example:** df.groupBy('city').agg(F.sum('amount')) produces city totals.

</details>

## Practice

1. Identify the input, Spark operation and expected output.
2. Predict whether the operation triggers a shuffle or an action.
3. Explain how to verify its result using a small test dataset and Spark UI.

## Summary

- groupBy groups rows by keys and agg computes aggregates such as sum, count or avg, usually requiring a shuffle.
- df.groupBy('city').agg(F.sum('amount')) produces city totals.
