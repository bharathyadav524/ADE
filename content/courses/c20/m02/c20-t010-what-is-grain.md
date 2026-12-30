---
id: c20-t010
title: "What is grain?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [data-warehouse, dimensional-modeling, what-is-grain]
objectives:
  - Explain the concept in a short technical interview answer.
  - Apply the model to a realistic business dataset.
prerequisites: [c20-t009]
related: [c20-t011]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific interactive textbook draft.
---

## Interview Question

**What is grain?**

## Short Interview Definition

Grain specifies exactly what one row in a fact table represents; declaring it before selecting measures and dimensions prevents duplicate counting.

## Technical Definition

Grain specifies exactly what one row in a fact table represents; declaring it before selecting measures and dimensions prevents duplicate counting.

## Detailed Textbook Explanation

Grain specifies exactly what one row in a fact table represents; declaring it before selecting measures and dimensions prevents duplicate counting.

**Practical context:** One row per order line differs from one row per order or per daily customer summary.

## Simple Explanation

Think of a company that wants trustworthy sales or support reports. The system must decide what one row means, how records connect and how changes affect history. For this topic: One row per order line differs from one row per order or per daily customer summary.

## Why It Matters

Grain specifies exactly what one row in a fact table represents; declaring it before selecting measures and dimensions prevents duplicate counting. A wrong grain, key or aggregation rule can make a dashboard show incorrect business totals even when the SQL runs successfully.

## How It Works Internally

1. **Define the business process and grain.** Identify exactly what each row represents.
2. **Choose the model or component.** Grain specifies exactly what one row in a fact table represents; declaring it before selecting measures and dimensions prevents duplicate counting.
3. **Load and connect data.** Use stable keys, validated dimensions and the correct history rules.
4. **Verify analytical results.** Check row counts, join cardinality, aggregates and effective-date boundaries.

## Comparison Table

| Grain | Row means | Risk |
| --- | --- | --- |
| Order | One order | Line-level measures may duplicate |
| Order line | One sold item | Correct for line revenue |
| Daily customer | One customer-day | Transaction detail lost |

## Visual Explanation

This diagram shows how **What is grain?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  F["FACT_SALES<br/>date_key, product_key, store_key, customer_key<br/>quantity, amount"]
  D1["DIM_DATE"] --- F
  D2["DIM_PRODUCT"] --- F
  D3["DIM_STORE"] --- F
  D4["DIM_CUSTOMER"] --- F
```

## Real-World Example

One row per order line differs from one row per order or per daily customer summary.

## SQL Syntax and Worked Example

**Dialect:** SQLite, using the same small FactSales, DimCustomer, DimProduct and DimDate sample tables. This query demonstrates a related modeling or analytical operation, not the complete design or deployment of a cloud platform.

```sql
SELECT COUNT(*) AS fact_rows FROM FactSales;
```

## Verified Output

```text
3
```

The query was executed against the sample tables.

## Common Mistakes

- Joining fact tables directly at different grains and accidentally multiplying measures.
- Summing semi-additive balances across dates or averaging ratios without appropriate weighting.
- Using current dimension attributes to describe historical events when Type 2 history is required.

## Troubleshooting

If a report total is wrong, first check the declared fact grain, unique keys, fact-to-dimension relationships, missing dimension members and filters. Recalculate a small sample manually before changing the model or DAX measures.

## Interview Questions

### Q: What is grain?
> level: Basic | type: Definition

Grain specifies exactly what one row in a fact table represents; declaring it before selecting measures and dimensions prevents duplicate counting.

### Q: Give a warehouse design example.
> level: Intermediate | type: Scenario-based

One row per order line differs from one row per order or per daily customer summary.

### Q: What would you validate before production?
> level: Advanced | type: Troubleshooting

Check grain, referential integrity, history handling, duplicate keys and metric reconciliation against source data.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is grain?</summary>

**Answer:** Grain specifies exactly what one row in a fact table represents; declaring it before selecting measures and dimensions prevents duplicate counting. **Example:** One row per order line differs from one row per order or per daily customer summary.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify the fact grain, keys or historical rule relevant to the example.
3. Describe a query or check that would detect an incorrect business total.

## Summary

- Grain specifies exactly what one row in a fact table represents; declaring it before selecting measures and dimensions prevents duplicate counting.
- One row per order line differs from one row per order or per daily customer summary.
