---
id: c20-t024
title: "What is a surrogate key in dimensions?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [data-warehouse, dimensional-modeling, what-is-a-surrogate-key-in-dimensions]
objectives:
  - Explain the concept in a short technical interview answer.
  - Apply the model to a realistic business dataset.
prerequisites: [c20-t023]
related: [c20-t025]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific interactive textbook draft.
---

## Interview Question

**What is a surrogate key in dimensions?**

## Short Interview Definition

A dimension surrogate key is a warehouse-generated identifier independent of the source business key, allowing multiple historical versions of the same business entity.

## Technical Definition

A dimension surrogate key is a warehouse-generated identifier independent of the source business key, allowing multiple historical versions of the same business entity.

## Detailed Textbook Explanation

A dimension surrogate key is a warehouse-generated identifier independent of the source business key, allowing multiple historical versions of the same business entity.

**Practical context:** Customer business key C101 has surrogate keys 11 and 12 for two SCD2 versions.

## Simple Explanation

Think of a company that wants trustworthy sales or support reports. The system must decide what one row means, how records connect and how changes affect history. For this topic: Customer business key C101 has surrogate keys 11 and 12 for two SCD2 versions.

## Why It Matters

A dimension surrogate key is a warehouse-generated identifier independent of the source business key, allowing multiple historical versions of the same business entity. A wrong grain, key or aggregation rule can make a dashboard show incorrect business totals even when the SQL runs successfully.

## How It Works Internally

1. **Define the business process and grain.** Identify exactly what each row represents.
2. **Choose the model or component.** A dimension surrogate key is a warehouse-generated identifier independent of the source business key, allowing multiple historical versions of the same business entity.
3. **Load and connect data.** Use stable keys, validated dimensions and the correct history rules.
4. **Verify analytical results.** Check row counts, join cardinality, aggregates and effective-date boundaries.

## Visual Explanation

This diagram shows how **What is a surrogate key in dimensions?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["source customer_code 'C-042'"] --> DIM["DIM_CUSTOMER<br/>customer_sk 9001 (surrogate)<br/>customer_code C-042 (business key)"]
  DIM --> F["FACT uses customer_sk 9001"]
```

## Real-World Example

Customer business key C101 has surrogate keys 11 and 12 for two SCD2 versions.

## SQL Syntax and Worked Example

**Dialect:** SQLite, using the same small FactSales, DimCustomer, DimProduct and DimDate sample tables. This query demonstrates a related modeling or analytical operation, not the complete design or deployment of a cloud platform.

```sql
SELECT customer_key,business_key FROM DimCustomer ORDER BY customer_key;
```

## Verified Output

```text
11 | C101
12 | C101
20 | C102
```

The query was executed against the sample tables.

## Common Mistakes

- Joining fact tables directly at different grains and accidentally multiplying measures.
- Summing semi-additive balances across dates or averaging ratios without appropriate weighting.
- Using current dimension attributes to describe historical events when Type 2 history is required.

## Troubleshooting

If a report total is wrong, first check the declared fact grain, unique keys, fact-to-dimension relationships, missing dimension members and filters. Recalculate a small sample manually before changing the model or DAX measures.

## Interview Questions

### Q: What is a surrogate key in dimensions?
> level: Basic | type: Definition

A dimension surrogate key is a warehouse-generated identifier independent of the source business key, allowing multiple historical versions of the same business entity.

### Q: Give a warehouse design example.
> level: Intermediate | type: Scenario-based

Customer business key C101 has surrogate keys 11 and 12 for two SCD2 versions.

### Q: What would you validate before production?
> level: Advanced | type: Troubleshooting

Check grain, referential integrity, history handling, duplicate keys and metric reconciliation against source data.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is a surrogate key in dimensions?</summary>

**Answer:** A dimension surrogate key is a warehouse-generated identifier independent of the source business key, allowing multiple historical versions of the same business entity. **Example:** Customer business key C101 has surrogate keys 11 and 12 for two SCD2 versions.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify the fact grain, keys or historical rule relevant to the example.
3. Describe a query or check that would detect an incorrect business total.

## Summary

- A dimension surrogate key is a warehouse-generated identifier independent of the source business key, allowing multiple historical versions of the same business entity.
- Customer business key C101 has surrogate keys 11 and 12 for two SCD2 versions.
