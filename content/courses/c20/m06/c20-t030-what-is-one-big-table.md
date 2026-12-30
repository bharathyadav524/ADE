---
id: c20-t030
title: "What is One Big Table?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [data-warehouse, dimensional-modeling, what-is-one-big-table]
objectives:
  - Explain the concept in a short technical interview answer.
  - Apply the model to a realistic business dataset.
prerequisites: [c20-t029]
related: [c20-t031]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific interactive textbook draft.
---

## Interview Question

**What is One Big Table?**

## Short Interview Definition

One Big Table is a wide denormalized analytical table combining many attributes and measures to simplify selected queries, trading storage and maintenance costs for fewer joins.

## Technical Definition

One Big Table is a wide denormalized analytical table combining many attributes and measures to simplify selected queries, trading storage and maintenance costs for fewer joins.

## Detailed Textbook Explanation

One Big Table is a wide denormalized analytical table combining many attributes and measures to simplify selected queries, trading storage and maintenance costs for fewer joins.

**Practical context:** A dashboard reads sales amount, customer city and product category from one table.

## Simple Explanation

Think of a company that wants trustworthy sales or support reports. The system must decide what one row means, how records connect and how changes affect history. For this topic: A dashboard reads sales amount, customer city and product category from one table.

## Why It Matters

One Big Table is a wide denormalized analytical table combining many attributes and measures to simplify selected queries, trading storage and maintenance costs for fewer joins. A wrong grain, key or aggregation rule can make a dashboard show incorrect business totals even when the SQL runs successfully.

## How It Works Internally

1. **Define the business process and grain.** Identify exactly what each row represents.
2. **Choose the model or component.** One Big Table is a wide denormalized analytical table combining many attributes and measures to simplify selected queries, trading storage and maintenance costs for fewer joins.
3. **Load and connect data.** Use stable keys, validated dimensions and the correct history rules.
4. **Verify analytical results.** Check row counts, join cardinality, aggregates and effective-date boundaries.

## Comparison Table

| Model | Strength | Trade-off |
| --- | --- | --- |
| One Big Table | Simple dashboard query | Duplication / update cost |
| Star | Reusable conformed dimensions | Requires joins |
| Data Vault | Auditable integration history | Complexity |

## Visual Explanation

Concept map for **What is One Big Table?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Data Warehousing & Data Modeling<br/>module: Modern Modeling Approaches"] --> T(["What is One Big Table?"])
  T --> D["What it is<br/>One Big Table is a wide<br/>denormalized analytical table<br/>combining many attributes and<br/>measures to simplify selected ..."]
  T --> W["Why it matters<br/>One Big Table is a wide<br/>denormalized analytical table<br/>combining many attributes and<br/>measures to ..."]
  D --> E["Real example<br/>A dashboard reads sales amount,<br/>customer city and product category<br/>from one table."]
  D --> M["Watch out<br/>Joining fact tables directly at<br/>different grains and accidentally<br/>multiplying measures."]
```

## Real-World Example

A dashboard reads sales amount, customer city and product category from one table.

## Common Mistakes

- Joining fact tables directly at different grains and accidentally multiplying measures.
- Summing semi-additive balances across dates or averaging ratios without appropriate weighting.
- Using current dimension attributes to describe historical events when Type 2 history is required.

## Troubleshooting

If a report total is wrong, first check the declared fact grain, unique keys, fact-to-dimension relationships, missing dimension members and filters. Recalculate a small sample manually before changing the model or DAX measures.

## Interview Questions

### Q: What is One Big Table?
> level: Basic | type: Definition

One Big Table is a wide denormalized analytical table combining many attributes and measures to simplify selected queries, trading storage and maintenance costs for fewer joins.

### Q: Give a warehouse design example.
> level: Intermediate | type: Scenario-based

A dashboard reads sales amount, customer city and product category from one table.

### Q: What would you validate before production?
> level: Advanced | type: Troubleshooting

Check grain, referential integrity, history handling, duplicate keys and metric reconciliation against source data.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is one big table?</summary>

**Answer:** One Big Table is a wide denormalized analytical table combining many attributes and measures to simplify selected queries, trading storage and maintenance costs for fewer joins. **Example:** A dashboard reads sales amount, customer city and product category from one table.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify the fact grain, keys or historical rule relevant to the example.
3. Describe a query or check that would detect an incorrect business total.

## Summary

- One Big Table is a wide denormalized analytical table combining many attributes and measures to simplify selected queries, trading storage and maintenance costs for fewer joins.
- A dashboard reads sales amount, customer city and product category from one table.
