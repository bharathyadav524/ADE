---
id: c23-t037
title: "Catalogs, schemas and tables"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, catalogs-schemas-and-tables]
objectives:
  - "Answer 'Catalogs, schemas and tables' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t036]
related: [c23-t036, c23-t035, c23-t038]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**Catalogs, schemas and tables**

## Short Interview Definition

In Unity Catalog, a catalog is the top container (often per environment or domain), a schema (database) groups related objects inside a catalog, and tables/views/volumes hold the data. Together they form the three-level name `catalog.schema.table`.

## Technical Definition

Securable hierarchy: metastore → catalog → schema → table / view / materialized view / volume / function / model. Catalogs and schemas can have managed storage locations, so managed tables inside them are stored there. Table types: **managed** (UC controls files and lifecycle; DROP deletes data after a retention period; supports predictive optimization) and **external** (registered on an external location path; DROP removes only metadata). Views can be standard or dynamic (with row/column logic). Volumes govern non-tabular files.

## Detailed Explanation

How teams typically use the hierarchy:

- **Catalog** = environment (`dev`, `prod`) or business domain (`sales`, `finance`), sometimes both (`sales_prod`).
- **Schema** = layer and/or domain (`silver_sales`, `gold_finance`).
- **Table** = entity or model (`orders`, `fact_sales`).

Permissions are inherited: granting SELECT on a schema gives SELECT on all current and future tables in it. Prefer **managed tables** unless another system must write to the same path.

**Practical situation:** `prod.silver_sales.orders` is a managed Delta table. `prod.bronze_sales.vendor_feed` is an external table because a vendor's system writes files to that ADLS path.

## Simple Explanation

Catalog is the building, schema is the floor, table is the room. To enter a room you need permission for the building, the floor and the room.

## Why It Matters

Correct structure makes security, cost tracking and automation simple. Managed vs external is a frequent interview question.

## How It Works Internally

1. Create catalogs for environments or domains.
2. Create schemas for layers/domains inside each catalog.
3. Create managed tables (default) or external tables on external locations.
4. Grant privileges at the right level (catalog, schema or table).
5. Reference objects with full three-level names in code.

## Visual Explanation

This diagram shows how **Catalogs, schemas and tables** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  MS["Metastore (per region)"] --> C1["Catalog: prod"]
  MS --> C2["Catalog: dev"]
  C1 --> S1["Schema: sales"]
  S1 --> T1["Table: orders"]
  S1 --> V1["View / Volume / Function"]
  G["GRANT SELECT ON prod.sales.orders TO analysts"] -.-> T1
```

## Comparison Table

|  | Managed table | External table |
| --- | --- | --- |
| Storage controlled by | Unity Catalog | You (external location path) |
| DROP TABLE | Deletes data (after retention) | Removes metadata only |
| Predictive optimization | Supported | Not managed automatically |
| Use when | Default choice | Other systems write/read the same path |

## Real-World Example

A team mistakenly created all tables as external on hand-picked paths. Two tables pointed at the same folder and corrupted each other's state. Moving to managed tables in schema-level managed locations removed path management altogether.

## Python Syntax and Verified Output

```python
hierarchy = {"prod": {"silver_sales": ["orders", "customers"], "gold_finance": ["fact_revenue"]}}
grants = {("schema", "prod.gold_finance"): {"analysts": ["SELECT"]}}
def can_select(group, full_name):
    cat, sch, tbl = full_name.split(".")
    privs = grants.get(("schema", f"{cat}.{sch}"), {}).get(group, [])
    return tbl in hierarchy[cat][sch] and "SELECT" in privs
print("analysts on prod.gold_finance.fact_revenue:", can_select("analysts", "prod.gold_finance.fact_revenue"))
print("analysts on prod.silver_sales.orders:", can_select("analysts", "prod.silver_sales.orders"))
```

```text
analysts on prod.gold_finance.fact_revenue: True
analysts on prod.silver_sales.orders: False
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Platform Syntax Reference

```sql
CREATE SCHEMA prod.silver_sales
  MANAGED LOCATION 'abfss://silver@contosolake.dfs.core.windows.net/sales';
CREATE TABLE prod.silver_sales.orders (order_id BIGINT, amount DECIMAL(12,2));    -- managed
CREATE TABLE prod.bronze_sales.vendor_feed (id STRING, payload STRING)
  LOCATION 'abfss://landing@contosolake.dfs.core.windows.net/vendor/feed';         -- external
SHOW TABLES IN prod.silver_sales;
```

**Not executed:** Requires Spark with Delta Lake (or Databricks / Unity Catalog) and real tables. Verify against your runtime version.

## Common Mistakes

- Using two-level names in code, relying on the default catalog.
- Creating external tables without a reason.
- Granting at table level for hundreds of tables instead of at schema level.

## Troubleshooting

If a query finds the wrong table, check the current catalog/schema (`SELECT current_catalog(), current_schema()`) and always use three-level names. If DROP did not free storage, the table was external, or a managed table's data is still within its undrop retention period.

## Interview Questions

### Q: What is the three-level namespace?
> level: Basic | type: Definition

catalog.schema.table in Unity Catalog.

### Q: Managed vs external tables in Unity Catalog?
> level: Intermediate | type: Comparison

Managed: UC controls storage and lifecycle, DROP deletes data. External: data at your path via an external location, DROP removes only metadata.

### Q: How would you organize catalogs?
> level: Intermediate | type: Scenario-based

By environment (dev/test/prod) or domain, with schemas by layer/domain, consistent across environments.

### Q: Are schema-level grants inherited by new tables?
> level: Advanced | type: Definition

Yes. Privileges granted on a schema apply to current and future objects in it.

## Check Your Understanding

<details>
<summary>You drop an external table. What happens to its files?</summary>

**Answer:** They stay in storage; only the metadata is removed.

</details>

## Practice

1. Design catalogs and schemas for dev/prod and three domains.
2. Create one managed and one external table and drop both.
3. Grant schema-level SELECT to an analyst group.

## Summary

- Catalog → schema → table/view/volume.
- Prefer managed tables; use external only when needed.
- Grant at catalog/schema level for simple, inherited security.
