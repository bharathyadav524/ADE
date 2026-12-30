---
id: c22-t041
title: "row_number, rank, dense_rank"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [apache-spark, pyspark, row-number-rank-dense-rank]
objectives:
  - Explain the concept in a short technical interview answer.
  - Understand execution mechanics and relevant syntax.
prerequisites: [c22-t040]
related: [c22-t042]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**row_number, rank, dense_rank**

## Short Interview Definition

row_number assigns unique positions, rank leaves gaps after ties and dense_rank does not leave gaps, based on a window order.

## Technical Definition

row_number assigns unique positions, rank leaves gaps after ties and dense_rank does not leave gaps, based on a window order.

## Detailed Textbook Explanation

row_number assigns unique positions, rank leaves gaps after ties and dense_rank does not leave gaps, based on a window order.

**Worked situation:** Two tied top scores get ranks 1,1,3 with rank and 1,1,2 with dense_rank.

## Simple Explanation

Imagine a dataset too large for one computer. Spark divides work among executors, but the exact behavior depends on the operation. For this topic: Two tied top scores get ranks 1,1,3 with rank and 1,1,2 with dense_rank.

## Why It Matters

row_number assigns unique positions, rank leaves gaps after ties and dense_rank does not leave gaps, based on a window order. Knowing where computation happens, which operations trigger execution and when shuffles occur helps prevent slow or incorrect pipelines.

## How It Works Internally

1. **Input and plan:** Identify the input partitions, schema and transformation requested.
2. **Mechanism:** row_number assigns unique positions, rank leaves gaps after ties and dense_rank does not leave gaps, based on a window order.
3. **Execution:** Two tied top scores get ranks 1,1,3 with rank and 1,1,2 with dense_rank.
4. **Validation:** Inspect the logical/physical plan, task metrics, data types and output rows when applicable.

## Comparison Table

| Function | Ties | Rank gaps |
| --- | --- | --- |
| row_number | Unique positions | No |
| rank | Same rank | Yes |
| dense_rank | Same rank | No |

## Visual Explanation

Concept map for **row_number, rank, dense_rank**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Apache Spark & PySpark<br/>module: Window Functions in PySpark"] --> T(["row_number, rank, dense_rank"])
  T --> D["What it is<br/>row_number assigns unique<br/>positions, rank leaves gaps after<br/>ties and dense_rank does not leave<br/>gaps, based on a window ..."]
  T --> W["Why it matters<br/>row_number assigns unique<br/>positions, rank leaves gaps after<br/>ties and dense_rank does not leave<br/>..."]
  D --> E["Real example<br/>Two tied top scores get ranks<br/>1,1,3 with rank and 1,1,2 with<br/>dense_rank."]
  D --> M["Watch out<br/>Assuming every transformation<br/>executes immediately instead of<br/>being lazy."]
```

## Real-World Example

Two tied top scores get ranks 1,1,3 with rank and 1,1,2 with dense_rank.

## Executed Python Illustration

```python
values=[100,100,90]
print(list(enumerate(values,1)))
```

**Verified output:**

```text
[(1, 100), (2, 100), (3, 90)]
```

This illustrates the calculation locally; it is not a Spark job.

## PySpark Syntax Reference

```python
from pyspark.sql import SparkSession, functions as F, Window
from pyspark.sql.types import StructType, StructField, IntegerType
# Assumes a configured SparkSession named spark and relevant DataFrames
df.withColumn("rn", F.row_number().over(w))
```

**Runtime requirement:** PySpark and a compatible Java/Spark environment, plus the stated input tables or files, are required. This snippet was not executed here.

## Common Mistakes

- Assuming every transformation executes immediately instead of being lazy.
- Ignoring shuffles, skew, schema changes and partition counts.
- Using a Python UDF when an equivalent optimized built-in function exists.

## Troubleshooting

If a Spark job is slow or fails, inspect Spark UI stages, task duration, shuffle read/write, spills, executor memory and the physical plan. Reproduce on a small typed DataFrame, then verify correctness before tuning partitions or joins.

## Interview Questions

### Q: row_number, rank, dense_rank
> level: Basic | type: Definition

row_number assigns unique positions, rank leaves gaps after ties and dense_rank does not leave gaps, based on a window order.

### Q: Explain what happens internally.
> level: Intermediate | type: Internal working

Two tied top scores get ranks 1,1,3 with rank and 1,1,2 with dense_rank.

### Q: What would you check in production?
> level: Advanced | type: Troubleshooting

Inspect schema, partitioning, shuffle boundaries, skew, task metrics and output quality as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What is the main idea behind row_number, rank, dense_rank?</summary>

**Answer:** row_number assigns unique positions, rank leaves gaps after ties and dense_rank does not leave gaps, based on a window order. **Example:** Two tied top scores get ranks 1,1,3 with rank and 1,1,2 with dense_rank.

</details>

## Practice

1. Identify the input, Spark operation and expected output.
2. Predict whether the operation triggers a shuffle or an action.
3. Explain how to verify its result using a small test dataset and Spark UI.

## Summary

- row_number assigns unique positions, rank leaves gaps after ties and dense_rank does not leave gaps, based on a window order.
- Two tied top scores get ranks 1,1,3 with rank and 1,1,2 with dense_rank.
