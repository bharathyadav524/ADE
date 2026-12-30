---
id: c23-t023
title: "What is Z-ordering?"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, what-is-z-ordering]
objectives:
  - "Answer 'What is Z-ordering?' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t022]
related: [c23-t022, c23-t024, c23-t025]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**What is Z-ordering?**

## Short Interview Definition

Z-ordering is a data layout technique, applied with `OPTIMIZE ... ZORDER BY (cols)`, that co-locates related values of one or more columns in the same files so data skipping can skip more files.

## Technical Definition

Z-ordering maps multi-column values onto a space-filling Z-order (Morton) curve, then sorts and writes data so rows with similar values across the chosen columns land in the same files. This tightens per-file min/max statistics, which improves data skipping for filters on those columns. It works best on high-cardinality columns used in filters (1–4 columns). It is not incremental: each OPTIMIZE ZORDER rewrites the targeted data. Z-ORDER cannot be used on partition columns and is not used with liquid clustering.

## Detailed Explanation

Without Z-ordering, rows for `customer_id = 500` may be spread across every file, so each file's min/max range covers almost everything, and nothing can be skipped.

With Z-ordering on `customer_id`, files hold narrow ranges like 1–1,000, 1,001–2,000 and so on. A filter on `customer_id = 500` reads only one or two files.

With multiple columns, Z-order balances locality across all of them, but effectiveness drops as you add more columns. Choose the columns used most often in WHERE clauses and joins.

**Practical situation:** A table of 2 billion card transactions is queried mostly by `card_id` and `txn_date`. Partitioning by `txn_date` and Z-ordering by `card_id` reduced files scanned for a single-card lookup from thousands to a few.

## Simple Explanation

In a library, if books are kept randomly, you search every shelf. If you sort by subject and author, you go straight to one shelf. Z-ordering arranges data so similar values sit on the same shelf (file).

## Why It Matters

It is a classic performance interview topic, often compared with partitioning and liquid clustering.

## How It Works Internally

1. Choose 1–4 high-cardinality filter columns.
2. OPTIMIZE reads the target files.
3. Rows are ordered by Z-order value of the chosen columns.
4. Rows are written into new files, each covering narrow value ranges.
5. New min/max statistics let queries skip most files.

## Visual Explanation

This diagram shows how **What is Z-ordering?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  Q["WHERE date = '2026-12-01'"] --> STATS["file min/max stats in Delta log"]
  STATS --> SKIP["skip files whose range excludes the date"]
  SKIP --> READ["read 3 of 400 files"]
  ZO["Z-ORDER / liquid clustering co-locates similar values"] -.-> STATS
```

## Comparison Table

|  | Partitioning | Z-ordering |
| --- | --- | --- |
| Column type | Low cardinality (date) | High cardinality (id) |
| Physical effect | Separate folders | Sorted rows inside files |
| Change later | Needs rewrite | Rerun OPTIMIZE |
| Incremental | Yes | No |

## Real-World Example

An ad-tech company Z-ordered impressions by `campaign_id` and `advertiser_id`. Campaign reports that previously scanned whole days now skip most files in each day partition.

## Python Syntax and Verified Output

```python
import random
random.seed(7)
ids = list(range(1, 10001)); random.shuffle(ids)
def file_ranges(rows, n_files=4):
    size = len(rows) // n_files
    return [(min(rows[i*size:(i+1)*size]), max(rows[i*size:(i+1)*size])) for i in range(n_files)]
def files_scanned(ranges, value):
    return sum(1 for lo, hi in ranges if lo <= value <= hi)
random_layout = file_ranges(ids)
sorted_layout = file_ranges(sorted(ids))
print("random layout files scanned:", files_scanned(random_layout, 500))
print("sorted layout files scanned:", files_scanned(sorted_layout, 500))
```

```text
random layout files scanned: 4
sorted layout files scanned: 1
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Platform Syntax Reference

```sql
OPTIMIZE main.silver.transactions
WHERE txn_date >= '2026-12-01'
ZORDER BY (card_id);
```

**Not executed:** Requires Spark with Delta Lake (or Databricks / Unity Catalog) and real tables. Verify against your runtime version.

## Common Mistakes

- Z-ordering on a low-cardinality column such as country.
- Z-ordering on many columns at once, diluting the benefit.
- Z-ordering columns that are never used in filters or joins.

## Troubleshooting

If Z-ordering does not improve a query, check that the filter column is one of the first 32 columns with statistics (`delta.dataSkippingNumIndexedCols`), that the filter is not wrapped in a function, and look at files read vs total in the query profile. Consider liquid clustering for new tables.

## Interview Questions

### Q: What is Z-ordering?
> level: Basic | type: Definition

A layout technique that co-locates similar values of chosen columns in the same files to improve data skipping.

### Q: Z-ordering vs partitioning?
> level: Intermediate | type: Comparison

Partitioning splits data into folders by low-cardinality columns; Z-ordering sorts data within files for high-cardinality columns and works with data skipping.

### Q: Is Z-ordering incremental?
> level: Advanced | type: Definition

No. Each OPTIMIZE ZORDER rewrites the targeted data; liquid clustering was designed to be incremental.

### Q: How many columns should you Z-order?
> level: Intermediate | type: Scenario-based

Usually 1–4 frequently filtered, high-cardinality columns; more columns reduce effectiveness.

## Check Your Understanding

<details>
<summary>Why does Z-ordering speed up WHERE customer_id = 500?</summary>

**Answer:** Files cover narrow customer_id ranges, so min/max statistics let Delta skip files that cannot contain 500.

</details>

## Practice

1. Compare files read for a filter before and after ZORDER.
2. Choose Z-order columns for three of your tables.
3. Explain why Z-ordering country is not useful.

## Summary

- Z-ordering co-locates similar values for better data skipping.
- Use 1–4 high-cardinality filter columns.
- Not incremental; liquid clustering is the newer alternative.
