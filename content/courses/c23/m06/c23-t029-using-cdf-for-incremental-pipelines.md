---
id: c23-t029
title: "Using CDF for incremental pipelines"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, using-cdf-for-incremental-pipelines]
objectives:
  - "Answer 'Using CDF for incremental pipelines' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t028]
related: [c23-t028, c23-t030, c23-t033]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**Using CDF for incremental pipelines**

## Short Interview Definition

An incremental CDF pipeline reads only changes since the last processed version, reduces them to the latest change per key, and MERGEs them into the downstream table, storing the processed version as a checkpoint.

## Technical Definition

Two common patterns: (1) **Structured Streaming** with `readStream.option('readChangeFeed','true')` from a starting version and `foreachBatch` to MERGE into the target, with progress tracked in the stream checkpoint; (2) **batch** with `table_changes(t, last+1, latest)` and a control table storing `last_version`. In both, drop `update_preimage`, deduplicate by key keeping the highest `_commit_version` (and ordering within a commit if needed), then MERGE: deletes delete, inserts/postimages upsert. Aggregated Gold tables recompute only affected keys/partitions.

## Detailed Explanation

Steps that make CDF pipelines correct:

1. **Track progress durably:** the stream checkpoint or a control table with the last committed version.
2. **Take a consistent end version:** read the latest version once at start and process up to it.
3. **Reduce changes:** one final change per key from the batch.
4. **Apply idempotently:** MERGE, so a retry of the same range gives the same result.
5. **Update checkpoint only after the MERGE commits.**

For aggregated Gold tables (for example daily revenue), find the affected dates from the changes and recompute only those dates with replaceWhere.

**Practical situation:** `silver.orders` (CDF enabled) feeds `gold.daily_revenue`. Every 10 minutes, the job finds which `order_date` values changed and recomputes only those days.

## Simple Explanation

Instead of recounting all money in the shop every evening, you only add today's receipts and subtract today's refunds, then note in your diary which receipt number you reached.

## Why It Matters

Incremental processing is how real pipelines scale. Interviewers expect checkpoints, deduplication and idempotent MERGE in your answer.

## How It Works Internally

1. Read last_version from the control table (or stream checkpoint).
2. Read changes from last_version + 1 to current version.
3. Drop update_preimage rows.
4. Keep the latest change per key by _commit_version.
5. MERGE into target: delete for delete, upsert for insert/postimage.
6. Save the new last_version only after MERGE succeeds.

## Visual Explanation

Concept map for **Using CDF for incremental pipelines**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Delta Lake & Lakehouse Architecture<br/>module: Change Data Feed"] --> T(["Using CDF for incremental<br/>pipelines"])
  T --> D["What it is<br/>Two common patterns: (1)<br/>Structured Streaming with<br/>readStream.option('readChangeFeed','true')<br/>from a starting version ..."]
  T --> W["Why it matters<br/>Incremental processing is how real<br/>pipelines scale."]
  D --> E["Real example<br/>A ride-hailing company replaced a<br/>nightly 4-hour full rebuild of<br/>driver metrics with a CDF stream<br/>that ..."]
  D --> M["Watch out<br/>Updating the checkpoint/control<br/>version before the MERGE commits."]
```

## Real-World Example

A ride-hailing company replaced a nightly 4-hour full rebuild of driver metrics with a CDF stream that updates Gold in minutes, using `foreachBatch` MERGE and a 10-minute trigger.

## Python Syntax and Verified Output

```python
changes = [
    {"id": 1, "amt": 100, "t": "insert",           "v": 51},
    {"id": 1, "amt": 100, "t": "update_preimage",  "v": 52},
    {"id": 1, "amt": 120, "t": "update_postimage", "v": 52},
    {"id": 2, "amt": 50,  "t": "insert",           "v": 53},
    {"id": 2, "amt": 50,  "t": "delete",           "v": 55},
]
gold = {3: 70}
control = {"last_version": 50}
latest = {}
for c in sorted(changes, key=lambda c: c["v"]):
    if c["t"] != "update_preimage":
        latest[c["id"]] = c                  # keep last change per key
for k, c in latest.items():                  # idempotent MERGE
    if c["t"] == "delete":
        gold.pop(k, None)
    else:
        gold[k] = c["amt"]
control["last_version"] = max(c["v"] for c in changes)
print("gold:", dict(sorted(gold.items())))
print("control:", control)
```

```text
gold: {1: 120, 3: 70}
control: {'last_version': 55}
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Platform Syntax Reference

```python
from delta.tables import DeltaTable
from pyspark.sql import functions as F, Window

def upsert(batch_df, batch_id):
    w = Window.partitionBy("order_id").orderBy(F.col("_commit_version").desc())
    latest = (batch_df.filter("_change_type != 'update_preimage'")
              .withColumn("rn", F.row_number().over(w)).filter("rn = 1"))
    (DeltaTable.forName(spark, "main.gold.orders_current").alias("t")
       .merge(latest.alias("s"), "t.order_id = s.order_id")
       .whenMatchedDelete(condition="s._change_type = 'delete'")
       .whenMatchedUpdateAll(condition="s._change_type != 'delete'")
       .whenNotMatchedInsertAll(condition="s._change_type != 'delete'")
       .execute())

(spark.readStream.option("readChangeFeed", "true").option("startingVersion", 51)
   .table("main.silver.orders")
   .writeStream.foreachBatch(upsert)
   .option("checkpointLocation", "/chk/gold_orders_current")
   .trigger(availableNow=True).start())
```

**Not executed:** Requires a Spark session with Delta Lake (or Databricks) and real tables. Verify against your runtime version.

## Common Mistakes

- Updating the checkpoint/control version before the MERGE commits.
- Not deduplicating keys that changed several times in the range.
- Using whenMatchedUpdateAll on CDF rows without dropping metadata columns from the target schema mapping.

## Troubleshooting

If Gold totals drift from Silver, compare a full recompute for one day with the incremental result. Common causes: preimages processed as rows, out-of-order application, a skipped version range after a failure, or deletes ignored. Rebuild affected days and fix the logic.

## Interview Questions

### Q: How do you build an incremental pipeline with CDF?
> level: Basic | type: Scenario-based

Read changes since the last processed version, drop preimages, keep the latest change per key, MERGE into the target and save the new version after success.

### Q: Where do you store progress?
> level: Intermediate | type: Scenario-based

In the Structured Streaming checkpoint, or a control table holding last_version per source table.

### Q: How do you incrementally update an aggregate table?
> level: Advanced | type: Scenario-based

Find affected keys/dates from the changes and recompute only those slices (replaceWhere or MERGE).

### Q: What happens if the job fails after MERGE but before saving progress?
> level: Advanced | type: Scenario-based

The next run reprocesses the same range; because the MERGE is idempotent, the result is unchanged.

## Check Your Understanding

<details>
<summary>Why must the control version be saved only after the MERGE commits?</summary>

**Answer:** If saved earlier and the MERGE fails, those changes would be skipped forever.

</details>

## Practice

1. Implement the Python simulation with a failure before saving progress and rerun.
2. Write a foreachBatch MERGE from CDF.
3. Design incremental recompute for a daily revenue table.

## Summary

- Read changes since last version; reduce per key; MERGE idempotently.
- Save progress only after a successful commit.
- Recompute only affected slices for aggregates.
