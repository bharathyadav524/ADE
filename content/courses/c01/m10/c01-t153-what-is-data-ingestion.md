---
id: c01-t153
title: "What is Data Ingestion?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [data-engineering, ingestion]
objectives:
  - "Define data ingestion and its modes."
  - "Implement watermark-based incremental loads."
  - "Choose ingestion tools."
prerequisites: [c01-t152]
related: [c01-t154]
glossary:
  - term: "Data ingestion"
    definition: "Bringing data from source systems into a target storage or platform for processing."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Data Ingestion?**

## Technical Definition

**Data ingestion** is the process of **bringing data from source systems into a target platform** — a data lake, warehouse or stream — so it can be processed. Modes: **full load** (copy everything), **incremental load** (only new/changed rows using a **watermark** like `modified_at`), **change data capture (CDC)** (read the database's change log including deletes), and **streaming** (continuous events). Tools: ADF Copy activity, Fabric, Databricks Auto Loader, Event Hubs/Kafka, Debezium.

## Simple Explanation

Ingestion is the delivery truck that brings raw materials to the factory. Full load brings the whole warehouse each time; incremental brings only what is new since the last trip.

## Why It Matters

Ingestion is usually the first and most failure-prone step: source availability, API limits, schema changes, late-arriving data. Watermark-based incremental loads are a classic interview question.

## How It Works Internally

1. Read the last **watermark** saved from the previous run.
2. Query the source for rows with `modified_at > watermark`.
3. Land them in the raw zone (with load timestamp, source file name).
4. Save the new watermark = max(`modified_at`) loaded — only after success.
5. Downstream merges the changes into curated tables.

## Visual Explanation

![Ingestion patterns](images/courses/c01/ingestion-patterns.svg "Ingestion patterns")

## Practical Implementation

Try it yourself:

```python
import sqlite3

src = sqlite3.connect(":memory:")
src.execute("CREATE TABLE orders (id INT, amount INT, modified_at TEXT)")
src.executemany("INSERT INTO orders VALUES (?, ?, ?)",
                [(1, 500, "2026-12-01 10:00"), (2, 300, "2026-12-01 11:00"), (3, 700, "2026-12-02 09:00")])
state = {"watermark": "1900-01-01 00:00"}
lake = []

def incremental_load():
    rows = src.execute("SELECT * FROM orders WHERE modified_at > ? ORDER BY modified_at",
                       (state["watermark"],)).fetchall()
    lake.extend(rows)
    if rows:
        state["watermark"] = rows[-1][2]          # save only after successful landing
    print(f"Loaded {len(rows)} rows; watermark = {state['watermark']}")

incremental_load()
src.execute("UPDATE orders SET amount = 350, modified_at = '2026-12-03 08:00' WHERE id = 2")
src.execute("INSERT INTO orders VALUES (4, 200, '2026-12-03 09:30')")
incremental_load()
incremental_load()
```

## Expected Output

```output
Loaded 3 rows; watermark = 2026-12-02 09:00
Loaded 2 rows; watermark = 2026-12-03 09:30
Loaded 0 rows; watermark = 2026-12-03 09:30
```

The second run picked up the updated order 2 and new order 4 only; the third run found nothing new.

## Comparisons

| Pattern | Pros | Cons |
|---|---|---|
| Full load | Simple, catches deletes | Slow, expensive for big tables |
| Incremental (watermark) | Fast, cheap | Misses hard deletes; needs reliable modified column |
| CDC | Captures inserts/updates/deletes | Needs DB features/tools |
| Streaming | Lowest latency | More complex to operate |

## Common Mistakes

- Updating the watermark before the load succeeds → data loss.
- Using a watermark column that is not updated on every change.
- Ignoring time zones in watermark comparisons.

## Interview Questions

### Q: What is data ingestion?
> level: Basic | type: Definition | exp: Fresher

Bringing data from source systems into a target platform such as a data lake or warehouse, by full load, incremental load, CDC or streaming.

### Q: How do you implement an incremental load?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Store a watermark (last max modified timestamp or ID) in a control table; each run selects rows greater than it, lands them, then updates the watermark only after success; downstream MERGE applies the changes. Handle deletes via soft-delete flags or CDC.

### Q: What is CDC and when is it better than watermark loads?
> level: Intermediate | type: Comparison | exp: 1–2 years

Change Data Capture reads the database's transaction/change log to get every insert, update and delete in order. It is better when deletes must be captured, no reliable modified column exists, or near-real-time sync is needed.

## Practice

1. Add a hard delete in the source and show the watermark approach misses it.
2. Store the watermark in a control table instead of a dict.

## Summary

- Ingestion = **source → platform**.
- Full, incremental (watermark), CDC, streaming.
- Advance the watermark only after success.
