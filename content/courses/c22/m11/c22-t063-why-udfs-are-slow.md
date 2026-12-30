---
id: c22-t063
title: "Why UDFs are slow"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [apache-spark, pyspark, why-udfs-are-slow]
objectives:
  - Explain the concept in a short technical interview answer.
  - Understand execution mechanics and relevant syntax.
prerequisites: [c22-t062]
related: [c22-t064]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Why UDFs are slow**

## Short Interview Definition

Python UDFs can be slower than built-ins because of Python/JVM serialization, process boundary overhead and limited Catalyst visibility.

## Technical Definition

Python UDFs can be slower than built-ins because of Python/JVM serialization, process boundary overhead and limited Catalyst visibility.

## Detailed Textbook Explanation

Python UDFs can be slower than built-ins because of Python/JVM serialization, process boundary overhead and limited Catalyst visibility.

**Worked situation:** Prefer F.upper over a Python UDF that uppercases strings.

## Simple Explanation

Imagine a dataset too large for one computer. Spark divides work among executors, but the exact behavior depends on the operation. For this topic: Prefer F.upper over a Python UDF that uppercases strings.

## Why It Matters

Python UDFs can be slower than built-ins because of Python/JVM serialization, process boundary overhead and limited Catalyst visibility. Knowing where computation happens, which operations trigger execution and when shuffles occur helps prevent slow or incorrect pipelines.

## How It Works Internally

1. **Input and plan:** Identify the input partitions, schema and transformation requested.
2. **Mechanism:** Python UDFs can be slower than built-ins because of Python/JVM serialization, process boundary overhead and limited Catalyst visibility.
3. **Execution:** Prefer F.upper over a Python UDF that uppercases strings.
4. **Validation:** Inspect the logical/physical plan, task metrics, data types and output rows when applicable.

## Comparison Table

| Approach | Execution |
| --- | --- |
| Built-in function | Optimized JVM SQL expression |
| Python UDF | Python boundary and serialization |

## Visual Explanation

This diagram shows how **Why UDFs are slow** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  B["built-in functions (F.upper, F.when)<br/>run in JVM, optimized"] --> FAST["fast"]
  U["Python UDF<br/>row by row via Python worker"] --> SLOW["slow serialization"]
  PU["pandas UDF<br/>vectorized Arrow batches"] --> MID["faster than plain UDF"]
```

## Real-World Example

Prefer F.upper over a Python UDF that uppercases strings.

## Common Mistakes

- Assuming every transformation executes immediately instead of being lazy.
- Ignoring shuffles, skew, schema changes and partition counts.
- Using a Python UDF when an equivalent optimized built-in function exists.

## Troubleshooting

If a Spark job is slow or fails, inspect Spark UI stages, task duration, shuffle read/write, spills, executor memory and the physical plan. Reproduce on a small typed DataFrame, then verify correctness before tuning partitions or joins.

## Interview Questions

### Q: Why UDFs are slow
> level: Basic | type: Definition

Python UDFs can be slower than built-ins because of Python/JVM serialization, process boundary overhead and limited Catalyst visibility.

### Q: Explain what happens internally.
> level: Intermediate | type: Internal working

Prefer F.upper over a Python UDF that uppercases strings.

### Q: What would you check in production?
> level: Advanced | type: Troubleshooting

Inspect schema, partitioning, shuffle boundaries, skew, task metrics and output quality as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What is the main idea behind why udfs are slow?</summary>

**Answer:** Python UDFs can be slower than built-ins because of Python/JVM serialization, process boundary overhead and limited Catalyst visibility. **Example:** Prefer F.upper over a Python UDF that uppercases strings.

</details>

## Practice

1. Identify the input, Spark operation and expected output.
2. Predict whether the operation triggers a shuffle or an action.
3. Explain how to verify its result using a small test dataset and Spark UI.

## Summary

- Python UDFs can be slower than built-ins because of Python/JVM serialization, process boundary overhead and limited Catalyst visibility.
- Prefer F.upper over a Python UDF that uppercases strings.
