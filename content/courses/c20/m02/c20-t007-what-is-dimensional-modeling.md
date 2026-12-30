---
id: c20-t007
title: "What is dimensional modeling?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [data-warehouse, dimensional-modeling, what-is-dimensional-modeling]
objectives:
  - Explain the concept in a short technical interview answer.
  - Apply the model to a realistic business dataset.
prerequisites: [c20-t006]
related: [c20-t008]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific interactive textbook draft.
---

## Interview Question

**What is dimensional modeling?**

## Short Interview Definition

Dimensional modeling organizes analytical data around measurable business events in fact tables and descriptive context in dimension tables, with explicit grain.

## Technical Definition

Dimensional modeling organizes analytical data around measurable business events in fact tables and descriptive context in dimension tables, with explicit grain.

## Detailed Textbook Explanation

Dimensional modeling organizes analytical data around measurable business events in fact tables and descriptive context in dimension tables, with explicit grain.

**Practical context:** An order-line fact joins product, customer and date dimensions.

## Simple Explanation

Think of a company that wants trustworthy sales or support reports. The system must decide what one row means, how records connect and how changes affect history. For this topic: An order-line fact joins product, customer and date dimensions.

## Why It Matters

Dimensional modeling organizes analytical data around measurable business events in fact tables and descriptive context in dimension tables, with explicit grain. A wrong grain, key or aggregation rule can make a dashboard show incorrect business totals even when the SQL runs successfully.

## How It Works Internally

1. **Define the business process and grain.** Identify exactly what each row represents.
2. **Choose the model or component.** Dimensional modeling organizes analytical data around measurable business events in fact tables and descriptive context in dimension tables, with explicit grain.
3. **Load and connect data.** Use stable keys, validated dimensions and the correct history rules.
4. **Verify analytical results.** Check row counts, join cardinality, aggregates and effective-date boundaries.

## Visual Explanation

This diagram shows how **What is dimensional modeling?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  F["FACT_SALES<br/>date_key, product_key, store_key, customer_key<br/>quantity, amount"]
  D1["DIM_DATE"] --- F
  D2["DIM_PRODUCT"] --- F
  D3["DIM_STORE"] --- F
  D4["DIM_CUSTOMER"] --- F
```

## Real-World Example

An order-line fact joins product, customer and date dimensions.

## SQL Syntax and Worked Example

**Dialect:** SQLite, using the same small FactSales, DimCustomer, DimProduct and DimDate sample tables. This query demonstrates a related modeling or analytical operation, not the complete design or deployment of a cloud platform.

```sql
SELECT c.city,SUM(f.net_amount) FROM FactSales f JOIN DimCustomer c ON c.customer_key=f.customer_key GROUP BY c.city ORDER BY c.city;
```

## Verified Output

```text
Bengaluru | 200
Chennai | 150
Hyderabad | 100
```

The query was executed against the sample tables.

## Common Mistakes

- Joining fact tables directly at different grains and accidentally multiplying measures.
- Summing semi-additive balances across dates or averaging ratios without appropriate weighting.
- Using current dimension attributes to describe historical events when Type 2 history is required.

## Troubleshooting

If a report total is wrong, first check the declared fact grain, unique keys, fact-to-dimension relationships, missing dimension members and filters. Recalculate a small sample manually before changing the model or DAX measures.

## Interview Questions

### Q: What is dimensional modeling?
> level: Basic | type: Definition

Dimensional modeling organizes analytical data around measurable business events in fact tables and descriptive context in dimension tables, with explicit grain.

### Q: Give a warehouse design example.
> level: Intermediate | type: Scenario-based

An order-line fact joins product, customer and date dimensions.

### Q: What would you validate before production?
> level: Advanced | type: Troubleshooting

Check grain, referential integrity, history handling, duplicate keys and metric reconciliation against source data.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is dimensional modeling?</summary>

**Answer:** Dimensional modeling organizes analytical data around measurable business events in fact tables and descriptive context in dimension tables, with explicit grain. **Example:** An order-line fact joins product, customer and date dimensions.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify the fact grain, keys or historical rule relevant to the example.
3. Describe a query or check that would detect an incorrect business total.

## Summary

- Dimensional modeling organizes analytical data around measurable business events in fact tables and descriptive context in dimension tables, with explicit grain.
- An order-line fact joins product, customer and date dimensions.
