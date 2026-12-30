---
id: c22-t014
title: "What is a DAG in Spark?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [apache-spark, pyspark, what-is-a-dag-in-spark]
objectives:
  - Explain the concept in a short technical interview answer.
  - Understand execution mechanics and relevant syntax.
prerequisites: [c22-t013]
related: [c22-t015]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**What is a DAG in Spark?**

## Short Interview Definition

A Spark DAG is a directed acyclic graph of transformation dependencies used to plan execution and recover partitions through lineage.

## Technical Definition

A Spark DAG is a directed acyclic graph of transformation dependencies used to plan execution and recover partitions through lineage.

## Detailed Textbook Explanation

A Spark DAG is a directed acyclic graph of transformation dependencies used to plan execution and recover partitions through lineage.

**Worked situation:** A filter feeds a projection, which feeds an aggregation.

## Simple Explanation

Imagine a dataset too large for one computer. Spark divides work among executors, but the exact behavior depends on the operation. For this topic: A filter feeds a projection, which feeds an aggregation.

## Why It Matters

A Spark DAG is a directed acyclic graph of transformation dependencies used to plan execution and recover partitions through lineage. Knowing where computation happens, which operations trigger execution and when shuffles occur helps prevent slow or incorrect pipelines.

## How It Works Internally

1. **Input and plan:** Identify the input partitions, schema and transformation requested.
2. **Mechanism:** A Spark DAG is a directed acyclic graph of transformation dependencies used to plan execution and recover partitions through lineage.
3. **Execution:** A filter feeds a projection, which feeds an aggregation.
4. **Validation:** Inspect the logical/physical plan, task metrics, data types and output rows when applicable.

## Visual Explanation

This diagram shows how **What is a DAG in Spark?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  A["extract_orders"] --> C["transform_sales"]
  B["extract_customers"] --> C
  C --> D["load_warehouse"]
  D --> E["refresh_dashboard"]
  C -.->|"fail: retry 3x with backoff, then alert"| C
```

## Real-World Example

A filter feeds a projection, which feeds an aggregation.

## Common Mistakes

- Assuming every transformation executes immediately instead of being lazy.
- Ignoring shuffles, skew, schema changes and partition counts.
- Using a Python UDF when an equivalent optimized built-in function exists.

## Troubleshooting

If a Spark job is slow or fails, inspect Spark UI stages, task duration, shuffle read/write, spills, executor memory and the physical plan. Reproduce on a small typed DataFrame, then verify correctness before tuning partitions or joins.

## Interview Questions

### Q: What is a DAG in Spark?
> level: Basic | type: Definition

A Spark DAG is a directed acyclic graph of transformation dependencies used to plan execution and recover partitions through lineage.

### Q: Explain what happens internally.
> level: Intermediate | type: Internal working

A filter feeds a projection, which feeds an aggregation.

### Q: What would you check in production?
> level: Advanced | type: Troubleshooting

Inspect schema, partitioning, shuffle boundaries, skew, task metrics and output quality as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is a dag in spark?</summary>

**Answer:** A Spark DAG is a directed acyclic graph of transformation dependencies used to plan execution and recover partitions through lineage. **Example:** A filter feeds a projection, which feeds an aggregation.

</details>

## Practice

1. Identify the input, Spark operation and expected output.
2. Predict whether the operation triggers a shuffle or an action.
3. Explain how to verify its result using a small test dataset and Spark UI.

## Summary

- A Spark DAG is a directed acyclic graph of transformation dependencies used to plan execution and recover partitions through lineage.
- A filter feeds a projection, which feeds an aggregation.
