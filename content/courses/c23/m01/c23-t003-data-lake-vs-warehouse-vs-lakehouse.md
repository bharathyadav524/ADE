---
id: c23-t003
title: "Data lake vs warehouse vs lakehouse"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [delta-lake, lakehouse, data-lake-vs-warehouse-vs-lakehouse]
objectives:
  - "Answer 'Data lake vs warehouse vs lakehouse' accurately in an interview."
  - "Describe how it works internally in a Delta Lake lakehouse."
  - "Apply it correctly in a real Bronze-Silver-Gold pipeline."
prerequisites: [c23-t002]
related: [c23-t001, c23-t004, c23-t031]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 23 topic-specific interactive textbook review draft.
---

## Interview Question

**Data lake vs warehouse vs lakehouse**

## Short Interview Definition

A data lake stores raw files cheaply, a data warehouse stores structured data in a managed engine for fast SQL, and a lakehouse adds warehouse-style reliability to open lake files.

## Technical Definition

A data lake is object storage holding any file format with schema-on-read. A data warehouse (for example Azure Synapse dedicated SQL pools, Snowflake, BigQuery, Amazon Redshift) stores data in an engine-managed format with schema-on-write, ACID and optimized SQL. A lakehouse stores open-format files in object storage with a table format (Delta, Iceberg, Hudi) that adds ACID, schema enforcement and versioning, with decoupled compute engines.

## Detailed Explanation

The three architectures differ mainly in **where the data lives, who controls the format, and what workloads they serve**.

- **Data lake:** very flexible and cheap, good for raw and unstructured data and ML, but unreliable for business reporting without extra work.
- **Data warehouse:** very reliable and fast for SQL and BI, but data must be loaded into it, it is harder to use for ML on raw files, and the storage format is usually proprietary.
- **Lakehouse:** keeps the low cost and openness of the lake while adding the reliability features of the warehouse, so a single copy can serve all workloads.

In practice, many companies run a lakehouse for engineering and ML and still use a warehouse or a SQL endpoint for high-concurrency BI. Microsoft Fabric, Databricks SQL and Snowflake with Iceberg tables blur the lines further.

**Practical situation:** A bank keeps raw call-center audio in the lake, transactions as Delta tables for engineering and fraud ML, and serves branch dashboards from the lakehouse SQL endpoint.

## Simple Explanation

A data lake is like a big shed where you can throw anything. A warehouse is a neat shop with labeled shelves, but only certain items fit. A lakehouse is the shed with proper shelves, labels and a stock register, so it is cheap like the shed and organized like the shop.

## Why It Matters

This is one of the most common data engineering interview questions. Your answer shows whether you can choose the right architecture based on cost, workload and governance.

## How It Works Internally

1. Decide the data type: structured, semi-structured or unstructured.
2. Decide the main workloads: BI, ad-hoc SQL, ETL, streaming, ML.
3. Data lake: land files, apply schema when reading.
4. Warehouse: load data into tables with a fixed schema, query with the warehouse engine.
5. Lakehouse: land files, commit them into Delta or Iceberg tables, query with any compatible engine.

## Visual Explanation

```mermaid
flowchart TB
  subgraph DL["Data lake"]
    L1["Raw files, any format"] --> L2["Schema on read"]
  end
  subgraph DW["Data warehouse"]
    W1["Load into engine"] --> W2["Schema on write<br/>fast SQL"]
  end
  subgraph LH["Lakehouse"]
    H1["Open files in lake"] --> H2["Table format adds<br/>ACID + schema + history"] --> H3["SQL, BI, ETL and ML<br/>on one copy"]
  end
```

## Comparison Table

| Aspect | Data lake | Data warehouse | Lakehouse |
| --- | --- | --- | --- |
| Storage cost | Low | Higher | Low |
| Data types | All | Mostly structured | All |
| Schema | On read | On write | On write, can evolve |
| ACID | No | Yes | Yes |
| Format | Open files | Usually proprietary | Open files + open table format |
| Best for | Raw data, ML | BI and reporting | BI, ETL, streaming and ML together |
| Examples | ADLS, S3 folders | Synapse SQL pool, Snowflake, Redshift | Delta Lake, Iceberg, Fabric OneLake |

## Real-World Example

A logistics company moved from 'S3 lake + Redshift warehouse' to Delta Lake on S3. They removed the nightly copy into Redshift, cut storage duplication, and their data scientists now train ETA models on the same Silver tables used by finance reports.

## Platform Syntax Reference

```text
Decision guide (simplified):
Mostly raw / unstructured data, ML only          -> data lake (plus a table format later)
Mostly structured BI, small team, SQL skills     -> data warehouse or lakehouse SQL endpoint
Mixed BI + ETL + streaming + ML, large volumes   -> lakehouse (Delta / Iceberg)
Strict existing warehouse investment             -> keep warehouse, share Gold data via open tables
```

**Not executed:** Reference guide, not executable code.

## Common Mistakes

- Saying the lakehouse 'replaces' every warehouse. Many architectures use both.
- Ignoring governance when comparing. A lake without a catalog is not comparable to a warehouse.
- Comparing only cost and not latency and concurrency for BI.

## Troubleshooting

If BI users complain that lakehouse dashboards are slow compared to the old warehouse, check file sizes (run OPTIMIZE), clustering on filter columns, the SQL endpoint size and caching. Most gaps come from small files and missing data layout, not the architecture itself.

## Interview Questions

### Q: Difference between a data lake and a data warehouse?
> level: Basic | type: Comparison

A lake stores any raw files cheaply with schema-on-read. A warehouse stores structured data in a managed engine with schema-on-write, ACID and fast SQL.

### Q: Why did the lakehouse architecture appear?
> level: Intermediate | type: Definition

To avoid keeping two copies (lake + warehouse) and two pipelines. Open table formats brought ACID and schema control to cheap lake storage.

### Q: Your company has 50 TB of logs and 2 TB of sales data used by BI and ML. What would you choose?
> level: Advanced | type: Scenario-based

A lakehouse: logs and sales as Delta/Iceberg tables in object storage, Medallion layers, Gold tables served to BI through a SQL endpoint and to ML directly. Avoid copying data into a separate warehouse unless BI concurrency needs it.

### Q: What is schema-on-read vs schema-on-write?
> level: Intermediate | type: Definition

Schema-on-read applies structure when data is queried (lake). Schema-on-write validates structure when data is written (warehouse, and Delta with enforcement).

## Check Your Understanding

<details>
<summary>Which architecture keeps open files but still gives ACID transactions?</summary>

**Answer:** The lakehouse, through an open table format such as Delta Lake or Apache Iceberg.

</details>

## Practice

1. Fill the comparison table for your current project.
2. Give one workload that fits each architecture best.
3. Explain schema-on-read vs schema-on-write with a CSV example.

## Summary

- Lake = cheap, flexible, unreliable alone.
- Warehouse = reliable, fast SQL, proprietary, separate copy.
- Lakehouse = open lake files + warehouse reliability through a table format.
