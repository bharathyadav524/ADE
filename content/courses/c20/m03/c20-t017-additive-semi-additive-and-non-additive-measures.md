---
id: c20-t017
title: "Additive, semi-additive and non-additive measures"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [data-warehouse, dimensional-modeling, additive-semi-additive-and-non-additive-measures]
objectives:
  - Explain the concept in a short technical interview answer.
  - Apply the model to a realistic business dataset.
prerequisites: [c20-t016]
related: [c20-t018]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific interactive textbook draft.
---

## Interview Question

**Additive, semi-additive and non-additive measures**

## Short Interview Definition

Additive measures can be summed across all relevant dimensions, semi-additive measures cannot be summed across some dimensions such as time, and non-additive measures require a different aggregation.

## Technical Definition

Additive measures can be summed across all relevant dimensions, semi-additive measures cannot be summed across some dimensions such as time, and non-additive measures require a different aggregation.

## Detailed Textbook Explanation

Additive measures can be summed across all relevant dimensions, semi-additive measures cannot be summed across some dimensions such as time, and non-additive measures require a different aggregation.

**Practical context:** Sales amount is additive; account balance is semi-additive over time; conversion rate is non-additive.

## Simple Explanation

Think of a company that wants trustworthy sales or support reports. The system must decide what one row means, how records connect and how changes affect history. For this topic: Sales amount is additive; account balance is semi-additive over time; conversion rate is non-additive.

## Why It Matters

Additive measures can be summed across all relevant dimensions, semi-additive measures cannot be summed across some dimensions such as time, and non-additive measures require a different aggregation. A wrong grain, key or aggregation rule can make a dashboard show incorrect business totals even when the SQL runs successfully.

## How It Works Internally

1. **Define the business process and grain.** Identify exactly what each row represents.
2. **Choose the model or component.** Additive measures can be summed across all relevant dimensions, semi-additive measures cannot be summed across some dimensions such as time, and non-additive measures require a different aggregation.
3. **Load and connect data.** Use stable keys, validated dimensions and the correct history rules.
4. **Verify analytical results.** Check row counts, join cardinality, aggregates and effective-date boundaries.

## Comparison Table

| Measure | Add over products? | Add over dates? |
| --- | --- | --- |
| Sales amount | Yes | Yes |
| Inventory balance | Yes | No |
| Conversion rate | No | No |

## Visual Explanation

This diagram shows how **Additive, semi-additive and non-additive measures** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  G[("gold tables")] --> SM["semantic model<br/>relationships, measures, RLS"]
  SM --> R1["sales report"]
  SM --> R2["finance dashboard"]
  SM --> R3["Excel analyze"]
```

## Real-World Example

Sales amount is additive; account balance is semi-additive over time; conversion rate is non-additive.

## SQL Syntax and Worked Example

**Dialect:** SQLite, using the same small FactSales, DimCustomer, DimProduct and DimDate sample tables. This query demonstrates a related modeling or analytical operation, not the complete design or deployment of a cloud platform.

```sql
SELECT SUM(net_amount) FROM FactSales;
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

### Q: Additive, semi-additive and non-additive measures
> level: Basic | type: Definition

Additive measures can be summed across all relevant dimensions, semi-additive measures cannot be summed across some dimensions such as time, and non-additive measures require a different aggregation.

### Q: Give a warehouse design example.
> level: Intermediate | type: Scenario-based

Sales amount is additive; account balance is semi-additive over time; conversion rate is non-additive.

### Q: What would you validate before production?
> level: Advanced | type: Troubleshooting

Check grain, referential integrity, history handling, duplicate keys and metric reconciliation against source data.

## Check Your Understanding

<details>
<summary>What is the main idea behind additive, semi-additive and non-additive measures?</summary>

**Answer:** Additive measures can be summed across all relevant dimensions, semi-additive measures cannot be summed across some dimensions such as time, and non-additive measures require a different aggregation. **Example:** Sales amount is additive; account balance is semi-additive over time; conversion rate is non-additive.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify the fact grain, keys or historical rule relevant to the example.
3. Describe a query or check that would detect an incorrect business total.

## Summary

- Additive measures can be summed across all relevant dimensions, semi-additive measures cannot be summed across some dimensions such as time, and non-additive measures require a different aggregation.
- Sales amount is additive; account balance is semi-additive over time; conversion rate is non-additive.
