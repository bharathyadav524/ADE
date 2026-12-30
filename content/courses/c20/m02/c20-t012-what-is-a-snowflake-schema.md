---
id: c20-t012
title: "What is a snowflake schema?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [data-warehouse, dimensional-modeling, what-is-a-snowflake-schema]
objectives:
  - Explain the concept in a short technical interview answer.
  - Apply the model to a realistic business dataset.
prerequisites: [c20-t011]
related: [c20-t013]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific interactive textbook draft.
---

## Interview Question

**What is a snowflake schema?**

## Short Interview Definition

A snowflake schema normalizes dimension attributes into related subdimension tables, reducing some redundancy at the cost of additional joins.

## Technical Definition

A snowflake schema normalizes dimension attributes into related subdimension tables, reducing some redundancy at the cost of additional joins.

## Detailed Textbook Explanation

A snowflake schema normalizes dimension attributes into related subdimension tables, reducing some redundancy at the cost of additional joins.

**Practical context:** DimProduct joins DimCategory instead of storing category text on each product row.

## Simple Explanation

Think of a company that wants trustworthy sales or support reports. The system must decide what one row means, how records connect and how changes affect history. For this topic: DimProduct joins DimCategory instead of storing category text on each product row.

## Why It Matters

A snowflake schema normalizes dimension attributes into related subdimension tables, reducing some redundancy at the cost of additional joins. A wrong grain, key or aggregation rule can make a dashboard show incorrect business totals even when the SQL runs successfully.

## How It Works Internally

1. **Define the business process and grain.** Identify exactly what each row represents.
2. **Choose the model or component.** A snowflake schema normalizes dimension attributes into related subdimension tables, reducing some redundancy at the cost of additional joins.
3. **Load and connect data.** Use stable keys, validated dimensions and the correct history rules.
4. **Verify analytical results.** Check row counts, join cardinality, aggregates and effective-date boundaries.

## Visual Explanation

This diagram shows how **What is a snowflake schema?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  F["FACT_SALES"] --- P["DIM_PRODUCT"]
  P --- C["DIM_CATEGORY"]
  C --- D["DIM_DEPARTMENT"]
  F --- DT["DIM_DATE"]
```

## Real-World Example

DimProduct joins DimCategory instead of storing category text on each product row.

## SQL Syntax and Worked Example

**Dialect:** SQLite, using the same small FactSales, DimCustomer, DimProduct and DimDate sample tables. This query demonstrates a related modeling or analytical operation, not the complete design or deployment of a cloud platform.

```sql
SELECT p.category,SUM(f.net_amount) FROM FactSales f JOIN DimProduct p ON f.product_key=p.product_key GROUP BY p.category;
```

## Verified Output

```text
Laptop | 250
Phone | 200
```

The query was executed against the sample tables.

## Common Mistakes

- Joining fact tables directly at different grains and accidentally multiplying measures.
- Summing semi-additive balances across dates or averaging ratios without appropriate weighting.
- Using current dimension attributes to describe historical events when Type 2 history is required.

## Troubleshooting

If a report total is wrong, first check the declared fact grain, unique keys, fact-to-dimension relationships, missing dimension members and filters. Recalculate a small sample manually before changing the model or DAX measures.

## Interview Questions

### Q: What is a snowflake schema?
> level: Basic | type: Definition

A snowflake schema normalizes dimension attributes into related subdimension tables, reducing some redundancy at the cost of additional joins.

### Q: Give a warehouse design example.
> level: Intermediate | type: Scenario-based

DimProduct joins DimCategory instead of storing category text on each product row.

### Q: What would you validate before production?
> level: Advanced | type: Troubleshooting

Check grain, referential integrity, history handling, duplicate keys and metric reconciliation against source data.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is a snowflake schema?</summary>

**Answer:** A snowflake schema normalizes dimension attributes into related subdimension tables, reducing some redundancy at the cost of additional joins. **Example:** DimProduct joins DimCategory instead of storing category text on each product row.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify the fact grain, keys or historical rule relevant to the example.
3. Describe a query or check that would detect an incorrect business total.

## Summary

- A snowflake schema normalizes dimension attributes into related subdimension tables, reducing some redundancy at the cost of additional joins.
- DimProduct joins DimCategory instead of storing category text on each product row.
