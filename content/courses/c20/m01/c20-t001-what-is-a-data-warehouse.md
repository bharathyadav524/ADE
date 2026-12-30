---
id: c20-t001
title: "What is a data warehouse?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [data-warehouse, dimensional-modeling, what-is-a-data-warehouse]
objectives:
  - Explain the concept in a short technical interview answer.
  - Apply the model to a realistic business dataset.
prerequisites: []
related: [c20-t002]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific interactive textbook draft.
---

## Interview Question

**What is a data warehouse?**

## Short Interview Definition

A data warehouse is a curated data store optimized for analytical queries, historical reporting and consistent business metrics, typically integrating data from multiple sources.

## Technical Definition

A data warehouse is a curated data store optimized for analytical queries, historical reporting and consistent business metrics, typically integrating data from multiple sources.

## Detailed Textbook Explanation

A data warehouse is a curated data store optimized for analytical queries, historical reporting and consistent business metrics, typically integrating data from multiple sources.

**Practical context:** An analyst queries five years of sales without burdening the order-entry database.

## Simple Explanation

Think of a company that wants trustworthy sales or support reports. The system must decide what one row means, how records connect and how changes affect history. For this topic: An analyst queries five years of sales without burdening the order-entry database.

## Why It Matters

A data warehouse is a curated data store optimized for analytical queries, historical reporting and consistent business metrics, typically integrating data from multiple sources. A wrong grain, key or aggregation rule can make a dashboard show incorrect business totals even when the SQL runs successfully.

## How It Works Internally

1. **Define the business process and grain.** Identify exactly what each row represents.
2. **Choose the model or component.** A data warehouse is a curated data store optimized for analytical queries, historical reporting and consistent business metrics, typically integrating data from multiple sources.
3. **Load and connect data.** Use stable keys, validated dimensions and the correct history rules.
4. **Verify analytical results.** Check row counts, join cardinality, aggregates and effective-date boundaries.

## Visual Explanation

This diagram shows how **What is a data warehouse?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  S1[("ERP")] --> STG["staging"]
  S2[("CRM")] --> STG
  S3[("files")] --> STG
  STG --> CORE["integrated, modeled tables<br/>facts + dimensions"]
  CORE --> MART["data marts"] --> BI["reports / Power BI"]
```

## Real-World Example

An analyst queries five years of sales without burdening the order-entry database.

## SQL Syntax and Worked Example

**Dialect:** SQLite, using the same small FactSales, DimCustomer, DimProduct and DimDate sample tables. This query demonstrates a related modeling or analytical operation, not the complete design or deployment of a cloud platform.

```sql
SELECT SUM(net_amount) AS revenue FROM FactSales;
```

## Verified Output

```text
450
```

The query was executed against the sample tables.

## Common Mistakes

- Joining fact tables directly at different grains and accidentally multiplying measures.
- Summing semi-additive balances across dates or averaging ratios without appropriate weighting.
- Using current dimension attributes to describe historical events when Type 2 history is required.

## Troubleshooting

If a report total is wrong, first check the declared fact grain, unique keys, fact-to-dimension relationships, missing dimension members and filters. Recalculate a small sample manually before changing the model or DAX measures.

## Interview Questions

### Q: What is a data warehouse?
> level: Basic | type: Definition

A data warehouse is a curated data store optimized for analytical queries, historical reporting and consistent business metrics, typically integrating data from multiple sources.

### Q: Give a warehouse design example.
> level: Intermediate | type: Scenario-based

An analyst queries five years of sales without burdening the order-entry database.

### Q: What would you validate before production?
> level: Advanced | type: Troubleshooting

Check grain, referential integrity, history handling, duplicate keys and metric reconciliation against source data.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is a data warehouse?</summary>

**Answer:** A data warehouse is a curated data store optimized for analytical queries, historical reporting and consistent business metrics, typically integrating data from multiple sources. **Example:** An analyst queries five years of sales without burdening the order-entry database.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify the fact grain, keys or historical rule relevant to the example.
3. Describe a query or check that would detect an incorrect business total.

## Summary

- A data warehouse is a curated data store optimized for analytical queries, historical reporting and consistent business metrics, typically integrating data from multiple sources.
- An analyst queries five years of sales without burdening the order-entry database.
