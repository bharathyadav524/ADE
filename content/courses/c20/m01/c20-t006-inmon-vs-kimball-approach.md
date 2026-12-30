---
id: c20-t006
title: "Inmon vs Kimball approach"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [data-warehouse, dimensional-modeling, inmon-vs-kimball-approach]
objectives:
  - Explain the concept in a short technical interview answer.
  - Apply the model to a realistic business dataset.
prerequisites: [c20-t005]
related: [c20-t007]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific interactive textbook draft.
---

## Interview Question

**Inmon vs Kimball approach**

## Short Interview Definition

Inmon emphasizes an integrated enterprise warehouse, commonly normalized, before dependent marts; Kimball emphasizes dimensional marts with conformed dimensions built incrementally.

## Technical Definition

Inmon emphasizes an integrated enterprise warehouse, commonly normalized, before dependent marts; Kimball emphasizes dimensional marts with conformed dimensions built incrementally.

## Detailed Textbook Explanation

Inmon emphasizes an integrated enterprise warehouse, commonly normalized, before dependent marts; Kimball emphasizes dimensional marts with conformed dimensions built incrementally.

**Practical context:** An enterprise customer core can feed marts; alternatively conformed customer and date dimensions connect sales and support marts.

## Simple Explanation

Think of a company that wants trustworthy sales or support reports. The system must decide what one row means, how records connect and how changes affect history. For this topic: An enterprise customer core can feed marts; alternatively conformed customer and date dimensions connect sales and support marts.

## Why It Matters

Inmon emphasizes an integrated enterprise warehouse, commonly normalized, before dependent marts; Kimball emphasizes dimensional marts with conformed dimensions built incrementally. A wrong grain, key or aggregation rule can make a dashboard show incorrect business totals even when the SQL runs successfully.

## How It Works Internally

1. **Define the business process and grain.** Identify exactly what each row represents.
2. **Choose the model or component.** Inmon emphasizes an integrated enterprise warehouse, commonly normalized, before dependent marts; Kimball emphasizes dimensional marts with conformed dimensions built incrementally.
3. **Load and connect data.** Use stable keys, validated dimensions and the correct history rules.
4. **Verify analytical results.** Check row counts, join cardinality, aggregates and effective-date boundaries.

## Comparison Table

| Approach | Starting point | Trade-off |
| --- | --- | --- |
| Inmon | Enterprise integrated model | More upfront integration |
| Kimball | Conformed dimensional marts | Requires governance across marts |

## Visual Explanation

Concept map for **Inmon vs Kimball approach**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Data Warehousing & Data Modeling<br/>module: Data Warehouse Fundamentals"] --> T(["Inmon vs Kimball approach"])
  T --> A["Inmon"]
  T --> B["Kimball approach"]
  T --> D["What it is<br/>Inmon emphasizes an integrated<br/>enterprise warehouse, commonly<br/>normalized, before dependent<br/>marts, Kimball emphasizes ..."]
  T --> W["Why it matters<br/>Inmon emphasizes an integrated<br/>enterprise warehouse, commonly<br/>normalized, before dependent marts<br/>..."]
  D --> E["Real example<br/>An enterprise customer core can<br/>feed marts, alternatively<br/>conformed customer and date<br/>dimensions connect ..."]
  D --> M["Watch out<br/>Joining fact tables directly at<br/>different grains and accidentally<br/>multiplying measures."]
```

## Real-World Example

An enterprise customer core can feed marts; alternatively conformed customer and date dimensions connect sales and support marts.

## Common Mistakes

- Joining fact tables directly at different grains and accidentally multiplying measures.
- Summing semi-additive balances across dates or averaging ratios without appropriate weighting.
- Using current dimension attributes to describe historical events when Type 2 history is required.

## Troubleshooting

If a report total is wrong, first check the declared fact grain, unique keys, fact-to-dimension relationships, missing dimension members and filters. Recalculate a small sample manually before changing the model or DAX measures.

## Interview Questions

### Q: Inmon vs Kimball approach
> level: Basic | type: Definition

Inmon emphasizes an integrated enterprise warehouse, commonly normalized, before dependent marts; Kimball emphasizes dimensional marts with conformed dimensions built incrementally.

### Q: Give a warehouse design example.
> level: Intermediate | type: Scenario-based

An enterprise customer core can feed marts; alternatively conformed customer and date dimensions connect sales and support marts.

### Q: What would you validate before production?
> level: Advanced | type: Troubleshooting

Check grain, referential integrity, history handling, duplicate keys and metric reconciliation against source data.

## Check Your Understanding

<details>
<summary>What is the main idea behind inmon vs kimball approach?</summary>

**Answer:** Inmon emphasizes an integrated enterprise warehouse, commonly normalized, before dependent marts; Kimball emphasizes dimensional marts with conformed dimensions built incrementally. **Example:** An enterprise customer core can feed marts; alternatively conformed customer and date dimensions connect sales and support marts.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify the fact grain, keys or historical rule relevant to the example.
3. Describe a query or check that would detect an incorrect business total.

## Summary

- Inmon emphasizes an integrated enterprise warehouse, commonly normalized, before dependent marts; Kimball emphasizes dimensional marts with conformed dimensions built incrementally.
- An enterprise customer core can feed marts; alternatively conformed customer and date dimensions connect sales and support marts.
