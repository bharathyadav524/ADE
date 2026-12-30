---
id: c20-t023
title: "What is a date dimension?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [data-warehouse, dimensional-modeling, what-is-a-date-dimension]
objectives:
  - Explain the concept in a short technical interview answer.
  - Apply the model to a realistic business dataset.
prerequisites: [c20-t022]
related: [c20-t024]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific interactive textbook draft.
---

## Interview Question

**What is a date dimension?**

## Short Interview Definition

A date dimension is a prepopulated table of calendar attributes such as day, month, quarter, fiscal period and weekday for consistent reporting.

## Technical Definition

A date dimension is a prepopulated table of calendar attributes such as day, month, quarter, fiscal period and weekday for consistent reporting.

## Detailed Textbook Explanation

A date dimension is a prepopulated table of calendar attributes such as day, month, quarter, fiscal period and weekday for consistent reporting.

**Practical context:** Join date_key=20261209 to DimDate to group sales by fiscal month.

## Simple Explanation

Think of a company that wants trustworthy sales or support reports. The system must decide what one row means, how records connect and how changes affect history. For this topic: Join date_key=20261209 to DimDate to group sales by fiscal month.

## Why It Matters

A date dimension is a prepopulated table of calendar attributes such as day, month, quarter, fiscal period and weekday for consistent reporting. A wrong grain, key or aggregation rule can make a dashboard show incorrect business totals even when the SQL runs successfully.

## How It Works Internally

1. **Define the business process and grain.** Identify exactly what each row represents.
2. **Choose the model or component.** A date dimension is a prepopulated table of calendar attributes such as day, month, quarter, fiscal period and weekday for consistent reporting.
3. **Load and connect data.** Use stable keys, validated dimensions and the correct history rules.
4. **Verify analytical results.** Check row counts, join cardinality, aggregates and effective-date boundaries.

## Visual Explanation

Concept map for **What is a date dimension?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Data Warehousing & Data Modeling<br/>module: Dimensions"] --> T(["What is a date dimension?"])
  T --> D["What it is<br/>A date dimension is a prepopulated<br/>table of calendar attributes such<br/>as day, month, quarter, fiscal<br/>period and weekday ..."]
  T --> W["Why it matters<br/>A date dimension is a prepopulated<br/>table of calendar attributes such<br/>as day, month, quarter, fiscal ..."]
  D --> E["Real example<br/>Join date_key=20261209 to DimDate<br/>to group sales by fiscal month."]
  D --> M["Watch out<br/>Joining fact tables directly at<br/>different grains and accidentally<br/>multiplying measures."]
```

## Real-World Example

Join date_key=20261209 to DimDate to group sales by fiscal month.

## SQL Syntax and Worked Example

**Dialect:** SQLite, using the same small FactSales, DimCustomer, DimProduct and DimDate sample tables. This query demonstrates a related modeling or analytical operation, not the complete design or deployment of a cloud platform.

```sql
SELECT date_key,month FROM DimDate ORDER BY date_key;
```

## Verified Output

```text
20261208 | 12
20261209 | 12
```

The query was executed against the sample tables.

## Common Mistakes

- Joining fact tables directly at different grains and accidentally multiplying measures.
- Summing semi-additive balances across dates or averaging ratios without appropriate weighting.
- Using current dimension attributes to describe historical events when Type 2 history is required.

## Troubleshooting

If a report total is wrong, first check the declared fact grain, unique keys, fact-to-dimension relationships, missing dimension members and filters. Recalculate a small sample manually before changing the model or DAX measures.

## Interview Questions

### Q: What is a date dimension?
> level: Basic | type: Definition

A date dimension is a prepopulated table of calendar attributes such as day, month, quarter, fiscal period and weekday for consistent reporting.

### Q: Give a warehouse design example.
> level: Intermediate | type: Scenario-based

Join date_key=20261209 to DimDate to group sales by fiscal month.

### Q: What would you validate before production?
> level: Advanced | type: Troubleshooting

Check grain, referential integrity, history handling, duplicate keys and metric reconciliation against source data.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is a date dimension?</summary>

**Answer:** A date dimension is a prepopulated table of calendar attributes such as day, month, quarter, fiscal period and weekday for consistent reporting. **Example:** Join date_key=20261209 to DimDate to group sales by fiscal month.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify the fact grain, keys or historical rule relevant to the example.
3. Describe a query or check that would detect an incorrect business total.

## Summary

- A date dimension is a prepopulated table of calendar attributes such as day, month, quarter, fiscal period and weekday for consistent reporting.
- Join date_key=20261209 to DimDate to group sales by fiscal month.
