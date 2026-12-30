---
id: c20-t014
title: "What are transactional facts?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [data-warehouse, dimensional-modeling, what-are-transactional-facts]
objectives:
  - Explain the concept in a short technical interview answer.
  - Apply the model to a realistic business dataset.
prerequisites: [c20-t013]
related: [c20-t015]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific interactive textbook draft.
---

## Interview Question

**What are transactional facts?**

## Short Interview Definition

A transactional fact table records individual business events at their occurrence grain, such as one order line or payment.

## Technical Definition

A transactional fact table records individual business events at their occurrence grain, such as one order line or payment.

## Detailed Textbook Explanation

A transactional fact table records individual business events at their occurrence grain, such as one order line or payment.

**Practical context:** Each sale line is inserted as a new fact row with quantity and amount.

## Simple Explanation

Think of a company that wants trustworthy sales or support reports. The system must decide what one row means, how records connect and how changes affect history. For this topic: Each sale line is inserted as a new fact row with quantity and amount.

## Why It Matters

A transactional fact table records individual business events at their occurrence grain, such as one order line or payment. A wrong grain, key or aggregation rule can make a dashboard show incorrect business totals even when the SQL runs successfully.

## How It Works Internally

1. **Define the business process and grain.** Identify exactly what each row represents.
2. **Choose the model or component.** A transactional fact table records individual business events at their occurrence grain, such as one order line or payment.
3. **Load and connect data.** Use stable keys, validated dimensions and the correct history rules.
4. **Verify analytical results.** Check row counts, join cardinality, aggregates and effective-date boundaries.

## Visual Explanation

Concept map for **What are transactional facts?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Data Warehousing & Data Modeling<br/>module: Facts"] --> T(["What are transactional<br/>facts?"])
  T --> D["What it is<br/>A transactional fact table records<br/>individual business events at<br/>their occurrence grain, such as<br/>one order line or ..."]
  T --> W["Why it matters<br/>A transactional fact table records<br/>individual business events at<br/>their occurrence grain, such as<br/>..."]
  D --> E["Real example<br/>Each sale line is inserted as a<br/>new fact row with quantity and<br/>amount."]
  D --> M["Watch out<br/>Joining fact tables directly at<br/>different grains and accidentally<br/>multiplying measures."]
```

## Real-World Example

Each sale line is inserted as a new fact row with quantity and amount.

## SQL Syntax and Worked Example

**Dialect:** SQLite, using the same small FactSales, DimCustomer, DimProduct and DimDate sample tables. This query demonstrates a related modeling or analytical operation, not the complete design or deployment of a cloud platform.

```sql
SELECT order_line_id,quantity,net_amount FROM FactSales ORDER BY order_line_id;
```

## Verified Output

```text
101 | 1 | 100
102 | 2 | 200
103 | 1 | 150
```

The query was executed against the sample tables.

## Common Mistakes

- Joining fact tables directly at different grains and accidentally multiplying measures.
- Summing semi-additive balances across dates or averaging ratios without appropriate weighting.
- Using current dimension attributes to describe historical events when Type 2 history is required.

## Troubleshooting

If a report total is wrong, first check the declared fact grain, unique keys, fact-to-dimension relationships, missing dimension members and filters. Recalculate a small sample manually before changing the model or DAX measures.

## Interview Questions

### Q: What are transactional facts?
> level: Basic | type: Definition

A transactional fact table records individual business events at their occurrence grain, such as one order line or payment.

### Q: Give a warehouse design example.
> level: Intermediate | type: Scenario-based

Each sale line is inserted as a new fact row with quantity and amount.

### Q: What would you validate before production?
> level: Advanced | type: Troubleshooting

Check grain, referential integrity, history handling, duplicate keys and metric reconciliation against source data.

## Check Your Understanding

<details>
<summary>What is the main idea behind what are transactional facts?</summary>

**Answer:** A transactional fact table records individual business events at their occurrence grain, such as one order line or payment. **Example:** Each sale line is inserted as a new fact row with quantity and amount.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify the fact grain, keys or historical rule relevant to the example.
3. Describe a query or check that would detect an incorrect business total.

## Summary

- A transactional fact table records individual business events at their occurrence grain, such as one order line or payment.
- Each sale line is inserted as a new fact row with quantity and amount.
