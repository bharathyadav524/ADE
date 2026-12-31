---
id: c01-t164
title: "What is Big Data?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [data-engineering, big-data]
objectives:
  - "Define big data and the Vs."
  - "Explain why distributed systems are needed."
  - "Know the big data ecosystem."
prerequisites: [c01-t163]
related: [c01-t165]
glossary:
  - term: "Big data"
    definition: "Data whose volume, velocity or variety exceeds what traditional single-machine systems can store or process in time."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Big Data?**

## Technical Definition

**Big data** refers to datasets so large, fast or varied that **traditional single-machine tools cannot store or process them in acceptable time**. It is commonly described by the **Vs**: **Volume** (TBs–PBs), **Velocity** (high-speed streams), **Variety** (structured, semi-structured, unstructured), plus **Veracity** (trustworthiness) and **Value**. Big data is handled with **distributed storage and compute**: HDFS/ADLS, Spark, Kafka, Databricks.

## Simple Explanation

One person can count the coins in a jar; counting all coins in a country needs thousands of people counting in parallel. Big data needs many computers working together.

## Why It Matters

Data engineering grew from big data: clickstreams, IoT telemetry, logs and transactions at scale. Knowing why Spark partitions data and why file formats matter comes from big data constraints.

## How It Works Internally

1. Data is split into blocks/partitions across many machines.
2. Compute is sent to where data lives (data locality).
3. Work runs in parallel; results are combined.
4. Replication protects against machine failures.
5. Columnar formats and compression reduce I/O.

## Visual Explanation

![The Vs of big data](images/courses/c01/big-data-vs.svg "The Vs of big data")

## Practical Implementation

Try it yourself:

```python
events_per_sec = 50_000
bytes_per_event = 1_000
per_day_tb = events_per_sec * bytes_per_event * 86_400 / 1e12
print(f"Clickstream volume: {per_day_tb:.2f} TB/day, {per_day_tb * 365:.0f} TB/year")

single_disk_mb_s = 500
hours_to_scan = per_day_tb * 1e6 / single_disk_mb_s / 3600
print(f"One machine scanning one day of data: {hours_to_scan:.1f} hours")
print(f"100 machines in parallel: {hours_to_scan * 60 / 100:.1f} minutes")
```

## Expected Output

```output
Clickstream volume: 4.32 TB/day, 1577 TB/year
One machine scanning one day of data: 2.4 hours
100 machines in parallel: 1.4 minutes
```

## Comparisons

| Traditional data | Big data |
|---|---|
| GBs on one server | TBs–PBs across clusters |
| Mostly structured | All varieties |
| Scale up | Scale out |
| RDBMS | Spark, Kafka, data lakes |

## Common Mistakes

- Using big data tools for small data (overhead without benefit).
- Ignoring veracity — more data does not fix bad data.
- Collecting everything without a value case or retention policy.

## Interview Questions

### Q: What is big data?
> level: Basic | type: Definition | exp: Fresher

Data whose volume, velocity or variety exceeds the capacity of traditional single-machine systems to store and process in time, requiring distributed technologies.

### Q: Explain the Vs of big data.
> level: Basic | type: Conceptual | exp: Fresher

Volume (amount), Velocity (speed of generation), Variety (formats), Veracity (quality/trust) and Value (business usefulness).

### Q: Why is Spark faster than Hadoop MapReduce?
> level: Intermediate | type: Comparison | exp: 1–2 years

Spark keeps intermediate data in memory across stages, builds an optimized DAG of operations, and uses the Catalyst optimizer and Tungsten engine, while MapReduce writes intermediate results to disk between every map and reduce step.

## Practice

1. Estimate yearly volume for 5,000 events/s of 2 KB each.
2. List one tool for each V.

## Summary

- Big data = **too big/fast/varied for one machine**.
- 5 Vs.
- Solved by distributed storage and compute.
