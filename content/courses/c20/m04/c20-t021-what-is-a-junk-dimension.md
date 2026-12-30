---
id: c20-t021
title: "What is a junk dimension?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [data-warehouse, dimensional-modeling, what-is-a-junk-dimension]
objectives:
  - Explain the concept in a short technical interview answer.
  - Apply the model to a realistic business dataset.
prerequisites: [c20-t020]
related: [c20-t022]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific interactive textbook draft.
---

## Interview Question

**What is a junk dimension?**

## Short Interview Definition

A junk dimension combines low-cardinality flags and indicators into one dimension to avoid many small independent dimensions.

## Technical Definition

A junk dimension combines low-cardinality flags and indicators into one dimension to avoid many small independent dimensions.

## Detailed Textbook Explanation

A junk dimension combines low-cardinality flags and indicators into one dimension to avoid many small independent dimensions.

**Practical context:** A single dimension holds is_gift, sales_channel and promotion_flag combinations.

## Simple Explanation

Think of a company that wants trustworthy sales or support reports. The system must decide what one row means, how records connect and how changes affect history. For this topic: A single dimension holds is_gift, sales_channel and promotion_flag combinations.

## Why It Matters

A junk dimension combines low-cardinality flags and indicators into one dimension to avoid many small independent dimensions. A wrong grain, key or aggregation rule can make a dashboard show incorrect business totals even when the SQL runs successfully.

## How It Works Internally

1. **Define the business process and grain.** Identify exactly what each row represents.
2. **Choose the model or component.** A junk dimension combines low-cardinality flags and indicators into one dimension to avoid many small independent dimensions.
3. **Load and connect data.** Use stable keys, validated dimensions and the correct history rules.
4. **Verify analytical results.** Check row counts, join cardinality, aggregates and effective-date boundaries.

## Visual Explanation

Concept map for **What is a junk dimension?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Data Warehousing & Data Modeling<br/>module: Dimensions"] --> T(["What is a junk dimension?"])
  T --> D["What it is<br/>A junk dimension combines<br/>low-cardinality flags and<br/>indicators into one dimension to<br/>avoid many small independent ..."]
  T --> W["Why it matters<br/>A junk dimension combines<br/>low-cardinality flags and<br/>indicators into one dimension to<br/>avoid many ..."]
  D --> E["Real example<br/>A single dimension holds is_gift,<br/>sales_channel and promotion_flag<br/>combinations."]
  D --> M["Watch out<br/>Joining fact tables directly at<br/>different grains and accidentally<br/>multiplying measures."]
```

## Real-World Example

A single dimension holds is_gift, sales_channel and promotion_flag combinations.

## Common Mistakes

- Joining fact tables directly at different grains and accidentally multiplying measures.
- Summing semi-additive balances across dates or averaging ratios without appropriate weighting.
- Using current dimension attributes to describe historical events when Type 2 history is required.

## Troubleshooting

If a report total is wrong, first check the declared fact grain, unique keys, fact-to-dimension relationships, missing dimension members and filters. Recalculate a small sample manually before changing the model or DAX measures.

## Interview Questions

### Q: What is a junk dimension?
> level: Basic | type: Definition

A junk dimension combines low-cardinality flags and indicators into one dimension to avoid many small independent dimensions.

### Q: Give a warehouse design example.
> level: Intermediate | type: Scenario-based

A single dimension holds is_gift, sales_channel and promotion_flag combinations.

### Q: What would you validate before production?
> level: Advanced | type: Troubleshooting

Check grain, referential integrity, history handling, duplicate keys and metric reconciliation against source data.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is a junk dimension?</summary>

**Answer:** A junk dimension combines low-cardinality flags and indicators into one dimension to avoid many small independent dimensions. **Example:** A single dimension holds is_gift, sales_channel and promotion_flag combinations.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify the fact grain, keys or historical rule relevant to the example.
3. Describe a query or check that would detect an incorrect business total.

## Summary

- A junk dimension combines low-cardinality flags and indicators into one dimension to avoid many small independent dimensions.
- A single dimension holds is_gift, sales_channel and promotion_flag combinations.
