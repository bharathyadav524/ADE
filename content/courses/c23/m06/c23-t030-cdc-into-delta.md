---
id: c23-t030
title: "CDC into Delta"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, cdc-into-delta]
objectives:
  - "Answer 'CDC into Delta' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t029]
related: [c23-t013, c23-t028, c23-t041]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**CDC into Delta**

## Short Interview Definition

CDC into Delta means applying change events captured from a source system (inserts, updates, deletes from database logs) to a Delta table, usually by landing them in Bronze and MERGEing ordered, deduplicated changes into Silver.

## Technical Definition

Change Data Capture tools such as Debezium, Azure Data Factory/Fabric CDC connectors, SQL Server CDC, Oracle GoldenGate, Fivetran or AWS DMS emit events with an operation type and an ordering field (LSN, SCN, sequence or timestamp). Pipeline: land raw events in Bronze (append-only), then for each batch keep the latest event per key by sequence, and MERGE into Silver: `op = 'D'` → delete, otherwise upsert. Databricks also offers `APPLY CHANGES INTO` / `AUTO CDC` in declarative pipelines, which handles ordering and SCD Type 1/2.

## Detailed Explanation

Key design rules:

- **Ordering:** apply changes by source sequence (LSN), not arrival time. Events can arrive late or out of order.
- **Late events:** do not let an older event overwrite a newer one. Add `WHEN MATCHED AND s.seq > t.seq` to the MERGE.
- **Deletes:** either hard delete or soft delete (`is_deleted = true`) depending on downstream needs.
- **Initial load:** take a snapshot first, then apply CDC from the snapshot's position.
- **Replay:** keep Bronze so you can rebuild Silver from raw events.

CDC (source → Delta) and CDF (Delta → downstream) are often used together.

**Practical situation:** Debezium streams MySQL `orders` changes to Kafka, a Databricks stream writes them to `bronze.orders_cdc`, and a `foreachBatch` MERGE applies them to `silver.orders` using `binlog_position` for ordering.

## Simple Explanation

CDC is like receiving SMS alerts for every change in your bank account and updating your own notebook from those alerts. You must apply them in the bank's order, not the order the SMS arrived.

## Why It Matters

Most enterprise lakehouses get data from operational databases through CDC. Ordering, deletes and late events are common interview scenarios.

## How It Works Internally

1. CDC tool reads the source database transaction log.
2. Events (op, key, values, sequence) land in Bronze, append-only.
3. Each batch: keep latest event per key by sequence.
4. MERGE into Silver with a sequence guard: only newer events change rows.
5. Deletes remove or soft-delete rows; inserts and updates upsert.

## Visual Explanation

This diagram shows how **CDC into Delta** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC[("source DB")] --> LOG["transaction log / CDC table"]
  LOG --> OPS["insert, update, delete rows + operation"]
  OPS --> APPLY["MERGE into target in order"]
  APPLY --> T[("target in sync")]
```

## Comparison Table

| Approach | Pros | Cons |
| --- | --- | --- |
| Hard delete | Silver mirrors source | History lost (use time travel/Bronze) |
| Soft delete flag | Keeps history, easy audit | Consumers must filter is_deleted |
| SCD Type 2 | Full history of changes | More complex MERGE, bigger table |

## Real-World Example

A bank's core system changes arrive through SQL Server CDC. A late event with an older LSN arrived after a newer one; the sequence guard in MERGE ignored it, preventing a balance from reverting to an old value.

## Python Syntax and Verified Output

```python
silver = {101: {"status": "SHIPPED", "seq": 9}}
events = [
    {"id": 101, "op": "U", "status": "PACKED",    "seq": 7},   # late, older event
    {"id": 102, "op": "I", "status": "NEW",       "seq": 10},
    {"id": 102, "op": "U", "status": "PACKED",    "seq": 12},
]
latest = {}
for e in events:
    if e["id"] not in latest or e["seq"] > latest[e["id"]]["seq"]:
        latest[e["id"]] = e
for k, e in latest.items():
    cur = silver.get(k)
    if cur and e["seq"] <= cur["seq"]:
        print("ignored stale event for", k, "seq", e["seq"]); continue
    if e["op"] == "D":
        silver.pop(k, None)
    else:
        silver[k] = {"status": e["status"], "seq": e["seq"]}
print(silver)
```

```text
ignored stale event for 101 seq 7
{101: {'status': 'SHIPPED', 'seq': 9}, 102: {'status': 'PACKED', 'seq': 12}}
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Platform Syntax Reference

```sql
MERGE INTO main.silver.orders t
USING (
  SELECT * EXCEPT (rn) FROM (
    SELECT *, ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY lsn DESC) rn
    FROM main.bronze.orders_cdc WHERE batch_id = 77) WHERE rn = 1
) s
ON t.order_id = s.order_id
WHEN MATCHED AND s.op = 'D' AND s.lsn > t.lsn THEN DELETE
WHEN MATCHED AND s.lsn > t.lsn THEN UPDATE SET *
WHEN NOT MATCHED AND s.op <> 'D' THEN INSERT *;
```

**Not executed:** Requires Spark with Delta Lake (or Databricks / Unity Catalog) and real tables. Verify against your runtime version.

## Common Mistakes

- Ordering by arrival time instead of source sequence.
- Skipping the initial snapshot and starting CDC from 'now', missing existing rows.
- Ignoring deletes, so Silver keeps rows that no longer exist in the source.

## Troubleshooting

If Silver rows show old values, check for out-of-order events (compare sequence in Bronze), missing sequence guards, and duplicate keys per batch. For missing rows, check the initial snapshot boundary and whether delete events are mapped correctly. Rebuild Silver from Bronze if logic was wrong.

## Interview Questions

### Q: What is CDC?
> level: Basic | type: Definition

Capturing row-level inserts, updates and deletes from a source system, usually from its transaction log.

### Q: How do you apply CDC events to Delta?
> level: Intermediate | type: Scenario-based

Land raw events in Bronze, keep the latest per key by sequence, and MERGE into Silver handling deletes and upserts.

### Q: How do you handle out-of-order CDC events?
> level: Advanced | type: Scenario-based

Order by source sequence (LSN/SCN), and guard MERGE with s.seq > t.seq so older events cannot overwrite newer state.

### Q: Why keep raw CDC events in Bronze?
> level: Intermediate | type: Scenario-based

For replay, audit and rebuilding Silver if transformation logic changes or bugs are found.

### Q: Difference between CDC and CDF?
> level: Intermediate | type: Comparison

CDC brings changes from source databases into the lakehouse; CDF exposes changes made to a Delta table to downstream consumers.

## Check Your Understanding

<details>
<summary>An UPDATE event with LSN 7 arrives after the row was updated with LSN 9. What should MERGE do?</summary>

**Answer:** Ignore it, because it is older than the current state.

</details>

## Practice

1. Write a MERGE with a sequence guard.
2. Design the initial snapshot + CDC handover for a new table.
3. Decide hard vs soft delete for a customer table.

## Summary

- CDC events land in Bronze, then MERGE into Silver.
- Order by source sequence; guard against stale events.
- Handle deletes and initial snapshots explicitly.
