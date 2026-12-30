---
id: c22-t006
title: "What is an executor?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [apache-spark, pyspark, what-is-an-executor]
objectives:
  - Explain the concept in a short technical interview answer.
  - Understand execution mechanics and relevant syntax.
prerequisites: [c22-t005]
related: [c22-t007]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**What is an executor?**

## Short Interview Definition

An executor is a worker process that runs tasks, stores cached partitions and reports status and metrics to the driver.

## Technical Definition

An executor is a worker process that runs tasks, stores cached partitions and reports status and metrics to the driver.

## Detailed Textbook Explanation

An executor is a worker process that runs tasks, stores cached partitions and reports status and metrics to the driver.

**Worked situation:** Executor 1 processes partition 0 while executor 2 processes partition 1.

## Simple Explanation

Imagine a dataset too large for one computer. Spark divides work among executors, but the exact behavior depends on the operation. For this topic: Executor 1 processes partition 0 while executor 2 processes partition 1.

## Why It Matters

An executor is a worker process that runs tasks, stores cached partitions and reports status and metrics to the driver. Knowing where computation happens, which operations trigger execution and when shuffles occur helps prevent slow or incorrect pipelines.

## How It Works Internally

1. **Input and plan:** Identify the input partitions, schema and transformation requested.
2. **Mechanism:** An executor is a worker process that runs tasks, stores cached partitions and reports status and metrics to the driver.
3. **Execution:** Executor 1 processes partition 0 while executor 2 processes partition 1.
4. **Validation:** Inspect the logical/physical plan, task metrics, data types and output rows when applicable.

## Visual Explanation

This diagram shows how **What is an executor?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  D["Driver<br/>SparkSession, builds DAG, schedules tasks"] --> CM["Cluster manager<br/>YARN / Kubernetes / Databricks"]
  CM --> E1["Executor 1<br/>task, task, cache"]
  CM --> E2["Executor 2<br/>task, task, cache"]
  CM --> E3["Executor 3<br/>task, task, cache"]
  E1 & E2 & E3 --> ST[("ADLS / S3 data")]
```

## Real-World Example

Executor 1 processes partition 0 while executor 2 processes partition 1.

## Common Mistakes

- Assuming every transformation executes immediately instead of being lazy.
- Ignoring shuffles, skew, schema changes and partition counts.
- Using a Python UDF when an equivalent optimized built-in function exists.

## Troubleshooting

If a Spark job is slow or fails, inspect Spark UI stages, task duration, shuffle read/write, spills, executor memory and the physical plan. Reproduce on a small typed DataFrame, then verify correctness before tuning partitions or joins.

## Interview Questions

### Q: What is an executor?
> level: Basic | type: Definition

An executor is a worker process that runs tasks, stores cached partitions and reports status and metrics to the driver.

### Q: Explain what happens internally.
> level: Intermediate | type: Internal working

Executor 1 processes partition 0 while executor 2 processes partition 1.

### Q: What would you check in production?
> level: Advanced | type: Troubleshooting

Inspect schema, partitioning, shuffle boundaries, skew, task metrics and output quality as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is an executor?</summary>

**Answer:** An executor is a worker process that runs tasks, stores cached partitions and reports status and metrics to the driver. **Example:** Executor 1 processes partition 0 while executor 2 processes partition 1.

</details>

## Practice

1. Identify the input, Spark operation and expected output.
2. Predict whether the operation triggers a shuffle or an action.
3. Explain how to verify its result using a small test dataset and Spark UI.

## Summary

- An executor is a worker process that runs tasks, stores cached partitions and reports status and metrics to the driver.
- Executor 1 processes partition 0 while executor 2 processes partition 1.
