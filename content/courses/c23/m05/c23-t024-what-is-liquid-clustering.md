---
id: c23-t024
title: "What is liquid clustering?"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, what-is-liquid-clustering]
objectives:
  - "Answer 'What is liquid clustering?' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t023]
related: [c23-t023, c23-t022, c23-t011]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**What is liquid clustering?**

## Short Interview Definition

Liquid clustering is a Delta layout feature that clusters data by chosen keys using `CLUSTER BY`, incrementally and flexibly. It replaces partitioning and Z-ordering for most new tables, and keys can be changed without rewriting the table.

## Technical Definition

Enabled with `CREATE TABLE ... CLUSTER BY (col1, col2)` or `ALTER TABLE ... CLUSTER BY`. Data is clustered when `OPTIMIZE` runs (and on Databricks some writes cluster on write), and only unclustered or poorly clustered data is reprocessed, so it is incremental. Up to 4 clustering keys. It cannot be combined with partitioning or ZORDER. `CLUSTER BY AUTO` on Databricks lets the platform choose keys from query patterns. Available in Delta Lake 3.1+ and Databricks Runtime 13.3 LTS+ (with improvements in later versions); requires newer protocol features.

## Detailed Explanation

Partitioning and Z-ordering have pain points:

- **Partitioning:** you must choose the column at creation; wrong choices cause tiny files or skew, and changing it needs a full rewrite.
- **Z-ordering:** not incremental, so each run rewrites lots of data.

Liquid clustering solves both:
- You choose keys (or let AUTO choose) and can **change them later** with `ALTER TABLE ... CLUSTER BY`; only new or re-optimized data follows the new keys.
- `OPTIMIZE` clusters only what needs clustering.
- It handles skew and high-cardinality keys better than partitions.

Databricks recommends liquid clustering for new Delta tables.

**Practical situation:** A new `silver.orders` table is created with `CLUSTER BY (customer_id, order_date)`. Six months later, queries filter mostly by `store_id`, so the team runs `ALTER TABLE ... CLUSTER BY (store_id, order_date)` without rewriting historical data immediately.

## Simple Explanation

Partitioning is like building fixed cupboards: once built, rearranging is hard. Liquid clustering is like movable shelves: you can rearrange based on what people search for most, little by little.

## Why It Matters

It is the modern recommended layout. Interviewers increasingly ask how it compares with partitioning and Z-ordering.

## How It Works Internally

1. Define clustering keys with CLUSTER BY (up to 4 columns).
2. Writes add data; it may be only partly clustered.
3. OPTIMIZE clusters new or poorly clustered files incrementally.
4. File statistics on clustered keys enable strong data skipping.
5. ALTER TABLE CLUSTER BY changes keys; future OPTIMIZE runs use the new keys.

## Visual Explanation

This diagram shows how **What is liquid clustering?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  Q["WHERE date = '2026-12-01'"] --> STATS["file min/max stats in Delta log"]
  STATS --> SKIP["skip files whose range excludes the date"]
  SKIP --> READ["read 3 of 400 files"]
  ZO["Z-ORDER / liquid clustering co-locates similar values"] -.-> STATS
```

## Comparison Table

| Feature | Partitioning | Z-ordering | Liquid clustering |
| --- | --- | --- | --- |
| Set when | Creation | Each OPTIMIZE | Creation or ALTER |
| Change keys | Full rewrite | Next OPTIMIZE (full) | ALTER, incremental |
| Incremental | Yes | No | Yes |
| High-cardinality keys | Bad | Good | Good |
| Combine with others | Z-order | Partitioning | Neither |

## Real-World Example

A SaaS company migrated a skewed table partitioned by `tenant_id` (a few huge tenants, thousands of tiny ones) to liquid clustering on `tenant_id`. Small-file counts dropped and large-tenant queries stopped timing out.

## Platform Syntax Reference

```sql
CREATE TABLE main.silver.orders_lc (
  order_id BIGINT, customer_id BIGINT, store_id INT, order_date DATE, amount DECIMAL(12,2)
) USING DELTA
CLUSTER BY (customer_id, order_date);

OPTIMIZE main.silver.orders_lc;                          -- incremental clustering

ALTER TABLE main.silver.orders_lc CLUSTER BY (store_id, order_date);  -- change keys
ALTER TABLE main.silver.orders_lc CLUSTER BY NONE;       -- remove clustering
DESCRIBE DETAIL main.silver.orders_lc;                   -- clusteringColumns
```

**Not executed:** Requires Spark with Delta Lake (or Databricks / Unity Catalog) and real tables. Verify against your runtime version.

## Common Mistakes

- Trying to use CLUSTER BY together with PARTITIONED BY or ZORDER.
- Never running OPTIMIZE (or predictive optimization), so data is never clustered.
- Enabling it without checking that all reader engines support the required Delta protocol features.

## Troubleshooting

If clustered queries are still slow, confirm `clusteringColumns` in DESCRIBE DETAIL, run OPTIMIZE and check the query profile for files pruned. If external readers fail after enabling clustering, they need a Delta version supporting the table's features.

## Interview Questions

### Q: What is liquid clustering?
> level: Basic | type: Definition

A Delta layout feature (CLUSTER BY) that incrementally clusters data by up to 4 keys, which can be changed without full rewrites.

### Q: Why is it better than partitioning for many tables?
> level: Intermediate | type: Comparison

Keys can change, it handles high-cardinality and skewed keys, and it avoids tiny-file problems from over-partitioning.

### Q: Can you use liquid clustering with ZORDER?
> level: Intermediate | type: Definition

No. Liquid clustering replaces both partitioning and Z-ordering.

### Q: How does clustering happen after a write?
> level: Advanced | type: Definition

OPTIMIZE (or predictive optimization) incrementally clusters unclustered data; some writes may cluster on write depending on platform and size.

## Check Your Understanding

<details>
<summary>You need to change a table's layout key next quarter. Partitioning or liquid clustering?</summary>

**Answer:** Liquid clustering, because keys can be changed with ALTER TABLE CLUSTER BY without a full rewrite.

</details>

## Practice

1. Create a clustered table and run OPTIMIZE.
2. Change the clustering keys and observe DESCRIBE DETAIL.
3. Pick partitioning, Z-order or liquid clustering for three tables and justify.

## Summary

- CLUSTER BY = incremental, flexible clustering (up to 4 keys).
- Replaces partitioning and Z-ordering for most new tables.
- OPTIMIZE does the clustering work.
