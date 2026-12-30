---
id: c23-t040
title: "Build a Bronze-Silver-Gold pipeline"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, build-a-bronze-silver-gold-pipeline]
objectives:
  - "Answer 'Build a Bronze-Silver-Gold pipeline' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t039]
related: [c23-t031, c23-t032, c23-t033]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**Build a Bronze-Silver-Gold pipeline**

## Short Interview Definition

This project builds an end-to-end Medallion pipeline: raw order files land in Bronze with Auto Loader, are cleaned and merged into Silver, and are aggregated into Gold daily revenue, all as Delta tables with incremental, idempotent loads.

## Technical Definition

Components: ADLS Gen2 landing container; Auto Loader stream (`cloudFiles`, `availableNow` trigger) to `bronze.orders_raw` with metadata columns; Silver stream from Bronze using `foreachBatch` to parse, validate (quarantine), deduplicate by `order_id` and MERGE; Silver CDF enabled; Gold job reads Silver changes, finds affected dates and recomputes `gold.daily_revenue` with `REPLACE WHERE`; Databricks Workflows schedules Bronze → Silver → Gold tasks with retries; maintenance runs OPTIMIZE and VACUUM; data quality metrics are logged.

## Detailed Explanation

**Project scope**

- Source: JSON order files dropped every few minutes into `landing/orders/`.
- Bronze: `prod.bronze_sales.orders_raw` (append-only, raw, metadata).
- Silver: `prod.silver_sales.orders` (one row per order_id, typed, validated) + `orders_quarantine`.
- Gold: `prod.gold_sales.daily_revenue` (order_date, city, revenue, order_count).

**Acceptance checks**

1. Rerunning any task does not duplicate data.
2. Bronze rows = files' records; Silver + quarantine reconcile with new Bronze rows.
3. Gold revenue for a day equals SUM(amount) in Silver for that day.
4. A late update to an old order updates that old day's revenue.
5. History shows each task's commits; RESTORE works on Silver.

**Practical situation:** A quick-commerce company in Hyderabad uses this exact pattern to show city-wise revenue every 15 minutes to operations managers.

## Simple Explanation

Bronze is the gate register, Silver is the sorted and checked stock, Gold is the daily sales summary on the manager's desk. Each step only processes what is new.

## Why It Matters

Interviewers love 'walk me through a pipeline you built'. This project gives you a complete, defensible design.

## How It Works Internally

1. Create catalogs/schemas and tables with explicit schemas, CDF on Silver.
2. Bronze: Auto Loader from landing to bronze.orders_raw with metadata and rescue mode.
3. Silver: stream from Bronze; foreachBatch parses, validates, quarantines, deduplicates and MERGEs.
4. Gold: read Silver CDF since last version, collect affected dates, recompute them with REPLACE WHERE.
5. Orchestrate as a 3-task Databricks Workflow with retries and alerts.
6. Schedule OPTIMIZE/VACUUM and run reconciliation checks.

## Visual Explanation

This diagram shows how **Build a Bronze-Silver-Gold pipeline** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["sources"] --> B[("Bronze<br/>raw, append-only, replayable")]
  B --> S[("Silver<br/>cleaned, deduped, conformed")]
  S --> G[("Gold<br/>business aggregates, star schema")]
  G --> BI["Power BI"]
  G --> ML["ML features"]
```

## Comparison Table

| Layer | Table | Load pattern | Key checks |
| --- | --- | --- | --- |
| Bronze | orders_raw | Auto Loader append | Records per file, rescued data |
| Silver | orders | foreachBatch MERGE by order_id | Not-null id, amount >= 0, unique id |
| Silver | orders_quarantine | Append with reason | Quarantine rate alert |
| Gold | daily_revenue | REPLACE WHERE affected dates | Revenue = Silver sum |

## Real-World Example

After go-live, a payment-gateway bug sent negative amounts for one hour. They went to quarantine, the alert fired at a 2% threshold, Gold stayed correct, and the records were reprocessed after the source fix.

## Python Syntax and Verified Output

```python
import json
landing = ['{"order_id":1,"city":"Hyderabad","amount":"250","order_date":"2026-12-07","ts":1}',
           '{"order_id":1,"city":"Hyderabad","amount":"300","order_date":"2026-12-07","ts":2}',
           '{"order_id":2,"city":"Pune","amount":"-10","order_date":"2026-12-07","ts":1}',
           '{"order_id":3,"city":"Pune","amount":"120","order_date":"2026-12-08","ts":1}']
bronze = [dict(json.loads(x), _source_file="f1.json") for x in landing]   # Bronze: raw
silver, quarantine = {}, []
for r in sorted(bronze, key=lambda r: r["ts"]):                           # Silver
    amt = float(r["amount"])
    if amt < 0:
        quarantine.append(r["order_id"]); continue
    silver[r["order_id"]] = {"city": r["city"], "amount": amt, "date": r["order_date"]}
gold = {}                                                                  # Gold
for o in silver.values():
    k = (o["date"], o["city"]); gold[k] = gold.get(k, 0) + o["amount"]
print("bronze rows:", len(bronze), "silver rows:", len(silver), "quarantined:", quarantine)
for k, v in sorted(gold.items()):
    print("gold", k, v)
assert sum(gold.values()) == sum(o["amount"] for o in silver.values())
print("reconciliation OK")
```

```text
bronze rows: 4 silver rows: 2 quarantined: [2]
gold ('2026-12-07', 'Hyderabad') 300.0
gold ('2026-12-08', 'Pune') 120.0
reconciliation OK
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Platform Syntax Reference

```python
from pyspark.sql import functions as F, Window
from delta.tables import DeltaTable

# ---- Bronze ----
(spark.readStream.format("cloudFiles")
   .option("cloudFiles.format", "json")
   .option("cloudFiles.schemaLocation", "/chk/bronze_orders/schema")
   .option("cloudFiles.schemaEvolutionMode", "rescue")
   .load("abfss://landing@contosolake.dfs.core.windows.net/orders/")
   .select("*", F.current_timestamp().alias("_ingest_ts"),
           F.col("_metadata.file_path").alias("_source_file"))
   .writeStream.option("checkpointLocation", "/chk/bronze_orders")
   .trigger(availableNow=True).toTable("prod.bronze_sales.orders_raw"))

# ---- Silver ----
def to_silver(batch, batch_id):
    typed = (batch.select(F.col("order_id").cast("bigint"), F.initcap(F.trim("city")).alias("city"),
                          F.col("amount").cast("decimal(12,2)"), F.to_date("order_date").alias("order_date"),
                          F.col("ts").cast("long")))
    bad = typed.filter("order_id IS NULL OR amount IS NULL OR amount < 0")
    (bad.withColumn("reason", F.lit("failed validation")).withColumn("batch_id", F.lit(batch_id))
        .write.mode("append").saveAsTable("prod.silver_sales.orders_quarantine"))
    w = Window.partitionBy("order_id").orderBy(F.col("ts").desc())
    good = (typed.subtract(bad).withColumn("rn", F.row_number().over(w))
                 .filter("rn = 1").drop("rn"))
    (DeltaTable.forName(spark, "prod.silver_sales.orders").alias("t")
        .merge(good.alias("s"), "t.order_id = s.order_id")
        .whenMatchedUpdateAll(condition="s.ts > t.ts")
        .whenNotMatchedInsertAll().execute())

(spark.readStream.table("prod.bronze_sales.orders_raw")
   .writeStream.foreachBatch(to_silver)
   .option("checkpointLocation", "/chk/silver_orders")
   .trigger(availableNow=True).start())

# ---- Gold (SQL, after reading Silver CDF into a temp view `affected_dates`) ----
# INSERT INTO prod.gold_sales.daily_revenue
# REPLACE WHERE order_date IN (SELECT order_date FROM affected_dates)
# SELECT order_date, city, SUM(amount) AS revenue, COUNT(*) AS order_count
# FROM prod.silver_sales.orders
# WHERE order_date IN (SELECT order_date FROM affected_dates)
# GROUP BY order_date, city;
```

**Not executed:** Requires a Spark session with Delta Lake (or Databricks) and real tables. Verify against your runtime version.

## Common Mistakes

- Building Gold with a full rebuild every 15 minutes on a growing table.
- Sharing one checkpoint location between Bronze and Silver streams.
- Skipping reconciliation, so silent data loss goes unnoticed.

## Troubleshooting

Work layer by layer: (1) Bronze count vs landing files and stream checkpoint progress; (2) Silver + quarantine vs new Bronze rows for the batch; (3) Gold vs Silver sum per date. Check DESCRIBE HISTORY of each table to see which task committed last and with what metrics.

## Interview Questions

### Q: Walk me through a Bronze-Silver-Gold pipeline you built.
> level: Basic | type: Scenario-based

Raw files land via Auto Loader into append-only Bronze with metadata; Silver streams from Bronze, validates, quarantines, dedupes and MERGEs by key; Gold recomputes affected dates from Silver CDF; a Workflow orchestrates tasks with retries, plus OPTIMIZE/VACUUM and reconciliation.

### Q: How do you make every layer idempotent?
> level: Intermediate | type: Scenario-based

Stream checkpoints for Bronze, MERGE by key with sequence guards for Silver, REPLACE WHERE on affected slices for Gold.

### Q: How does a late update to an old order reach Gold?
> level: Advanced | type: Scenario-based

Silver MERGE updates the order; CDF shows the change with its order_date; Gold recomputes that date.

### Q: How do you monitor this pipeline?
> level: Advanced | type: Scenario-based

Workflow alerts, DQ metrics table (quarantine rate), freshness checks on max ingest time, reconciliation results and DESCRIBE HISTORY metrics.

## Check Your Understanding

<details>
<summary>Why recompute Gold by affected dates instead of appending new revenue?</summary>

**Answer:** Because updates and deletes in Silver change past totals; recomputing affected dates keeps Gold correct and rerunnable.

</details>

## Practice

1. Implement the pipeline on a small dataset in a Databricks workspace.
2. Write the three reconciliation queries.
3. Add a late update and confirm the old day's revenue changes.

## Summary

- Bronze raw → Silver clean + MERGE → Gold recomputed by affected dates.
- Idempotent loads at every layer.
- Reconcile and monitor each layer.
