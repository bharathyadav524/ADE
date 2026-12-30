---
id: c20-t011
title: "What is a star schema?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [data-warehouse, dimensional-modeling, what-is-a-star-schema]
objectives:
  - Explain the concept in a short technical interview answer.
  - Apply the model to a realistic business dataset.
prerequisites: [c20-t010]
related: [c20-t012]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific interactive textbook draft.
---

## Interview Question

**What is a star schema?**

## Short Interview Definition

A star schema connects a central fact table directly to denormalized dimensions, simplifying common analytical joins.

## Technical Definition

A star schema connects a central fact table directly to denormalized dimensions, simplifying common analytical joins.

## Detailed Textbook Explanation

A star schema connects a central fact table directly to denormalized dimensions, simplifying common analytical joins.

**Practical context:** FactSales joins DimCustomer, DimProduct and DimDate.

## Simple Explanation

Think of a company that wants trustworthy sales or support reports. The system must decide what one row means, how records connect and how changes affect history. For this topic: FactSales joins DimCustomer, DimProduct and DimDate.

## Why It Matters

A star schema connects a central fact table directly to denormalized dimensions, simplifying common analytical joins. A wrong grain, key or aggregation rule can make a dashboard show incorrect business totals even when the SQL runs successfully.

## How It Works Internally

1. **Define the business process and grain.** Identify exactly what each row represents.
2. **Choose the model or component.** A star schema connects a central fact table directly to denormalized dimensions, simplifying common analytical joins.
3. **Load and connect data.** Use stable keys, validated dimensions and the correct history rules.
4. **Verify analytical results.** Check row counts, join cardinality, aggregates and effective-date boundaries.

## Visual Explanation

This diagram shows how **What is a star schema?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  F["FACT_SALES<br/>date_key, product_key, store_key, customer_key<br/>quantity, amount"]
  D1["DIM_DATE"] --- F
  D2["DIM_PRODUCT"] --- F
  D3["DIM_STORE"] --- F
  D4["DIM_CUSTOMER"] --- F
```

## Comparison Table

| Schema | Dimension design | Join cost |
| --- | --- | --- |
| Star | Denormalized | Fewer joins |
| Snowflake | Normalized hierarchy | More joins |

## Real-World Example

FactSales joins DimCustomer, DimProduct and DimDate.

## SQL Syntax and Worked Example

**Dialect:** SQLite, using the same small FactSales, DimCustomer, DimProduct and DimDate sample tables. This query demonstrates a related modeling or analytical operation, not the complete design or deployment of a cloud platform.

```sql
SELECT c.city,p.category,SUM(f.net_amount) FROM FactSales f JOIN DimCustomer c ON f.customer_key=c.customer_key JOIN DimProduct p ON f.product_key=p.product_key GROUP BY c.city,p.category ORDER BY c.city,p.category;
```

## Verified Output

```text
Bengaluru | Phone | 200
Chennai | Laptop | 150
Hyderabad | Laptop | 100
```

The query was executed against the sample tables.

## Common Mistakes

- Joining fact tables directly at different grains and accidentally multiplying measures.
- Summing semi-additive balances across dates or averaging ratios without appropriate weighting.
- Using current dimension attributes to describe historical events when Type 2 history is required.

## Troubleshooting

If a report total is wrong, first check the declared fact grain, unique keys, fact-to-dimension relationships, missing dimension members and filters. Recalculate a small sample manually before changing the model or DAX measures.

## Interview Questions

### Q: What is a star schema?
> level: Basic | type: Definition

A star schema connects a central fact table directly to denormalized dimensions, simplifying common analytical joins.

### Q: Give a warehouse design example.
> level: Intermediate | type: Scenario-based

FactSales joins DimCustomer, DimProduct and DimDate.

### Q: What would you validate before production?
> level: Advanced | type: Troubleshooting

Check grain, referential integrity, history handling, duplicate keys and metric reconciliation against source data.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is a star schema?</summary>

**Answer:** A star schema connects a central fact table directly to denormalized dimensions, simplifying common analytical joins. **Example:** FactSales joins DimCustomer, DimProduct and DimDate.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify the fact grain, keys or historical rule relevant to the example.
3. Describe a query or check that would detect an incorrect business total.

## Summary

- A star schema connects a central fact table directly to denormalized dimensions, simplifying common analytical joins.
- FactSales joins DimCustomer, DimProduct and DimDate.
