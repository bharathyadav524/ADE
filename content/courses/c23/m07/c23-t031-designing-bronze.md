---
id: c23-t031
title: "Designing Bronze"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, designing-bronze]
objectives:
  - "Answer 'Designing Bronze' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t030]
related: [c23-t032, c23-t033, c23-t034]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**Designing Bronze**

## Short Interview Definition

The Bronze layer stores raw data from sources as faithfully as possible, append-only, with ingestion metadata, so data can be replayed, audited and reprocessed.

## Technical Definition

Bronze tables are Delta tables that land source data with minimal transformation: original fields (often including the raw payload as a string or VARIANT), plus metadata columns such as `_ingest_ts`, `_source_file` (`_metadata.file_path`), `_batch_id` and `_source_system`. Ingestion commonly uses Auto Loader (`cloudFiles`) or `COPY INTO` for files, Structured Streaming from Kafka/Event Hubs, and CDC connectors. Schema handling is permissive: schema inference with evolution or a rescued data column (`_rescued_data`) for unexpected fields. Bronze is typically append-only with long retention.

## Detailed Explanation

Design rules for Bronze:

1. **Keep it raw.** Do not clean, filter or join; that belongs in Silver.
2. **Append-only.** Each arrival is a new row; duplicates are allowed here.
3. **Add lineage metadata.** Ingestion time, source file and batch ID make debugging possible.
4. **Never lose data.** Use rescued-data columns instead of failing on unexpected fields.
5. **Long retention.** Bronze is your replay source for rebuilding Silver.
6. **Restrict access.** Raw data may contain PII; few users need Bronze.

**Practical situation:** JSON order files land in ADLS `landing/orders/`. Auto Loader ingests them into `bronze.orders_raw` every 5 minutes, adding `_ingest_ts`, `_source_file` and `_rescued_data`.

## Simple Explanation

Bronze is like the inward register at a company gate: every parcel is written down exactly as it arrives, with time and sender, even if it is damaged. Sorting and checking happen later.

## Why It Matters

Medallion architecture (Bronze, Silver, Gold) is standard in Databricks and Fabric lakehouses. Interviewers check if you know what belongs in each layer.

## How It Works Internally

1. Source files or events arrive in a landing zone or stream.
2. Auto Loader / streaming reads new data incrementally.
3. Metadata columns are added (ingest time, file path, batch).
4. Unexpected fields go to a rescued-data column.
5. Rows are appended to the Bronze Delta table.

## Visual Explanation

This diagram shows how **Designing Bronze** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["sources"] --> B[("Bronze<br/>raw, append-only, replayable")]
  B --> S[("Silver<br/>cleaned, deduped, conformed")]
  S --> G[("Gold<br/>business aggregates, star schema")]
  G --> BI["Power BI"]
  G --> ML["ML features"]
```

## Comparison Table

| Do in Bronze | Do not do in Bronze |
| --- | --- |
| Store raw fields as received | Business transformations |
| Add ingestion metadata | Deduplicate or filter out rows |
| Rescue unexpected fields | Join with other sources |
| Keep long history | Give wide user access |

## Real-World Example

When a bug in Silver logic was found three months later, the team rebuilt Silver completely from Bronze because Bronze still held every raw record with its source file name.

## Python Syntax and Verified Output

```python
from datetime import datetime
landing = [{"order_id": "1", "amount": "250", "coupon": "DIWALI"},
           {"order_id": "2", "amount": "abc"}]
expected = {"order_id", "amount"}
bronze = []
for i, rec in enumerate(landing):
    row = {k: rec.get(k) for k in expected}
    extra = {k: v for k, v in rec.items() if k not in expected}
    row["_rescued_data"] = extra or None
    row["_ingest_ts"] = datetime(2026, 12, 8, 6, 0).isoformat()
    row["_source_file"] = "landing/orders/2026-12-08/file1.json"
    bronze.append(row)
for r in bronze:
    print(r)
```

```text
{'amount': '250', 'order_id': '1', '_rescued_data': {'coupon': 'DIWALI'}, '_ingest_ts': '2026-12-08T06:00:00', '_source_file': 'landing/orders/2026-12-08/file1.json'}
{'amount': 'abc', 'order_id': '2', '_rescued_data': None, '_ingest_ts': '2026-12-08T06:00:00', '_source_file': 'landing/orders/2026-12-08/file1.json'}
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Platform Syntax Reference

```python
(spark.readStream.format("cloudFiles")
   .option("cloudFiles.format", "json")
   .option("cloudFiles.schemaLocation", "/chk/bronze_orders/schema")
   .option("cloudFiles.schemaEvolutionMode", "rescue")
   .load("abfss://landing@mylake.dfs.core.windows.net/orders/")
   .selectExpr("*", "current_timestamp() AS _ingest_ts",
               "_metadata.file_path AS _source_file")
   .writeStream
   .option("checkpointLocation", "/chk/bronze_orders")
   .trigger(availableNow=True)
   .toTable("main.bronze.orders_raw"))
```

**Not executed:** Requires a Spark session with Delta Lake (or Databricks) and real tables. Verify against your runtime version.

## Common Mistakes

- Cleaning or filtering in Bronze, so raw data can no longer be replayed.
- Not storing the source file name or ingest time.
- Short retention or VACUUM settings that remove the replay history you need.

## Troubleshooting

If Bronze row counts do not match files received, check the Auto Loader checkpoint (files already processed), `cloudFiles` notification or listing mode, and malformed records in `_rescued_data` or bad-records paths. Never delete a stream checkpoint unless you intend to reprocess everything.

## Interview Questions

### Q: What is the Bronze layer?
> level: Basic | type: Definition

The raw landing layer of Medallion architecture: source data stored as received, append-only, with ingestion metadata.

### Q: Should you deduplicate in Bronze?
> level: Intermediate | type: Scenario-based

Usually no. Keep everything raw for replay; deduplicate in Silver.

### Q: What metadata columns do you add in Bronze?
> level: Intermediate | type: Scenario-based

Ingestion timestamp, source file path, batch or run ID, source system, and a rescued-data column.

### Q: How do you avoid losing records with unexpected schema?
> level: Advanced | type: Scenario-based

Use Auto Loader with rescue mode or a `_rescued_data` column so unknown fields are kept instead of failing or being dropped.

## Check Your Understanding

<details>
<summary>A Silver bug is found after 3 months. What Bronze property lets you fix history?</summary>

**Answer:** Bronze keeps all raw records long-term, so Silver can be rebuilt from it.

</details>

## Practice

1. Design Bronze columns for an orders JSON feed.
2. Set up Auto Loader with rescue mode on a test folder.
3. Write the retention policy for Bronze in your project.

## Summary

- Bronze = raw, append-only, with ingestion metadata.
- Never lose data; rescue unexpected fields.
- Bronze is the replay source for Silver.
