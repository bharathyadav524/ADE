---
id: c20-t022
title: "What is a degenerate dimension?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [data-warehouse, dimensional-modeling, what-is-a-degenerate-dimension]
objectives:
  - Explain the concept in a short technical interview answer.
  - Apply the model to a realistic business dataset.
prerequisites: [c20-t021]
related: [c20-t023]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific interactive textbook draft.
---

## Interview Question

**What is a degenerate dimension?**

## Short Interview Definition

A degenerate dimension is a business identifier stored directly in a fact table without a separate descriptive dimension table.

## Technical Definition

A degenerate dimension is a business identifier stored directly in a fact table without a separate descriptive dimension table.

## Detailed Textbook Explanation

A degenerate dimension is a business identifier stored directly in a fact table without a separate descriptive dimension table.

**Practical context:** OrderNumber is stored in FactSales for drill-through to the source transaction.

## Simple Explanation

Think of a company that wants trustworthy sales or support reports. The system must decide what one row means, how records connect and how changes affect history. For this topic: OrderNumber is stored in FactSales for drill-through to the source transaction.

## Why It Matters

A degenerate dimension is a business identifier stored directly in a fact table without a separate descriptive dimension table. A wrong grain, key or aggregation rule can make a dashboard show incorrect business totals even when the SQL runs successfully.

## How It Works Internally

1. **Define the business process and grain.** Identify exactly what each row represents.
2. **Choose the model or component.** A degenerate dimension is a business identifier stored directly in a fact table without a separate descriptive dimension table.
3. **Load and connect data.** Use stable keys, validated dimensions and the correct history rules.
4. **Verify analytical results.** Check row counts, join cardinality, aggregates and effective-date boundaries.

## Visual Explanation

Concept map for **What is a degenerate dimension?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Data Warehousing & Data Modeling<br/>module: Dimensions"] --> T(["What is a degenerate<br/>dimension?"])
  T --> D["What it is<br/>A degenerate dimension is a<br/>business identifier stored<br/>directly in a fact table without a<br/>separate descriptive ..."]
  T --> W["Why it matters<br/>A degenerate dimension is a<br/>business identifier stored<br/>directly in a fact table without a<br/>separate ..."]
  D --> E["Real example<br/>OrderNumber is stored in FactSales<br/>for drill-through to the source<br/>transaction."]
  D --> M["Watch out<br/>Joining fact tables directly at<br/>different grains and accidentally<br/>multiplying measures."]
```

## Real-World Example

OrderNumber is stored in FactSales for drill-through to the source transaction.

## SQL Syntax and Worked Example

**Dialect:** SQLite, using the same small FactSales, DimCustomer, DimProduct and DimDate sample tables. This query demonstrates a related modeling or analytical operation, not the complete design or deployment of a cloud platform.

```sql
SELECT order_line_id FROM FactSales ORDER BY order_line_id;
```

## Verified Output

```text
101
102
103
```

The query was executed against the sample tables.

## Common Mistakes

- Joining fact tables directly at different grains and accidentally multiplying measures.
- Summing semi-additive balances across dates or averaging ratios without appropriate weighting.
- Using current dimension attributes to describe historical events when Type 2 history is required.

## Troubleshooting

If a report total is wrong, first check the declared fact grain, unique keys, fact-to-dimension relationships, missing dimension members and filters. Recalculate a small sample manually before changing the model or DAX measures.

## Interview Questions

### Q: What is a degenerate dimension?
> level: Basic | type: Definition

A degenerate dimension is a business identifier stored directly in a fact table without a separate descriptive dimension table.

### Q: Give a warehouse design example.
> level: Intermediate | type: Scenario-based

OrderNumber is stored in FactSales for drill-through to the source transaction.

### Q: What would you validate before production?
> level: Advanced | type: Troubleshooting

Check grain, referential integrity, history handling, duplicate keys and metric reconciliation against source data.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is a degenerate dimension?</summary>

**Answer:** A degenerate dimension is a business identifier stored directly in a fact table without a separate descriptive dimension table. **Example:** OrderNumber is stored in FactSales for drill-through to the source transaction.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify the fact grain, keys or historical rule relevant to the example.
3. Describe a query or check that would detect an incorrect business total.

## Summary

- A degenerate dimension is a business identifier stored directly in a fact table without a separate descriptive dimension table.
- OrderNumber is stored in FactSales for drill-through to the source transaction.
