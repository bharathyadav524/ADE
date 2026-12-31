---
id: c01-t159
title: "What is Batch Processing?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [data-engineering, batch-processing]
objectives:
  - "Define batch processing."
  - "Design batch windows and partitions."
  - "Know batch tools."
prerequisites: [c01-t158]
related: [c01-t160]
glossary:
  - term: "Batch processing"
    definition: "Processing a bounded set of accumulated data together as a scheduled job."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Batch Processing?**

## Technical Definition

**Batch processing** is processing a **bounded, accumulated set of data together** in a single job, usually on a **schedule** (hourly, nightly) or when a file arrives. It optimizes **throughput** over latency. Typical tools: Spark/Databricks jobs, ADF pipelines, SQL stored procedures, Hadoop MapReduce. Batches are often processed by **partition** (e.g. one day) so they can be rerun safely.

## Simple Explanation

Washing clothes once a week in one big load instead of washing each shirt as soon as you take it off.

## Why It Matters

Most reporting pipelines are batch: daily sales, monthly finance close, nightly warehouse refresh. Designing batches by date partition with idempotent writes makes reruns and backfills easy.

## How It Works Internally

1. Data accumulates in sources or the lake.
2. A scheduler triggers the job at a set time or on file arrival.
3. The job reads the bounded input (e.g. `order_date = 2026-12-30`).
4. It transforms and writes outputs, overwriting that partition (idempotent).
5. Success/failure is logged; downstream jobs start after it.

## Visual Explanation

![Batch processes bounded data](images/courses/c01/batch-vs-stream.svg "Batch processes bounded data")

## Practical Implementation

Try it yourself:

```python
from collections import defaultdict

events = [("2026-12-29", 100), ("2026-12-30", 250), ("2026-12-30", 150), ("2026-12-31", 400)]
warehouse = {}

def run_batch(day):
    total = sum(a for d, a in events if d == day)
    warehouse[day] = total                    # overwrite partition = safe rerun
    print(f"Batch {day}: total = {total}")

for day in ["2026-12-30", "2026-12-30", "2026-12-31"]:   # rerun of 30th is harmless
    run_batch(day)
print("Warehouse:", warehouse)
```

## Expected Output

```output
Batch 2026-12-30: total = 400
Batch 2026-12-30: total = 400
Batch 2026-12-31: total = 400
Warehouse: {'2026-12-30': 400, '2026-12-31': 400}
```

## Comparisons

| Batch | Stream |
|---|---|
| Bounded data | Unbounded events |
| Scheduled / triggered | Continuous |
| Minutes–hours latency | Milliseconds–seconds |
| High throughput, simpler | Lower latency, more complex |

## Common Mistakes

- Appending in batches so reruns create duplicates.
- Batch windows that overlap or leave gaps.
- Huge single batches when incremental partitions would be faster.

## Interview Questions

### Q: What is batch processing?
> level: Basic | type: Definition | exp: Fresher

Processing a bounded set of accumulated data together in a scheduled or triggered job, optimizing throughput rather than latency.

### Q: How do you make batch jobs rerunnable?
> level: Intermediate | type: Production engineering | exp: 1–2 years

Process by partition (e.g., date), overwrite or MERGE that partition rather than append, parameterize the date, and keep jobs deterministic so reruns and backfills produce the same result.

### Q: What is a backfill?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Re-running a pipeline for past periods — to load history, fix a bug or add a new column — usually by looping over date partitions with the same idempotent job.

## Practice

1. Add a backfill loop for three past days.
2. Decide a schedule for a report needed at 8 AM.

## Summary

- Batch = **bounded data, scheduled job**.
- Partition + overwrite = idempotent.
- Most reporting is batch.
