---
id: c20-t037
title: "What is a semantic model?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [data-warehouse, dimensional-modeling, what-is-a-semantic-model]
objectives:
  - Explain the concept in a short technical interview answer.
  - Apply the model to a realistic business dataset.
prerequisites: [c20-t036]
related: [c20-t038]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific interactive textbook draft.
---

## Interview Question

**What is a semantic model?**

## Short Interview Definition

A semantic model defines business-friendly entities, relationships, calculations and access rules over underlying data so reports share consistent meaning.

## Technical Definition

A semantic model defines business-friendly entities, relationships, calculations and access rules over underlying data so reports share consistent meaning.

## Detailed Textbook Explanation

A semantic model defines business-friendly entities, relationships, calculations and access rules over underlying data so reports share consistent meaning.

**Practical context:** A Power BI semantic model defines Revenue as SUM(FactSales[amount]).

## Simple Explanation

Think of a company that wants trustworthy sales or support reports. The system must decide what one row means, how records connect and how changes affect history. For this topic: A Power BI semantic model defines Revenue as SUM(FactSales[amount]).

## Why It Matters

A semantic model defines business-friendly entities, relationships, calculations and access rules over underlying data so reports share consistent meaning. A wrong grain, key or aggregation rule can make a dashboard show incorrect business totals even when the SQL runs successfully.

## How It Works Internally

1. **Define the business process and grain.** Identify exactly what each row represents.
2. **Choose the model or component.** A semantic model defines business-friendly entities, relationships, calculations and access rules over underlying data so reports share consistent meaning.
3. **Load and connect data.** Use stable keys, validated dimensions and the correct history rules.
4. **Verify analytical results.** Check row counts, join cardinality, aggregates and effective-date boundaries.

## Comparison Table

| Layer | Purpose |
| --- | --- |
| Warehouse | Physical tables |
| Semantic model | Relationships and measures |
| Report | Visual consumption |

## Visual Explanation

This diagram shows how **What is a semantic model?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  G[("gold tables")] --> SM["semantic model<br/>relationships, measures, RLS"]
  SM --> R1["sales report"]
  SM --> R2["finance dashboard"]
  SM --> R3["Excel analyze"]
```

## Real-World Example

A Power BI semantic model defines Revenue as SUM(FactSales[amount]).

## SQL Syntax and Worked Example

**Dialect:** SQLite, using the same small FactSales, DimCustomer, DimProduct and DimDate sample tables. This query demonstrates a related modeling or analytical operation, not the complete design or deployment of a cloud platform.

```sql
SELECT SUM(net_amount) AS revenue FROM FactSales;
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

### Q: What is a semantic model?
> level: Basic | type: Definition

A semantic model defines business-friendly entities, relationships, calculations and access rules over underlying data so reports share consistent meaning.

### Q: Give a warehouse design example.
> level: Intermediate | type: Scenario-based

A Power BI semantic model defines Revenue as SUM(FactSales[amount]).

### Q: What would you validate before production?
> level: Advanced | type: Troubleshooting

Check grain, referential integrity, history handling, duplicate keys and metric reconciliation against source data.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is a semantic model?</summary>

**Answer:** A semantic model defines business-friendly entities, relationships, calculations and access rules over underlying data so reports share consistent meaning. **Example:** A Power BI semantic model defines Revenue as SUM(FactSales[amount]).

</details>

## Practice

1. Explain the definition without reading it.
2. Identify the fact grain, keys or historical rule relevant to the example.
3. Describe a query or check that would detect an incorrect business total.

## Summary

- A semantic model defines business-friendly entities, relationships, calculations and access rules over underlying data so reports share consistent meaning.
- A Power BI semantic model defines Revenue as SUM(FactSales[amount]).
