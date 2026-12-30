---
id: c23-t011
title: "Creating Delta tables"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, creating-delta-tables]
objectives:
  - "Answer 'Creating Delta tables' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t010]
related: [c23-t012, c23-t015, c23-t036]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**Creating Delta tables**

## Short Interview Definition

You create a Delta table with SQL `CREATE TABLE ... USING DELTA`, by writing a DataFrame with `format('delta')`, or with `CREATE TABLE AS SELECT`. You can define columns, constraints, generated columns, partitioning or clustering, and table properties.

## Technical Definition

A Delta table can be **managed** (the catalog controls storage location; dropping the table deletes data) or **external** (you give a `LOCATION`; dropping removes only metadata). Creation writes version 0 of `_delta_log` with `protocol` and `metaData` actions. On Databricks, `USING DELTA` is the default. Options include `PARTITIONED BY`, `CLUSTER BY` (liquid clustering), `GENERATED ALWAYS AS` columns, identity columns, `NOT NULL`, `CHECK` constraints, comments and `TBLPROPERTIES`.

## Detailed Explanation

Common ways to create a Delta table:

1. **DDL first:** `CREATE TABLE` with a full schema, then load data. Best for Silver and Gold where the contract must be fixed.
2. **CTAS:** `CREATE TABLE ... AS SELECT` to create and fill the table in one commit.
3. **DataFrame write:** `df.write.format('delta').saveAsTable(...)`, common in notebooks.
4. **Convert:** `CONVERT TO DELTA` for existing Parquet folders.

Good practice: define the schema explicitly, add comments, set properties such as Change Data Feed when you create the table, and use three-level names (`catalog.schema.table`) in Unity Catalog.

**Practical situation:** A Silver `orders` table is created with explicit types, `NOT NULL` on `order_id`, a `CHECK (amount >= 0)` constraint, liquid clustering on `customer_id`, and Change Data Feed enabled for downstream Gold jobs.

## Simple Explanation

Creating a Delta table is like opening a new register with printed column headings and rules on the first page, for example 'amount cannot be negative'. Every entry after that must follow the headings and rules.

## Why It Matters

Table design decisions made at creation (schema, constraints, clustering, properties) are hard to change later and affect quality and performance.

## How It Works Internally

1. Choose managed or external storage.
2. Define columns, types, NOT NULL and comments.
3. Choose layout: none, PARTITIONED BY (low-cardinality, large tables) or CLUSTER BY (liquid clustering).
4. Add constraints and table properties (for example `delta.enableChangeDataFeed`).
5. Run the DDL. Delta writes version 0 in `_delta_log`.
6. Load data with INSERT, MERGE, or DataFrame writes.

## Visual Explanation

Concept map for **Creating Delta tables**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Delta Lake & Lakehouse Architecture<br/>module: Delta Operations"] --> T(["Creating Delta tables"])
  T --> D["What it is<br/>A Delta table can be managed (the<br/>catalog controls storage location,<br/>dropping the table deletes data)<br/>or external (you ..."]
  T --> W["Why it matters<br/>Table design decisions made at<br/>creation (schema, constraints,<br/>clustering, properties) are hard<br/>to ..."]
  D --> E["Real example<br/>A Gold daily_sales table is<br/>created with CTAS from Silver,<br/>clustered by store_id, with a<br/>comment for Power BI ..."]
  D --> M["Watch out<br/>Partitioning by high-cardinality<br/>columns such as customer_id, which<br/>creates millions of tiny files."]
```

## Comparison Table

| Method | When to use |
| --- | --- |
| CREATE TABLE with schema | Silver/Gold contracts |
| CREATE TABLE AS SELECT | Derive a table from a query |
| df.write.saveAsTable | Notebook-driven creation |
| CONVERT TO DELTA | Existing Parquet folders |

## Real-World Example

A Gold `daily_sales` table is created with CTAS from Silver, clustered by `store_id`, with a comment for Power BI users and an owner group set through Unity Catalog grants.

## Platform Syntax Reference

```sql
CREATE TABLE IF NOT EXISTS main.silver.orders (
  order_id     BIGINT        NOT NULL COMMENT 'Business key',
  customer_id  BIGINT,
  order_date   DATE,
  amount       DECIMAL(12,2),
  order_month  STRING GENERATED ALWAYS AS (date_format(order_date, 'yyyy-MM')),
  CONSTRAINT amount_non_negative CHECK (amount >= 0)
)
USING DELTA
CLUSTER BY (customer_id)
COMMENT 'Cleaned orders, one row per order_id'
TBLPROPERTIES ('delta.enableChangeDataFeed' = 'true');

-- CTAS
CREATE TABLE main.gold.daily_sales AS
SELECT order_date, SUM(amount) AS revenue FROM main.silver.orders GROUP BY order_date;
```

**Not executed:** Requires Spark with Delta Lake (or Databricks / Unity Catalog) and real tables. Verify against your runtime version.

## Common Mistakes

- Partitioning by high-cardinality columns such as `customer_id`, which creates millions of tiny files.
- Creating Silver tables by inferring schema from raw data, which locks in wrong types.
- Using external locations for everything without a reason, which complicates governance.

## Troubleshooting

If `CREATE TABLE` fails with 'location already exists and is not empty' or a schema mismatch, the path already contains a Delta table or other files. Check with `DESCRIBE DETAIL delta.`path`` and use a new path or register the existing table without redefining the schema.

## Interview Questions

### Q: How do you create a Delta table?
> level: Basic | type: Scenario-based

With `CREATE TABLE ... USING DELTA`, CTAS, `df.write.format('delta').saveAsTable()`, or `CONVERT TO DELTA` for Parquet.

### Q: Managed vs external Delta table?
> level: Intermediate | type: Comparison

Managed: catalog controls storage, DROP deletes data. External: you set LOCATION, DROP removes only metadata.

### Q: Which column would you partition a 5 TB events table by?
> level: Advanced | type: Scenario-based

A low-cardinality, commonly filtered column such as event_date, giving partitions of roughly 1 GB or more. For new tables on Databricks, prefer liquid clustering instead of partitioning.

### Q: What are generated columns?
> level: Intermediate | type: Definition

Columns whose values Delta computes automatically from other columns, such as `order_month` from `order_date`; they can help partition pruning.

## Check Your Understanding

<details>
<summary>Why define the Silver schema explicitly instead of inferring it?</summary>

**Answer:** So types and nullability are controlled, schema enforcement protects the table, and downstream consumers get a stable contract.

</details>

## Practice

1. Write DDL for a `customers` table with constraints and comments.
2. Create a table with CTAS and check its version 0 with DESCRIBE HISTORY.
3. Decide partitioning vs clustering for three tables in your project.

## Summary

- Create Delta tables with DDL, CTAS, DataFrame writes or CONVERT.
- Decide schema, constraints, layout and properties up front.
- Version 0 of the log stores the table's protocol and metadata.
