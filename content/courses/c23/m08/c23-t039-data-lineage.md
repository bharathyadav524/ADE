---
id: c23-t039
title: "Data lineage"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, data-lineage]
objectives:
  - "Answer 'Data lineage' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t038]
related: [c23-t036, c23-t033, c23-t042]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**Data lineage**

## Short Interview Definition

Data lineage shows how data flows between sources, tables, columns, jobs, notebooks and dashboards, so you can see where data came from and what breaks if it changes.

## Technical Definition

Unity Catalog captures lineage automatically at table and column level for queries run on Unity Catalog-enabled compute (SQL, Python, Scala, R, notebooks, jobs, Lakeflow pipelines, Databricks SQL dashboards). Lineage is shown in Catalog Explorer and available through system tables (`system.access.table_lineage`, `system.access.column_lineage`) and REST APIs. It records upstream/downstream entities and the job or notebook that created the relationship. External tools (Microsoft Purview, OpenLineage) can extend lineage across platforms.

## Detailed Explanation

Lineage answers two everyday questions:

- **Upstream (root cause):** 'This Gold KPI looks wrong. Which Silver and Bronze tables and jobs feed it?'
- **Downstream (impact analysis):** 'If I change or drop `silver.orders.amount`, which tables, dashboards and models will break?'

It also supports compliance (where does PII flow?) and cleanup (which tables have no consumers?).

**Practical situation:** Before renaming `amount` to `amount_inr` in `silver.orders`, an engineer checks column lineage and finds three Gold tables and two Power BI-facing views that must be updated in the same release.

## Simple Explanation

Lineage is like a family tree for data: it shows parents (sources) and children (reports), so you know who is affected when something changes.

## Why It Matters

Impact analysis and root-cause analysis are daily tasks for senior data engineers.

## How It Works Internally

1. A query or job reads some tables and writes another.
2. Unity Catalog records the read and write relationships, including columns.
3. Lineage is stored and shown as a graph.
4. Users explore upstream or downstream from any table or column.
5. System tables allow automated impact reports.

## Visual Explanation

This diagram shows how **Data lineage** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC[("SQL / ADLS / Databricks")] --> SCAN["scan + classify (PII)"]
  SCAN --> CAT["data catalog<br/>owners, glossary, sensitivity"]
  CAT --> LIN["lineage: source -> pipeline -> report"]
  CAT --> ACC["access requests + policies"]
```

## Comparison Table

| Question | Lineage direction |
| --- | --- |
| Why is this KPI wrong? | Upstream |
| What breaks if I change this column? | Downstream |
| Where does PII flow? | Downstream from PII columns |
| Which tables are unused? | No downstream consumers |

## Real-World Example

A data platform team queried `system.access.table_lineage` to find 140 tables with no downstream reads in 90 days, reviewed them with owners and dropped 90, saving storage and maintenance effort.

## Python Syntax and Verified Output

```python
edges = [("bronze.orders_raw", "silver.orders"), ("silver.orders", "gold.fact_sales"),
         ("gold.fact_sales", "dash.sales"), ("silver.customers", "gold.dim_customer"),
         ("gold.dim_customer", "dash.sales"), ("gold.fact_sales", "ml.churn_features")]
def downstream(node):
    out, stack = set(), [node]
    while stack:
        n = stack.pop()
        for a, b in edges:
            if a == n and b not in out:
                out.add(b); stack.append(b)
    return sorted(out)
print("impact of changing silver.orders:", downstream("silver.orders"))
```

```text
impact of changing silver.orders: ['dash.sales', 'gold.fact_sales', 'ml.churn_features']
```

This local example was executed with Python. It simulates the concept in plain Python; it is not Delta Lake code.

## Platform Syntax Reference

```sql
SELECT source_table_full_name, target_table_full_name, entity_type, event_time
FROM system.access.table_lineage
WHERE source_table_full_name = 'prod.silver_sales.orders'
  AND event_date >= current_date() - INTERVAL 30 DAYS;
```

**Not executed:** Requires Spark with Delta Lake (or Databricks / Unity Catalog) and real tables. Verify against your runtime version.

## Common Mistakes

- Assuming lineage covers tools outside Unity Catalog compute (for example a separate ETL tool) without integration.
- Changing columns without checking downstream lineage.
- Using path-based reads that bypass Unity Catalog, which weakens lineage.

## Troubleshooting

If lineage is missing for a job, check that it ran on Unity Catalog-enabled compute and referenced tables by catalog name, not raw paths. For cross-platform lineage, integrate Microsoft Purview or OpenLineage.

## Interview Questions

### Q: What is data lineage?
> level: Basic | type: Definition

A record of how data flows between sources, tables, columns, jobs and reports.

### Q: Upstream vs downstream lineage?
> level: Intermediate | type: Comparison

Upstream shows where data came from (root cause); downstream shows what depends on it (impact).

### Q: How does Unity Catalog capture lineage?
> level: Intermediate | type: Definition

Automatically from queries and jobs on UC-enabled compute, at table and column level, stored in system tables.

### Q: How would you use lineage before a schema change?
> level: Advanced | type: Scenario-based

Check column-level downstream lineage, list affected tables/dashboards/models, update them in the same release and notify owners.

## Check Your Understanding

<details>
<summary>Which lineage direction helps you find which dashboards break if you drop a column?</summary>

**Answer:** Downstream lineage.

</details>

## Practice

1. Explore lineage for one Gold table in Catalog Explorer.
2. Query system.access.table_lineage for a Silver table.
3. Write an impact-analysis checklist for schema changes.

## Summary

- Lineage maps data flow across tables, columns, jobs and reports.
- Upstream for root cause, downstream for impact.
- Unity Catalog captures it automatically on UC compute.
