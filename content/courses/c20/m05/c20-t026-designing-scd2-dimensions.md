---
id: c20-t026
title: "Designing SCD2 dimensions"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [data-warehouse, dimensional-modeling, designing-scd2-dimensions]
objectives:
  - Explain the concept in a short technical interview answer.
  - Apply the model to a realistic business dataset.
prerequisites: [c20-t025]
related: [c20-t027]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific interactive textbook draft.
---

## Interview Question

**Designing SCD2 dimensions**

## Short Interview Definition

An SCD Type 2 dimension inserts a new surrogate-key row when tracked attributes change and closes the previous row, preserving time-valid history.

## Technical Definition

An SCD Type 2 dimension inserts a new surrogate-key row when tracked attributes change and closes the previous row, preserving time-valid history.

## Detailed Textbook Explanation

An SCD Type 2 dimension inserts a new surrogate-key row when tracked attributes change and closes the previous row, preserving time-valid history.

**Practical context:** C101 changes city from Hyderabad to Bengaluru, creating a second version row.

## Simple Explanation

Think of a company that wants trustworthy sales or support reports. The system must decide what one row means, how records connect and how changes affect history. For this topic: C101 changes city from Hyderabad to Bengaluru, creating a second version row.

## Why It Matters

An SCD Type 2 dimension inserts a new surrogate-key row when tracked attributes change and closes the previous row, preserving time-valid history. A wrong grain, key or aggregation rule can make a dashboard show incorrect business totals even when the SQL runs successfully.

## How It Works Internally

1. **Define the business process and grain.** Identify exactly what each row represents.
2. **Choose the model or component.** An SCD Type 2 dimension inserts a new surrogate-key row when tracked attributes change and closes the previous row, preserving time-valid history.
3. **Load and connect data.** Use stable keys, validated dimensions and the correct history rules.
4. **Verify analytical results.** Check row counts, join cardinality, aggregates and effective-date boundaries.

## Visual Explanation

This diagram shows how **Designing SCD2 dimensions** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  OLD["customer 42 | city Pune | valid 2024-01-01 to 9999-12-31 | current Y"] -->|"city changes to Hyderabad"| CL["close old row<br/>valid_to = 2026-05-01, current N"]
  CL --> NEW["insert new row<br/>customer 42 | Hyderabad | 2026-05-01 to 9999-12-31 | current Y"]
  NOTE["SCD1 = overwrite (no history)<br/>SCD2 = new row per change (full history)"] -.-> NEW
```

## Real-World Example

C101 changes city from Hyderabad to Bengaluru, creating a second version row.

## SQL Syntax and Worked Example

**Dialect:** SQLite, using the same small FactSales, DimCustomer, DimProduct and DimDate sample tables. This query demonstrates a related modeling or analytical operation, not the complete design or deployment of a cloud platform.

```sql
SELECT customer_key,city,valid_from,valid_to FROM DimCustomer WHERE business_key="C101" ORDER BY valid_from;
```

## Verified Output

```text
11 | Hyderabad | 2026-01-01 | 2026-12-09
12 | Bengaluru | 2026-12-09 | NULL
```

The query was executed against the sample tables.

## SCD2 Design Rule

Use a half-open validity interval: `valid_from <= event_time < valid_to`, treating a missing `valid_to` as open-ended. Every business key must have at most one active version at any point in time. An update must expire the old version and insert the new version in one transaction.

## Common Mistakes

- Joining fact tables directly at different grains and accidentally multiplying measures.
- Summing semi-additive balances across dates or averaging ratios without appropriate weighting.
- Using current dimension attributes to describe historical events when Type 2 history is required.

## Troubleshooting

If a report total is wrong, first check the declared fact grain, unique keys, fact-to-dimension relationships, missing dimension members and filters. Recalculate a small sample manually before changing the model or DAX measures.

## Interview Questions

### Q: Designing SCD2 dimensions
> level: Basic | type: Definition

An SCD Type 2 dimension inserts a new surrogate-key row when tracked attributes change and closes the previous row, preserving time-valid history.

### Q: Give a warehouse design example.
> level: Intermediate | type: Scenario-based

C101 changes city from Hyderabad to Bengaluru, creating a second version row.

### Q: What would you validate before production?
> level: Advanced | type: Troubleshooting

Check grain, referential integrity, history handling, duplicate keys and metric reconciliation against source data.

## Check Your Understanding

<details>
<summary>What is the main idea behind designing scd2 dimensions?</summary>

**Answer:** An SCD Type 2 dimension inserts a new surrogate-key row when tracked attributes change and closes the previous row, preserving time-valid history. **Example:** C101 changes city from Hyderabad to Bengaluru, creating a second version row.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify the fact grain, keys or historical rule relevant to the example.
3. Describe a query or check that would detect an incorrect business total.

## Summary

- An SCD Type 2 dimension inserts a new surrogate-key row when tracked attributes change and closes the previous row, preserving time-valid history.
- C101 changes city from Hyderabad to Bengaluru, creating a second version row.
