---
id: c20-t009
title: "What is a dimension table?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [data-warehouse, dimensional-modeling, what-is-a-dimension-table]
objectives:
  - Explain the concept in a short technical interview answer.
  - Apply the model to a realistic business dataset.
prerequisites: [c20-t008]
related: [c20-t010]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific interactive textbook draft.
---

## Interview Question

**What is a dimension table?**

## Short Interview Definition

A dimension table stores descriptive attributes used to filter, group and label facts, often with a surrogate key and business key.

## Technical Definition

A dimension table stores descriptive attributes used to filter, group and label facts, often with a surrogate key and business key.

## Detailed Textbook Explanation

A dimension table stores descriptive attributes used to filter, group and label facts, often with a surrogate key and business key.

**Practical context:** DimCustomer contains customer name, city, segment and effective dates.

## Simple Explanation

Think of a company that wants trustworthy sales or support reports. The system must decide what one row means, how records connect and how changes affect history. For this topic: DimCustomer contains customer name, city, segment and effective dates.

## Why It Matters

A dimension table stores descriptive attributes used to filter, group and label facts, often with a surrogate key and business key. A wrong grain, key or aggregation rule can make a dashboard show incorrect business totals even when the SQL runs successfully.

## How It Works Internally

1. **Define the business process and grain.** Identify exactly what each row represents.
2. **Choose the model or component.** A dimension table stores descriptive attributes used to filter, group and label facts, often with a surrogate key and business key.
3. **Load and connect data.** Use stable keys, validated dimensions and the correct history rules.
4. **Verify analytical results.** Check row counts, join cardinality, aggregates and effective-date boundaries.

## Comparison Table

| Dimension column | Role |
| --- | --- |
| Surrogate key | Warehouse identity |
| Business key | Source identity |
| Attributes | Filter and group |

## Visual Explanation

This diagram shows how **What is a dimension table?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  F["FACT_SALES<br/>date_key, product_key, store_key, customer_key<br/>quantity, amount"]
  D1["DIM_DATE"] --- F
  D2["DIM_PRODUCT"] --- F
  D3["DIM_STORE"] --- F
  D4["DIM_CUSTOMER"] --- F
```

## Real-World Example

DimCustomer contains customer name, city, segment and effective dates.

## SQL Syntax and Worked Example

**Dialect:** SQLite, using the same small FactSales, DimCustomer, DimProduct and DimDate sample tables. This query demonstrates a related modeling or analytical operation, not the complete design or deployment of a cloud platform.

```sql
SELECT customer_key,business_key,city FROM DimCustomer ORDER BY customer_key;
```

## Verified Output

```text
11 | C101 | Hyderabad
12 | C101 | Bengaluru
20 | C102 | Chennai
```

The query was executed against the sample tables.

## Common Mistakes

- Joining fact tables directly at different grains and accidentally multiplying measures.
- Summing semi-additive balances across dates or averaging ratios without appropriate weighting.
- Using current dimension attributes to describe historical events when Type 2 history is required.

## Troubleshooting

If a report total is wrong, first check the declared fact grain, unique keys, fact-to-dimension relationships, missing dimension members and filters. Recalculate a small sample manually before changing the model or DAX measures.

## Interview Questions

### Q: What is a dimension table?
> level: Basic | type: Definition

A dimension table stores descriptive attributes used to filter, group and label facts, often with a surrogate key and business key.

### Q: Give a warehouse design example.
> level: Intermediate | type: Scenario-based

DimCustomer contains customer name, city, segment and effective dates.

### Q: What would you validate before production?
> level: Advanced | type: Troubleshooting

Check grain, referential integrity, history handling, duplicate keys and metric reconciliation against source data.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is a dimension table?</summary>

**Answer:** A dimension table stores descriptive attributes used to filter, group and label facts, often with a surrogate key and business key. **Example:** DimCustomer contains customer name, city, segment and effective dates.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify the fact grain, keys or historical rule relevant to the example.
3. Describe a query or check that would detect an incorrect business total.

## Summary

- A dimension table stores descriptive attributes used to filter, group and label facts, often with a surrogate key and business key.
- DimCustomer contains customer name, city, segment and effective dates.
