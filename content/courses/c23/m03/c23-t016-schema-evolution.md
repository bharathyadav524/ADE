---
id: c23-t016
title: "Schema evolution"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, schema-evolution]
objectives:
  - "Answer 'Schema evolution' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t015]
related: [c23-t015, c23-t013, c23-t032]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**Schema evolution**

## Short Interview Definition

Schema evolution lets a Delta table's schema change in a controlled way, for example adding new columns automatically with `mergeSchema`, or changing types and renaming with explicit DDL and features such as column mapping.

## Technical Definition

Options: `.option('mergeSchema','true')` on writes adds new columns (and allows safe type widening where supported); `spark.databricks.delta.schema.autoMerge.enabled = true` or `MERGE WITH SCHEMA EVOLUTION` for MERGE; `.option('overwriteSchema','true')` with overwrite replaces the schema entirely; `ALTER TABLE ADD COLUMNS`; column mapping (`delta.columnMapping.mode = 'name'`) enables `RENAME COLUMN` and `DROP COLUMN` without rewriting data; type widening (newer Delta) allows some type changes such as INT to BIGINT. Each change is a new `metaData` action in the log.

## Detailed Explanation

Evolution is the **opposite switch** to enforcement, so use it deliberately:

- **Bronze:** often allow `mergeSchema` so new source fields are captured.
- **Silver/Gold:** prefer explicit `ALTER TABLE` after review, because downstream reports and models depend on the contract.

What each method does:
- New column with `mergeSchema` → added at the end, NULL for old rows.
- Rename/drop → needs column mapping, otherwise requires rewriting the table.
- Incompatible type change (string → int) → requires `overwriteSchema` and rewriting the data.

Old versions keep their old schema, so time travel still works.

**Practical situation:** An e-commerce API adds `delivery_slot`. Bronze ingests it automatically with `mergeSchema`. The Silver owner reviews it, runs `ALTER TABLE silver.orders ADD COLUMNS (delivery_slot STRING)`, and updates the transformation.

## Simple Explanation

Your school register gets a new column 'Aadhaar number'. Old pages just leave it blank, new pages fill it. That is adding a column. Changing 'roll number' from numbers to letters needs a new register, which is a much bigger change.

## Why It Matters

Source systems change all the time. Interviewers want to know how you handle schema drift without breaking or silently corrupting tables.

## How It Works Internally

1. New data arrives with a different schema.
2. If evolution is enabled for that write, Delta computes the merged schema.
3. Delta writes data files with the new schema.
4. The commit includes a new `metaData` action with the updated schema.
5. Old rows return NULL for new columns; old versions keep their original schema.

## Visual Explanation

This diagram shows how **Schema evolution** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  NEW["incoming batch with new column"] --> CHK{"schema matches?"}
  CHK -->|"yes"| W["write"]
  CHK -->|"no, enforcement"| ERR["reject write"]
  CHK -->|"no, mergeSchema = true"| EV["evolve: add column"]
```

## Comparison Table

| Change | How | Rewrite data? |
| --- | --- | --- |
| Add column | mergeSchema / ADD COLUMNS | No |
| Rename column | Column mapping + RENAME COLUMN | No (with column mapping) |
| Drop column | Column mapping + DROP COLUMN | No (with column mapping) |
| Widen type (INT→BIGINT) | Type widening (newer Delta) | No |
| Incompatible type change | overwriteSchema + overwrite | Yes |

## Real-World Example

A payments team enabled column mapping on a 4 TB table so they could rename `amt` to `amount_inr` in seconds without rewriting data. Downstream views were updated in the same release.

## Python Syntax and Verified Output

```python
old_schema = ["order_id", "amount"]
new_batch_cols = ["order_id", "amount", "delivery_slot"]
merged = old_schema + [c for c in new_batch_cols if c not in old_schema]
old_rows = [{"order_id": 1, "amount": 100}]
print("merged schema:", merged)
print("old row read with new schema:",
      {c: old_rows[0].get(c) for c in merged})
```

```text
merged schema: ['order_id', 'amount', 'delivery_slot']
old row read with new schema: {'order_id': 1, 'amount': 100, 'delivery_slot': None}
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Platform Syntax Reference

```python
# Bronze: allow new columns
(df.write.format("delta").mode("append")
   .option("mergeSchema", "true")
   .saveAsTable("main.bronze.orders_raw"))

# MERGE with schema evolution (Databricks SQL)
# MERGE WITH SCHEMA EVOLUTION INTO main.silver.orders t USING updates s ON ...

# Rename without rewrite
spark.sql("""ALTER TABLE main.silver.orders SET TBLPROPERTIES (
  'delta.columnMapping.mode' = 'name',
  'delta.minReaderVersion' = '2', 'delta.minWriterVersion' = '5')""")
spark.sql("ALTER TABLE main.silver.orders RENAME COLUMN amt TO amount_inr")
```

**Not executed:** Requires a Spark session with Delta Lake (or Databricks) and real tables. Verify against your runtime version.

## Common Mistakes

- Enabling autoMerge globally on a cluster, which lets any job change Silver/Gold schemas.
- Using overwriteSchema in production without checking consumers.
- Enabling column mapping without checking that all reader engines support the required protocol.

## Troubleshooting

If a downstream job breaks after a schema change, use `DESCRIBE HISTORY` to find the commit with the schema change (operation shows SET TBLPROPERTIES, ADD COLUMNS or a write with mergeSchema). Compare schemas with time travel (`DESCRIBE` on `VERSION AS OF`). Roll back with RESTORE if needed.

## Interview Questions

### Q: What is schema evolution?
> level: Basic | type: Definition

Controlled changes to a Delta table's schema, such as adding columns automatically with mergeSchema or using ALTER TABLE.

### Q: mergeSchema vs overwriteSchema?
> level: Intermediate | type: Comparison

mergeSchema adds new columns while keeping existing data. overwriteSchema replaces the whole schema during an overwrite, used for incompatible changes.

### Q: How do you rename a column without rewriting data?
> level: Advanced | type: Scenario-based

Enable column mapping mode 'name' (raises protocol versions), then use ALTER TABLE RENAME COLUMN.

### Q: Where should automatic schema evolution be allowed?
> level: Advanced | type: Scenario-based

Usually Bronze only. Silver and Gold changes should be reviewed and applied explicitly.

## Check Your Understanding

<details>
<summary>After adding a column with mergeSchema, what do old rows return for it?</summary>

**Answer:** NULL.

</details>

## Practice

1. Append a batch with a new column with and without mergeSchema.
2. Enable column mapping on a test table and rename a column.
3. Write a team rule for schema changes per Medallion layer.

## Summary

- Evolution changes schema deliberately; enforcement blocks accidental changes.
- Add columns with mergeSchema; rename/drop with column mapping.
- Allow automatic evolution in Bronze, review changes for Silver/Gold.
