---
id: c20-t019
title: "What is a conformed dimension?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [data-warehouse, dimensional-modeling, what-is-a-conformed-dimension]
objectives:
  - Explain the concept in a short technical interview answer.
  - Apply the model to a realistic business dataset.
prerequisites: [c20-t018]
related: [c20-t020]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific interactive textbook draft.
---

## Interview Question

**What is a conformed dimension?**

## Short Interview Definition

A conformed dimension uses shared definitions, keys and attributes across fact tables so different business processes can be compared consistently.

## Technical Definition

A conformed dimension uses shared definitions, keys and attributes across fact tables so different business processes can be compared consistently.

## Detailed Textbook Explanation

A conformed dimension uses shared definitions, keys and attributes across fact tables so different business processes can be compared consistently.

**Practical context:** Sales and returns share the same DimProduct identifiers and category names.

## Simple Explanation

Think of a company that wants trustworthy sales or support reports. The system must decide what one row means, how records connect and how changes affect history. For this topic: Sales and returns share the same DimProduct identifiers and category names.

## Why It Matters

A conformed dimension uses shared definitions, keys and attributes across fact tables so different business processes can be compared consistently. A wrong grain, key or aggregation rule can make a dashboard show incorrect business totals even when the SQL runs successfully.

## How It Works Internally

1. **Define the business process and grain.** Identify exactly what each row represents.
2. **Choose the model or component.** A conformed dimension uses shared definitions, keys and attributes across fact tables so different business processes can be compared consistently.
3. **Load and connect data.** Use stable keys, validated dimensions and the correct history rules.
4. **Verify analytical results.** Check row counts, join cardinality, aggregates and effective-date boundaries.

## Visual Explanation

This diagram shows how **What is a conformed dimension?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  FS["FACT_SALES"] --- DD["DIM_DATE (conformed)"]
  FR["FACT_RETURNS"] --- DD
  FS --- DP["DIM_PRODUCT (conformed)"]
  FR --- DP
```

## Real-World Example

Sales and returns share the same DimProduct identifiers and category names.

## SQL Syntax and Worked Example

**Dialect:** SQLite, using the same small FactSales, DimCustomer, DimProduct and DimDate sample tables. This query demonstrates a related modeling or analytical operation, not the complete design or deployment of a cloud platform.

```sql
SELECT business_key,city FROM DimCustomer WHERE is_current=1 ORDER BY business_key;
```

## Verified Output

```text
C101 | Bengaluru
C102 | Chennai
```

The query was executed against the sample tables.

## Common Mistakes

- Joining fact tables directly at different grains and accidentally multiplying measures.
- Summing semi-additive balances across dates or averaging ratios without appropriate weighting.
- Using current dimension attributes to describe historical events when Type 2 history is required.

## Troubleshooting

If a report total is wrong, first check the declared fact grain, unique keys, fact-to-dimension relationships, missing dimension members and filters. Recalculate a small sample manually before changing the model or DAX measures.

## Interview Questions

### Q: What is a conformed dimension?
> level: Basic | type: Definition

A conformed dimension uses shared definitions, keys and attributes across fact tables so different business processes can be compared consistently.

### Q: Give a warehouse design example.
> level: Intermediate | type: Scenario-based

Sales and returns share the same DimProduct identifiers and category names.

### Q: What would you validate before production?
> level: Advanced | type: Troubleshooting

Check grain, referential integrity, history handling, duplicate keys and metric reconciliation against source data.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is a conformed dimension?</summary>

**Answer:** A conformed dimension uses shared definitions, keys and attributes across fact tables so different business processes can be compared consistently. **Example:** Sales and returns share the same DimProduct identifiers and category names.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify the fact grain, keys or historical rule relevant to the example.
3. Describe a query or check that would detect an incorrect business total.

## Summary

- A conformed dimension uses shared definitions, keys and attributes across fact tables so different business processes can be compared consistently.
- Sales and returns share the same DimProduct identifiers and category names.
