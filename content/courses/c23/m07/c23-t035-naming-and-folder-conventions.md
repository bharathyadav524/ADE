---
id: c23-t035
title: "Naming and folder conventions"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, naming-and-folder-conventions]
objectives:
  - "Answer 'Naming and folder conventions' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t034]
related: [c23-t037, c23-t031, c23-t033]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**Naming and folder conventions**

## Short Interview Definition

Naming and folder conventions are agreed rules for catalog, schema, table, column and storage path names, so lakehouse objects are easy to find, govern and automate.

## Technical Definition

With Unity Catalog, names use three levels: `catalog.schema.table`. Common patterns: catalogs by environment or domain (`dev`, `prod` or `sales_prod`), schemas by layer and domain (`bronze_sales`, `silver_sales`, `gold_finance`), tables in lowercase snake_case with clear entity names (`orders`, `fact_sales`, `dim_customer`), metadata columns with an underscore prefix (`_ingest_ts`). Storage paths follow a parallel structure (`abfss://<layer>@<account>.dfs.core.windows.net/<domain>/<table>/`). Managed tables let the catalog control paths.

## Detailed Explanation

Good conventions are **simple, consistent and enforced** (through code review or automated checks). Example standard:

- Catalogs: `dev`, `test`, `prod`.
- Schemas: `<layer>_<domain>`, for example `silver_sales`.
- Tables: singular or plural, but consistent; `fact_` and `dim_` prefixes in Gold.
- Columns: snake_case, units in names when needed (`amount_inr`, `duration_sec`), booleans as `is_` / `has_`.
- Dates: `_date` for DATE, `_ts` for TIMESTAMP.
- Paths: never shared between two tables.

This makes automation easy: a job can loop over all `silver_*` schemas to run OPTIMIZE.

**Practical situation:** `prod.silver_sales.orders`, `prod.gold_finance.fact_revenue`, storage `abfss://silver@contosolake.dfs.core.windows.net/sales/orders/`.

## Simple Explanation

It is like house addresses: state, city, street, house number. When everyone follows the same format, the postman finds every house quickly.

## Why It Matters

Interviewers ask how you organize a lakehouse for many teams. Clear naming prevents confusion, duplicate tables and access mistakes.

## How It Works Internally

1. Agree on the levels: environment, layer, domain, entity.
2. Map them to catalog, schema and table names.
3. Define column naming rules (case, prefixes, units).
4. Define storage path patterns (or use managed tables).
5. Document and enforce with reviews or automated checks.

## Visual Explanation

```mermaid
flowchart TB
  C["Catalog: prod"] --> S1["Schema: bronze_sales"]
  C --> S2["Schema: silver_sales"]
  C --> S3["Schema: gold_finance"]
  S1 --> T1["orders_raw"]
  S2 --> T2["orders"]
  S3 --> T3["fact_revenue"]
  S3 --> T4["dim_customer"]
  T2 -.-> P["abfss://silver@lake.dfs.core.windows.net/sales/orders/"]
```

## Comparison Table

| Object | Convention | Example |
| --- | --- | --- |
| Catalog | Environment | prod |
| Schema | <layer>_<domain> | silver_sales |
| Fact / dimension | fact_ / dim_ prefix | fact_sales, dim_store |
| Metadata column | underscore prefix | _ingest_ts |
| Timestamp / date | _ts / _date suffix | created_ts, order_date |

## Real-World Example

A company with 9 data teams had three different 'customers' tables. After adopting `<layer>_<domain>` schemas and a review checklist, duplicate tables were merged and new joiners found data in days instead of weeks.

## Python Syntax and Verified Output

```python
import re
pattern = re.compile(r"^(dev|test|prod)\.(bronze|silver|gold)_[a-z]+\.[a-z][a-z0-9_]*$")
names = ["prod.silver_sales.orders", "Prod.Silver.Orders", "prod.gold_finance.fact_revenue", "prod.tmp.x1"]
for n in names:
    print(n, "OK" if pattern.match(n) else "VIOLATES STANDARD")
```

```text
prod.silver_sales.orders OK
Prod.Silver.Orders VIOLATES STANDARD
prod.gold_finance.fact_revenue OK
prod.tmp.x1 VIOLATES STANDARD
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Common Mistakes

- Mixing cases and styles (`OrderDetails`, `order_details`, `ORDERDTL`).
- Pointing two tables at the same storage path.
- Encoding environment in table names inside one catalog instead of using separate catalogs.

## Troubleshooting

If people query the wrong table, search the catalog for similar names, add table comments and tags, deprecate duplicates (rename with a `_deprecated` suffix and a comment), and add a naming check to CI.

## Interview Questions

### Q: What is Unity Catalog's namespace?
> level: Basic | type: Definition

Three levels: catalog.schema.table.

### Q: How would you name schemas in a Medallion lakehouse?
> level: Intermediate | type: Scenario-based

By layer and domain, for example bronze_sales, silver_sales, gold_finance, inside environment catalogs.

### Q: Why shouldn't two tables share a storage path?
> level: Intermediate | type: Definition

Each Delta table has its own _delta_log; sharing a path corrupts or confuses table state.

### Q: How do you enforce naming standards?
> level: Advanced | type: Scenario-based

Code review checklists, automated CI checks on DDL, templates for table creation, and catalog tags.

## Check Your Understanding

<details>
<summary>Is `Prod.Silver.OrderDetails` compliant with a lowercase snake_case `<layer>_<domain>` standard?</summary>

**Answer:** No. It uses capitals, and the schema lacks a domain.

</details>

## Practice

1. Write a naming standard for your team.
2. Rename three badly named tables in a test environment.
3. Add a regex naming check to a CI pipeline.

## Summary

- Use catalog.schema.table with clear environment/layer/domain rules.
- Consistent column naming with units and suffixes.
- Enforce with reviews and automated checks.
