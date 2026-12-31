---
id: c01-t165
title: "What is Distributed Computing?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [data-engineering, distributed-computing, spark]
objectives:
  - "Define distributed computing."
  - "Explain partitioning, parallelism and shuffle."
  - "Simulate map-reduce."
prerequisites: [c01-t164]
related: [c01-t166]
glossary:
  - term: "Distributed computing"
    definition: "Using multiple networked computers that coordinate to solve one problem as a single system."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Distributed Computing?**

## Technical Definition

**Distributed computing** is using **multiple networked computers (nodes) that coordinate to solve a single problem**, appearing to users as one system. Work and data are **partitioned** across nodes, processed **in parallel**, and results are **combined**. A **coordinator/driver** plans tasks and **workers/executors** run them. Key challenges: network cost (**shuffles**), **fault tolerance**, **data skew** and consistency (CAP theorem). Examples: Apache Spark, Hadoop, Kafka, distributed databases.

## Simple Explanation

To count votes for a whole state, each district counts its own ballots at the same time, then sends totals to the state office, which adds them up.

## Why It Matters

Spark on Databricks is distributed computing: a driver splits a job into stages and tasks over partitions on worker nodes. Understanding partitions, shuffles and skew is essential to tune Spark jobs and answer interview questions.

## How It Works Internally

1. Input data is split into **partitions**.
2. The driver builds a plan (DAG) and sends **tasks** to workers.
3. Each worker processes its partitions in parallel (map).
4. Data with the same key is exchanged between nodes (**shuffle**).
5. Partial results are reduced and combined; failed tasks are retried on other nodes.

## Visual Explanation

![Driver and workers](images/courses/c01/distributed-computing.svg "Driver and workers")

## Practical Implementation

Try it yourself:

```python
from concurrent.futures import ProcessPoolExecutor
from collections import Counter

text = ("data pipeline data lake spark data spark lakehouse pipeline data " * 2000).split()
partitions = [text[i::4] for i in range(4)]                 # split work into 4 partitions

def map_count(words):                                        # runs in parallel on "workers"
    return Counter(words)

if __name__ == "__main__":
    with ProcessPoolExecutor(max_workers=4) as pool:
        partials = list(pool.map(map_count, partitions))
    total = sum(partials, Counter())                        # reduce / combine
    print("Partitions:", len(partitions), "| words per partition:", [len(p) for p in partitions])
    print("Top words:", total.most_common(3))
```

## Expected Output

```output
Partitions: 4 | words per partition: [5000, 5000, 5000, 5000]
Top words: [('data', 8000), ('spark', 4000), ('pipeline', 4000)]
```

Four processes counted their own partitions in parallel, then the partial counts were combined — the map-reduce idea behind Spark's `groupBy().count()`.

## Comparisons

| Concept | Meaning in Spark |
|---|---|
| Partition | Chunk of data processed by one task |
| Task | Unit of work on one partition |
| Stage | Group of tasks without a shuffle |
| Shuffle | Redistributing data by key across nodes |
| Skew | One partition much larger than others |

## Common Mistakes

- Collecting big data to the driver (`collect()`), causing out-of-memory.
- Too few or too many partitions.
- Ignoring skew — one slow task delays the whole stage.

## Interview Questions

### Q: What is distributed computing?
> level: Basic | type: Definition | exp: Fresher

Multiple networked computers coordinating to solve one problem as a single system, by partitioning data and work, processing in parallel and combining results.

### Q: What is a shuffle and why is it expensive?
> level: Intermediate | type: Internal working | exp: 1–2 years

A shuffle redistributes data across nodes so records with the same key end up together (for joins, groupBy). It involves disk writes, network transfer and serialization, so it is often the slowest part of a Spark job.

### Q: How do you handle data skew in Spark?
> level: Advanced | type: Troubleshooting | exp: 3–4 years

Detect via uneven task durations in the Spark UI. Fix with Adaptive Query Execution skew join handling, salting hot keys, broadcasting the small side of a join, filtering nulls/hot keys separately, or repartitioning on a better key.

## Practice

1. Change to 8 partitions and compare sizes.
2. Open the Spark UI of a job and find its stages.

## Summary

- Distributed = **split, process in parallel, combine**.
- Driver plans, workers execute.
- Minimize shuffles; watch skew.
