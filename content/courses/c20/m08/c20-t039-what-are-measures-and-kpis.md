---
id: c20-t039
title: "What are measures and KPIs?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [data-warehouse, dimensional-modeling, what-are-measures-and-kpis]
objectives:
  - Explain the concept in a short technical interview answer.
  - Apply the model to a realistic business dataset.
prerequisites: [c20-t038]
related: [c20-t040]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific interactive textbook draft.
---

## Interview Question

**What are measures and KPIs?**

## Short Interview Definition

A measure is a context-dependent calculation; a KPI compares a defined metric against a target or threshold for performance monitoring.

## Technical Definition

A measure is a context-dependent calculation; a KPI compares a defined metric against a target or threshold for performance monitoring.

## Detailed Textbook Explanation

A measure is a context-dependent calculation; a KPI compares a defined metric against a target or threshold for performance monitoring.

**Practical context:** Revenue measure is 120,000 and the monthly KPI target is 100,000.

## Simple Explanation

Think of a company that wants trustworthy sales or support reports. The system must decide what one row means, how records connect and how changes affect history. For this topic: Revenue measure is 120,000 and the monthly KPI target is 100,000.

## Why It Matters

A measure is a context-dependent calculation; a KPI compares a defined metric against a target or threshold for performance monitoring. A wrong grain, key or aggregation rule can make a dashboard show incorrect business totals even when the SQL runs successfully.

## How It Works Internally

1. **Define the business process and grain.** Identify exactly what each row represents.
2. **Choose the model or component.** A measure is a context-dependent calculation; a KPI compares a defined metric against a target or threshold for performance monitoring.
3. **Load and connect data.** Use stable keys, validated dimensions and the correct history rules.
4. **Verify analytical results.** Check row counts, join cardinality, aggregates and effective-date boundaries.

## Comparison Table

| Term | Definition |
| --- | --- |
| Measure | Context-dependent calculation |
| KPI | Measure compared with target |

## Visual Explanation

This diagram shows how **What are measures and KPIs?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  G[("gold tables")] --> SM["semantic model<br/>relationships, measures, RLS"]
  SM --> R1["sales report"]
  SM --> R2["finance dashboard"]
  SM --> R3["Excel analyze"]
```

## Real-World Example

Revenue measure is 120,000 and the monthly KPI target is 100,000.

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

## Power BI / Fabric Syntax Reference

```dax
Revenue = SUM(FactSales[net_amount])
```

This is illustrative DAX syntax. It requires a semantic model with the stated table and column; it was not executed in Power BI.

## Common Mistakes

- Joining fact tables directly at different grains and accidentally multiplying measures.
- Summing semi-additive balances across dates or averaging ratios without appropriate weighting.
- Using current dimension attributes to describe historical events when Type 2 history is required.

## Troubleshooting

If a report total is wrong, first check the declared fact grain, unique keys, fact-to-dimension relationships, missing dimension members and filters. Recalculate a small sample manually before changing the model or DAX measures.

## Interview Questions

### Q: What are measures and KPIs?
> level: Basic | type: Definition

A measure is a context-dependent calculation; a KPI compares a defined metric against a target or threshold for performance monitoring.

### Q: Give a warehouse design example.
> level: Intermediate | type: Scenario-based

Revenue measure is 120,000 and the monthly KPI target is 100,000.

### Q: What would you validate before production?
> level: Advanced | type: Troubleshooting

Check grain, referential integrity, history handling, duplicate keys and metric reconciliation against source data.

## Check Your Understanding

<details>
<summary>What is the main idea behind what are measures and kpis?</summary>

**Answer:** A measure is a context-dependent calculation; a KPI compares a defined metric against a target or threshold for performance monitoring. **Example:** Revenue measure is 120,000 and the monthly KPI target is 100,000.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify the fact grain, keys or historical rule relevant to the example.
3. Describe a query or check that would detect an incorrect business total.

## Summary

- A measure is a context-dependent calculation; a KPI compares a defined metric against a target or threshold for performance monitoring.
- Revenue measure is 120,000 and the monthly KPI target is 100,000.
