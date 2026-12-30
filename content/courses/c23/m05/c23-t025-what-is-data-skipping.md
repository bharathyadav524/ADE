---
id: c23-t025
title: "What is data skipping?"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, what-is-data-skipping]
objectives:
  - "Answer 'What is data skipping?' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t024]
related: [c23-t023, c23-t024, c23-t022]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**What is data skipping?**

## Short Interview Definition

Data skipping is Delta's ability to avoid reading files that cannot contain matching rows, using per-file min/max values, null counts and row counts stored in the transaction log.

## Technical Definition

On write, Delta stores statistics in each `add` action: `numRecords`, and for the first 32 columns by default (`delta.dataSkippingNumIndexedCols`, or a list in `delta.dataSkippingStatsColumns`) the `minValues`, `maxValues` and `nullCount`. At query time, filters are compared with these statistics during planning; files whose ranges cannot match are pruned before Spark reads them. Effectiveness depends on data layout (clustering, Z-ordering), filter shape (sargable predicates without functions on the column) and stats being collected on the filter columns.

## Detailed Explanation

Data skipping is automatic, but it only helps when files have **narrow ranges** for the filtered column. That is why it works together with Z-ordering or liquid clustering.

Example: query `WHERE amount > 10000`.
- File A: min 50, max 900 → skipped.
- File B: min 200, max 15000 → read.
- File C: min 12000, max 40000 → read.

Partition pruning is a related but separate mechanism that skips whole partition folders by partition values.

**Practical situation:** A wide table with 120 columns had its common filter column at position 80, so no statistics were collected and nothing was skipped. Setting `delta.dataSkippingStatsColumns` to include that column (and recomputing stats) made the filter effective.

## Simple Explanation

Each file has a label on the box: 'contains amounts from 50 to 900'. If you want amounts above 10,000, you do not open that box at all.

## Why It Matters

It explains why layout matters and why some filters are fast while others scan everything.

## How It Works Internally

1. On write, Delta computes min, max, null count and row count per file.
2. Stats are stored in the add action in the log.
3. At query planning, filter predicates are compared to each file's stats.
4. Files that cannot match are pruned.
5. Spark reads only the remaining files.

## Visual Explanation

This diagram shows how **What is data skipping?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  Q["WHERE date = '2026-12-01'"] --> STATS["file min/max stats in Delta log"]
  STATS --> SKIP["skip files whose range excludes the date"]
  SKIP --> READ["read 3 of 400 files"]
  ZO["Z-ORDER / liquid clustering co-locates similar values"] -.-> STATS
```

## Comparison Table

| Mechanism | Granularity | Source |
| --- | --- | --- |
| Partition pruning | Whole partition folders | Partition values |
| Data skipping | Individual files | min/max/nullCount stats |
| Parquet row-group filtering | Row groups inside a file | Parquet footer stats |

## Real-World Example

After clustering by `order_date`, a dashboard filtering the last 7 days on a 3-year table read under 1% of files, as shown by 'files pruned' in the Databricks query profile.

## Python Syntax and Verified Output

```python
files = {"A": (50, 900), "B": (200, 15000), "C": (12000, 40000)}
def plan(predicate_min):
    read = [f for f, (lo, hi) in files.items() if hi > predicate_min]
    skipped = [f for f in files if f not in read]
    return read, skipped
read, skipped = plan(10000)
print("read:", read, "skipped:", skipped)
```

```text
read: ['B', 'C'] skipped: ['A']
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Platform Syntax Reference

```sql
-- Collect stats on specific columns (Delta 3.x / Databricks)
ALTER TABLE main.silver.orders SET TBLPROPERTIES (
  'delta.dataSkippingStatsColumns' = 'order_date,customer_id,amount');
-- Recompute stats for existing files (Databricks)
ANALYZE TABLE main.silver.orders COMPUTE DELTA STATISTICS;
```

**Not executed:** Requires Spark with Delta Lake (or Databricks / Unity Catalog) and real tables. Verify against your runtime version.

## Common Mistakes

- Wrapping filter columns in functions (for example `WHERE year(order_date) = 2026`), which can stop skipping; prefer range filters.
- Filtering on columns beyond the first 32 without configuring stats.
- Expecting skipping to work on randomly distributed data.

## Troubleshooting

If a selective query reads most files, check: is the column in the stats columns? Is the data clustered on it? Is the predicate sargable? Check 'files read' vs 'files pruned' in the query profile and fix layout or predicate.

## Interview Questions

### Q: What is data skipping in Delta?
> level: Basic | type: Definition

Pruning files at planning time using per-file min/max/null-count statistics stored in the transaction log.

### Q: Which columns have statistics by default?
> level: Intermediate | type: Definition

The first 32 columns (delta.dataSkippingNumIndexedCols), unless configured with dataSkippingStatsColumns.

### Q: Why does data skipping depend on layout?
> level: Advanced | type: Definition

Stats prune only when files have narrow value ranges; clustering or Z-ordering creates those ranges.

### Q: Data skipping vs partition pruning?
> level: Intermediate | type: Comparison

Partition pruning skips whole folders by partition value; data skipping skips individual files by statistics.

## Check Your Understanding

<details>
<summary>A file has min 1 and max 99 for column x. Is it read for WHERE x = 150?</summary>

**Answer:** No, it is skipped.

</details>

## Practice

1. Check files pruned in a query profile before and after clustering.
2. Rewrite `WHERE year(d) = 2026` as a range filter.
3. Configure stats columns for a wide table.

## Summary

- Delta stores min/max/null stats per file in the log.
- Planner skips files that cannot match.
- Good layout and sargable filters make skipping effective.
