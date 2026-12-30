---
id: c20-t005
title: "What is a data mart?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [data-warehouse, dimensional-modeling, what-is-a-data-mart]
objectives:
  - Explain the concept in a short technical interview answer.
  - Apply the model to a realistic business dataset.
prerequisites: [c20-t004]
related: [c20-t006]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific interactive textbook draft.
---

## Interview Question

**What is a data mart?**

## Short Interview Definition

A data mart is a subject-oriented subset of analytical data designed for a particular department or business domain, often derived from shared warehouse models.

## Technical Definition

A data mart is a subject-oriented subset of analytical data designed for a particular department or business domain, often derived from shared warehouse models.

## Detailed Textbook Explanation

A data mart is a subject-oriented subset of analytical data designed for a particular department or business domain, often derived from shared warehouse models.

**Practical context:** A finance mart exposes revenue, expenses and fiscal periods without unrelated operational tables.

## Simple Explanation

Think of a company that wants trustworthy sales or support reports. The system must decide what one row means, how records connect and how changes affect history. For this topic: A finance mart exposes revenue, expenses and fiscal periods without unrelated operational tables.

## Why It Matters

A data mart is a subject-oriented subset of analytical data designed for a particular department or business domain, often derived from shared warehouse models. A wrong grain, key or aggregation rule can make a dashboard show incorrect business totals even when the SQL runs successfully.

## How It Works Internally

1. **Define the business process and grain.** Identify exactly what each row represents.
2. **Choose the model or component.** A data mart is a subject-oriented subset of analytical data designed for a particular department or business domain, often derived from shared warehouse models.
3. **Load and connect data.** Use stable keys, validated dimensions and the correct history rules.
4. **Verify analytical results.** Check row counts, join cardinality, aggregates and effective-date boundaries.

## Visual Explanation

Concept map for **What is a data mart?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Data Warehousing & Data Modeling<br/>module: Data Warehouse Fundamentals"] --> T(["What is a data mart?"])
  T --> D["What it is<br/>A data mart is a subject-oriented<br/>subset of analytical data designed<br/>for a particular department or<br/>business domain ..."]
  T --> W["Why it matters<br/>A data mart is a subject-oriented<br/>subset of analytical data designed<br/>for a particular department or ..."]
  D --> E["Real example<br/>A finance mart exposes revenue,<br/>expenses and fiscal periods<br/>without unrelated operational<br/>tables."]
  D --> M["Watch out<br/>Joining fact tables directly at<br/>different grains and accidentally<br/>multiplying measures."]
```

## Real-World Example

A finance mart exposes revenue, expenses and fiscal periods without unrelated operational tables.

## SQL Syntax and Worked Example

**Dialect:** SQLite, using the same small FactSales, DimCustomer, DimProduct and DimDate sample tables. This query demonstrates a related modeling or analytical operation, not the complete design or deployment of a cloud platform.

```sql
SELECT product_key,SUM(net_amount) FROM FactSales GROUP BY product_key ORDER BY product_key;
```

## Verified Output

```text
1 | 250
2 | 200
```

The query was executed against the sample tables.

## Common Mistakes

- Joining fact tables directly at different grains and accidentally multiplying measures.
- Summing semi-additive balances across dates or averaging ratios without appropriate weighting.
- Using current dimension attributes to describe historical events when Type 2 history is required.

## Troubleshooting

If a report total is wrong, first check the declared fact grain, unique keys, fact-to-dimension relationships, missing dimension members and filters. Recalculate a small sample manually before changing the model or DAX measures.

## Interview Questions

### Q: What is a data mart?
> level: Basic | type: Definition

A data mart is a subject-oriented subset of analytical data designed for a particular department or business domain, often derived from shared warehouse models.

### Q: Give a warehouse design example.
> level: Intermediate | type: Scenario-based

A finance mart exposes revenue, expenses and fiscal periods without unrelated operational tables.

### Q: What would you validate before production?
> level: Advanced | type: Troubleshooting

Check grain, referential integrity, history handling, duplicate keys and metric reconciliation against source data.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is a data mart?</summary>

**Answer:** A data mart is a subject-oriented subset of analytical data designed for a particular department or business domain, often derived from shared warehouse models. **Example:** A finance mart exposes revenue, expenses and fiscal periods without unrelated operational tables.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify the fact grain, keys or historical rule relevant to the example.
3. Describe a query or check that would detect an incorrect business total.

## Summary

- A data mart is a subject-oriented subset of analytical data designed for a particular department or business domain, often derived from shared warehouse models.
- A finance mart exposes revenue, expenses and fiscal periods without unrelated operational tables.
