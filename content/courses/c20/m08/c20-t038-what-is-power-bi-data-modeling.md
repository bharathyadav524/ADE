---
id: c20-t038
title: "What is Power BI data modeling?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [data-warehouse, dimensional-modeling, what-is-power-bi-data-modeling]
objectives:
  - Explain the concept in a short technical interview answer.
  - Apply the model to a realistic business dataset.
prerequisites: [c20-t037]
related: [c20-t039]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific interactive textbook draft.
---

## Interview Question

**What is Power BI data modeling?**

## Short Interview Definition

Power BI data modeling organizes tables, relationships, calculated columns and measures, commonly using a star schema for efficient filter propagation.

## Technical Definition

Power BI data modeling organizes tables, relationships, calculated columns and measures, commonly using a star schema for efficient filter propagation.

## Detailed Textbook Explanation

Power BI data modeling organizes tables, relationships, calculated columns and measures, commonly using a star schema for efficient filter propagation.

**Practical context:** DimDate filters FactSales, and a DAX measure calculates total revenue.

## Simple Explanation

Think of a company that wants trustworthy sales or support reports. The system must decide what one row means, how records connect and how changes affect history. For this topic: DimDate filters FactSales, and a DAX measure calculates total revenue.

## Why It Matters

Power BI data modeling organizes tables, relationships, calculated columns and measures, commonly using a star schema for efficient filter propagation. A wrong grain, key or aggregation rule can make a dashboard show incorrect business totals even when the SQL runs successfully.

## How It Works Internally

1. **Define the business process and grain.** Identify exactly what each row represents.
2. **Choose the model or component.** Power BI data modeling organizes tables, relationships, calculated columns and measures, commonly using a star schema for efficient filter propagation.
3. **Load and connect data.** Use stable keys, validated dimensions and the correct history rules.
4. **Verify analytical results.** Check row counts, join cardinality, aggregates and effective-date boundaries.

## Visual Explanation

This diagram shows how **What is Power BI data modeling?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  G[("gold tables")] --> SM["semantic model<br/>relationships, measures, RLS"]
  SM --> R1["sales report"]
  SM --> R2["finance dashboard"]
  SM --> R3["Excel analyze"]
```

## Real-World Example

DimDate filters FactSales, and a DAX measure calculates total revenue.

## SQL Syntax and Worked Example

**Dialect:** SQLite, using the same small FactSales, DimCustomer, DimProduct and DimDate sample tables. This query demonstrates a related modeling or analytical operation, not the complete design or deployment of a cloud platform.

```sql
SELECT c.city,SUM(f.net_amount) AS revenue FROM FactSales f JOIN DimCustomer c ON f.customer_key=c.customer_key GROUP BY c.city ORDER BY c.city;
```

## Verified Output

```text
Bengaluru | 200
Chennai | 150
Hyderabad | 100
```

The query was executed against the sample tables.

## Power BI / Fabric Syntax Reference

```dax
Revenue = SUM(FactSales[net_amount])
```

This is illustrative DAX syntax. It requires a semantic model with the stated table and column; it was not executed in Power BI.

## Common Mistakes

- Joining fact tables directly at different grains and accidentally multiplying measures.
- Summing semi-additive balances across dates or averaging ratios without appropriate weighting.
- Using current dimension attributes to describe historical events when Type 2 history is required.

## Troubleshooting

If a report total is wrong, first check the declared fact grain, unique keys, fact-to-dimension relationships, missing dimension members and filters. Recalculate a small sample manually before changing the model or DAX measures.

## Interview Questions

### Q: What is Power BI data modeling?
> level: Basic | type: Definition

Power BI data modeling organizes tables, relationships, calculated columns and measures, commonly using a star schema for efficient filter propagation.

### Q: Give a warehouse design example.
> level: Intermediate | type: Scenario-based

DimDate filters FactSales, and a DAX measure calculates total revenue.

### Q: What would you validate before production?
> level: Advanced | type: Troubleshooting

Check grain, referential integrity, history handling, duplicate keys and metric reconciliation against source data.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is power bi data modeling?</summary>

**Answer:** Power BI data modeling organizes tables, relationships, calculated columns and measures, commonly using a star schema for efficient filter propagation. **Example:** DimDate filters FactSales, and a DAX measure calculates total revenue.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify the fact grain, keys or historical rule relevant to the example.
3. Describe a query or check that would detect an incorrect business total.

## Summary

- Power BI data modeling organizes tables, relationships, calculated columns and measures, commonly using a star schema for efficient filter propagation.
- DimDate filters FactSales, and a DAX measure calculates total revenue.
