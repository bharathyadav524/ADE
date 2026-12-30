---
id: c20-t016
title: "What are accumulating snapshot facts?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [data-warehouse, dimensional-modeling, what-are-accumulating-snapshot-facts]
objectives:
  - Explain the concept in a short technical interview answer.
  - Apply the model to a realistic business dataset.
prerequisites: [c20-t015]
related: [c20-t017]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific interactive textbook draft.
---

## Interview Question

**What are accumulating snapshot facts?**

## Short Interview Definition

An accumulating snapshot fact table tracks milestones of a process in one row that is updated as the process advances.

## Technical Definition

An accumulating snapshot fact table tracks milestones of a process in one row that is updated as the process advances.

## Detailed Textbook Explanation

An accumulating snapshot fact table tracks milestones of a process in one row that is updated as the process advances.

**Practical context:** An order fulfillment row stores ordered, packed, shipped and delivered dates.

## Simple Explanation

Think of a company that wants trustworthy sales or support reports. The system must decide what one row means, how records connect and how changes affect history. For this topic: An order fulfillment row stores ordered, packed, shipped and delivered dates.

## Why It Matters

An accumulating snapshot fact table tracks milestones of a process in one row that is updated as the process advances. A wrong grain, key or aggregation rule can make a dashboard show incorrect business totals even when the SQL runs successfully.

## How It Works Internally

1. **Define the business process and grain.** Identify exactly what each row represents.
2. **Choose the model or component.** An accumulating snapshot fact table tracks milestones of a process in one row that is updated as the process advances.
3. **Load and connect data.** Use stable keys, validated dimensions and the correct history rules.
4. **Verify analytical results.** Check row counts, join cardinality, aggregates and effective-date boundaries.

## Visual Explanation

Concept map for **What are accumulating snapshot facts?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Data Warehousing & Data Modeling<br/>module: Facts"] --> T(["What are accumulating<br/>snapshot facts?"])
  T --> D["What it is<br/>An accumulating snapshot fact<br/>table tracks milestones of a<br/>process in one row that is updated<br/>as the process advances."]
  T --> W["Why it matters<br/>An accumulating snapshot fact<br/>table tracks milestones of a<br/>process in one row that is updated<br/>as ..."]
  D --> E["Real example<br/>An order fulfillment row stores<br/>ordered, packed, shipped and<br/>delivered dates."]
  D --> M["Watch out<br/>Joining fact tables directly at<br/>different grains and accidentally<br/>multiplying measures."]
```

## Real-World Example

An order fulfillment row stores ordered, packed, shipped and delivered dates.

## SQL Syntax and Worked Example

**Dialect:** SQLite, using the same small FactSales, DimCustomer, DimProduct and DimDate sample tables. This query demonstrates a related modeling or analytical operation, not the complete design or deployment of a cloud platform.

```sql
SELECT order_line_id,date_key FROM FactSales ORDER BY order_line_id;
```

## Verified Output

```text
101 | 20261208
102 | 20261209
103 | 20261209
```

The query was executed against the sample tables.

## Common Mistakes

- Joining fact tables directly at different grains and accidentally multiplying measures.
- Summing semi-additive balances across dates or averaging ratios without appropriate weighting.
- Using current dimension attributes to describe historical events when Type 2 history is required.

## Troubleshooting

If a report total is wrong, first check the declared fact grain, unique keys, fact-to-dimension relationships, missing dimension members and filters. Recalculate a small sample manually before changing the model or DAX measures.

## Interview Questions

### Q: What are accumulating snapshot facts?
> level: Basic | type: Definition

An accumulating snapshot fact table tracks milestones of a process in one row that is updated as the process advances.

### Q: Give a warehouse design example.
> level: Intermediate | type: Scenario-based

An order fulfillment row stores ordered, packed, shipped and delivered dates.

### Q: What would you validate before production?
> level: Advanced | type: Troubleshooting

Check grain, referential integrity, history handling, duplicate keys and metric reconciliation against source data.

## Check Your Understanding

<details>
<summary>What is the main idea behind what are accumulating snapshot facts?</summary>

**Answer:** An accumulating snapshot fact table tracks milestones of a process in one row that is updated as the process advances. **Example:** An order fulfillment row stores ordered, packed, shipped and delivered dates.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify the fact grain, keys or historical rule relevant to the example.
3. Describe a query or check that would detect an incorrect business total.

## Summary

- An accumulating snapshot fact table tracks milestones of a process in one row that is updated as the process advances.
- An order fulfillment row stores ordered, packed, shipped and delivered dates.
