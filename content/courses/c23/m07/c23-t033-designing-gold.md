---
id: c23-t033
title: "Designing Gold"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, designing-gold]
objectives:
  - "Answer 'Designing Gold' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t032]
related: [c23-t032, c23-t029, c23-t039]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**Designing Gold**

## Short Interview Definition

The Gold layer contains business-ready tables, such as star-schema facts and dimensions, aggregates, KPI tables and ML feature tables, designed for specific consumers like Power BI, finance reports or models.

## Technical Definition

Gold tables are built from Silver with business logic: joins across entities, dimensional modeling (facts at a defined grain, dimensions with surrogate keys, SCD Type 1/2), aggregations (daily revenue, monthly active users) and denormalized wide tables for BI. They are refreshed incrementally (CDF from Silver, replaceWhere on affected periods) or fully when small. Optimized for reads: liquid clustering on filter columns, OPTIMIZE, column comments, governed access through Unity Catalog, and serving via SQL warehouses, Power BI Direct Lake or feature stores.

## Detailed Explanation

Gold design starts from **consumer questions**, not source tables:

- What is the **grain**? (one row per order line per day?)
- Which **dimensions** do users filter by? (date, store, product, region)
- Which **measures**? (revenue, quantity, margin)
- What **freshness** is needed? (hourly, daily)
- Who can see what? (row-level security for regions)

Keep business definitions consistent: one definition of 'active customer' or 'net revenue', documented in table and column comments.

**Practical situation:** `gold.fact_sales` (grain: order line), `gold.dim_customer` (SCD2), `gold.dim_product`, and `gold.daily_store_revenue` serve the sales Power BI model with Direct Lake.

## Simple Explanation

Gold is like the shop's display counter: items are already sorted, priced and arranged so customers (report users) can pick what they need quickly.

## Why It Matters

Gold is what the business sees. Interviewers check modeling skills (grain, facts, dimensions) and incremental refresh design.

## How It Works Internally

1. Collect consumer requirements: questions, grain, filters, freshness.
2. Design facts and dimensions or aggregate tables.
3. Build from Silver with joins and business logic.
4. Refresh incrementally (affected keys/periods) or fully if small.
5. Optimize layout, document columns and grant access.

## Visual Explanation

This diagram shows how **Designing Gold** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["sources"] --> B[("Bronze<br/>raw, append-only, replayable")]
  B --> S[("Silver<br/>cleaned, deduped, conformed")]
  S --> G[("Gold<br/>business aggregates, star schema")]
  G --> BI["Power BI"]
  G --> ML["ML features"]
```

## Comparison Table

| Gold table type | Example | Consumer |
| --- | --- | --- |
| Fact | fact_sales | BI star schema |
| Dimension | dim_customer (SCD2) | BI filters, history |
| Aggregate | daily_store_revenue | Dashboards, KPIs |
| Feature table | customer_features | ML models |

## Real-World Example

A retail chain moved KPI calculations out of 40 Power BI reports into a single `gold.kpi_daily` table, so 'net sales' meant the same thing in every report.

## Python Syntax and Verified Output

```python
fact_sales = [
    {"date": "2026-12-07", "store": "HYD-01", "amount": 1200},
    {"date": "2026-12-07", "store": "HYD-01", "amount": 800},
    {"date": "2026-12-07", "store": "BLR-02", "amount": 500},
    {"date": "2026-12-08", "store": "HYD-01", "amount": 900},
]
daily = {}
for r in fact_sales:
    key = (r["date"], r["store"])
    daily[key] = daily.get(key, 0) + r["amount"]
for (d, s), rev in sorted(daily.items()):
    print(d, s, rev)
```

```text
2026-12-07 BLR-02 500
2026-12-07 HYD-01 2000
2026-12-08 HYD-01 900
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Platform Syntax Reference

```sql
-- Recompute only days affected by recent Silver changes
INSERT INTO main.gold.daily_store_revenue
REPLACE WHERE order_date IN (SELECT DISTINCT order_date FROM affected_dates)
SELECT order_date, store_id, SUM(amount) AS revenue
FROM main.silver.orders
WHERE order_date IN (SELECT DISTINCT order_date FROM affected_dates)
GROUP BY order_date, store_id;
```

**Not executed:** Requires Spark with Delta Lake (or Databricks / Unity Catalog) and real tables. Verify against your runtime version.

## Common Mistakes

- Building Gold directly from Bronze.
- Creating one Gold table per report, duplicating logic.
- Not documenting the grain, causing double counting in BI.

## Troubleshooting

If Gold numbers differ from Silver, recompute one period from Silver and compare; check join fan-out (one-to-many joins duplicating measures), late Silver changes not propagated, and timezone/date boundary logic.

## Interview Questions

### Q: What is the Gold layer?
> level: Basic | type: Definition

Business-ready tables (facts, dimensions, aggregates, features) designed for specific consumers.

### Q: How do you decide the grain of a fact table?
> level: Intermediate | type: Scenario-based

From the lowest level of detail users need, for example one row per order line; all measures must be valid at that grain.

### Q: How do you refresh a large aggregate Gold table incrementally?
> level: Advanced | type: Scenario-based

Use Silver CDF to find affected keys/dates and recompute only those slices with replaceWhere or MERGE.

### Q: Why centralize KPI logic in Gold?
> level: Intermediate | type: Definition

So every report uses the same definitions and numbers match across teams.

## Check Your Understanding

<details>
<summary>A join of orders to customer addresses (many addresses per customer) doubles revenue. What went wrong?</summary>

**Answer:** Join fan-out: the join changed the grain; join to a one-row-per-customer dimension or pick one address.

</details>

## Practice

1. Design a star schema for your sales data.
2. Write an incremental refresh for a daily aggregate.
3. Document grain and measures for one Gold table.

## Summary

- Gold = business-ready facts, dimensions, aggregates, features.
- Design from consumer questions and grain.
- Refresh incrementally and keep KPI logic central.
