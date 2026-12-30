---
id: c20-t041
title: "Design a retail sales star schema"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [data-warehouse, dimensional-modeling, design-a-retail-sales-star-schema]
objectives:
  - Explain the concept in a short technical interview answer.
  - Apply the model to a realistic business dataset.
prerequisites: [c20-t040]
related: [c20-t042]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific interactive textbook draft.
---

## Interview Question

**Design a retail sales star schema**

## Short Interview Definition

Designing a retail sales star schema starts with business process and grain, then creates a fact table with measures and conformed customer, product and date dimensions.

## Technical Definition

Designing a retail sales star schema starts with business process and grain, then creates a fact table with measures and conformed customer, product and date dimensions.

## Detailed Textbook Explanation

Designing a retail sales star schema starts with business process and grain, then creates a fact table with measures and conformed customer, product and date dimensions.

**Practical context:** One row per sold order line with quantity and net_amount; customer and product are dimension keys.

## Simple Explanation

Think of a company that wants trustworthy sales or support reports. The system must decide what one row means, how records connect and how changes affect history. For this topic: One row per sold order line with quantity and net_amount; customer and product are dimension keys.

## Why It Matters

Designing a retail sales star schema starts with business process and grain, then creates a fact table with measures and conformed customer, product and date dimensions. A wrong grain, key or aggregation rule can make a dashboard show incorrect business totals even when the SQL runs successfully.

## How It Works Internally

1. **Define the business process and grain.** Identify exactly what each row represents.
2. **Choose the model or component.** Designing a retail sales star schema starts with business process and grain, then creates a fact table with measures and conformed customer, product and date dimensions.
3. **Load and connect data.** Use stable keys, validated dimensions and the correct history rules.
4. **Verify analytical results.** Check row counts, join cardinality, aggregates and effective-date boundaries.

## Visual Explanation

This diagram shows how **Design a retail sales star schema** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  F["FACT_SALES<br/>date_key, product_key, store_key, customer_key<br/>quantity, amount"]
  D1["DIM_DATE"] --- F
  D2["DIM_PRODUCT"] --- F
  D3["DIM_STORE"] --- F
  D4["DIM_CUSTOMER"] --- F
```

## Comparison Table

| Table | Grain | Key |
| --- | --- | --- |
| FactSales | One order line | order_line_id |
| DimCustomer | One customer version | customer_key |
| DimProduct | One product | product_key |
| DimDate | One date | date_key |

## Real-World Example

One row per sold order line with quantity and net_amount; customer and product are dimension keys.

## SQL Syntax and Worked Example

**Dialect:** SQLite, using the same small FactSales, DimCustomer, DimProduct and DimDate sample tables. This query demonstrates a related modeling or analytical operation, not the complete design or deployment of a cloud platform.

```sql
SELECT p.category,SUM(f.net_amount) AS revenue FROM FactSales f JOIN DimProduct p ON f.product_key=p.product_key GROUP BY p.category ORDER BY p.category;
```

## Verified Output

```text
Laptop | 250
Phone | 200
```

The query was executed against the sample tables.

## Project Acceptance Criteria

- Define the grain and business keys before creating fact tables.
- Load a small sample dataset and check row counts and referential integrity.
- Validate joins do not multiply fact rows unexpectedly.
- Verify one business metric against independently calculated totals.
- Document source lineage and how history is handled.

## Common Mistakes

- Joining fact tables directly at different grains and accidentally multiplying measures.
- Summing semi-additive balances across dates or averaging ratios without appropriate weighting.
- Using current dimension attributes to describe historical events when Type 2 history is required.

## Troubleshooting

If a report total is wrong, first check the declared fact grain, unique keys, fact-to-dimension relationships, missing dimension members and filters. Recalculate a small sample manually before changing the model or DAX measures.

## Interview Questions

### Q: Design a retail sales star schema
> level: Basic | type: Definition

Designing a retail sales star schema starts with business process and grain, then creates a fact table with measures and conformed customer, product and date dimensions.

### Q: Give a warehouse design example.
> level: Intermediate | type: Scenario-based

One row per sold order line with quantity and net_amount; customer and product are dimension keys.

### Q: What would you validate before production?
> level: Advanced | type: Troubleshooting

Check grain, referential integrity, history handling, duplicate keys and metric reconciliation against source data.

## Check Your Understanding

<details>
<summary>What is the main idea behind design a retail sales star schema?</summary>

**Answer:** Designing a retail sales star schema starts with business process and grain, then creates a fact table with measures and conformed customer, product and date dimensions. **Example:** One row per sold order line with quantity and net_amount; customer and product are dimension keys.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify the fact grain, keys or historical rule relevant to the example.
3. Describe a query or check that would detect an incorrect business total.

## Summary

- Designing a retail sales star schema starts with business process and grain, then creates a fact table with measures and conformed customer, product and date dimensions.
- One row per sold order line with quantity and net_amount; customer and product are dimension keys.
