---
id: c20-t034
title: "What is Snowflake?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [data-warehouse, dimensional-modeling, what-is-snowflake]
objectives:
  - Explain the concept in a short technical interview answer.
  - Apply the model to a realistic business dataset.
prerequisites: [c20-t033]
related: [c20-t035]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific interactive textbook draft.
---

## Interview Question

**What is Snowflake?**

## Short Interview Definition

Snowflake is a managed cloud data platform that separates durable storage from virtual-warehouse compute for elastic SQL analytics and data sharing.

## Technical Definition

Snowflake is a managed cloud data platform that separates durable storage from virtual-warehouse compute for elastic SQL analytics and data sharing.

## Detailed Textbook Explanation

Snowflake is a managed cloud data platform that separates durable storage from virtual-warehouse compute for elastic SQL analytics and data sharing.

**Practical context:** A Snowflake warehouse aggregates daily revenue while storage remains managed separately.

## Simple Explanation

Think of a company that wants trustworthy sales or support reports. The system must decide what one row means, how records connect and how changes affect history. For this topic: A Snowflake warehouse aggregates daily revenue while storage remains managed separately.

## Why It Matters

Snowflake is a managed cloud data platform that separates durable storage from virtual-warehouse compute for elastic SQL analytics and data sharing. A wrong grain, key or aggregation rule can make a dashboard show incorrect business totals even when the SQL runs successfully.

## How It Works Internally

1. **Define the business process and grain.** Identify exactly what each row represents.
2. **Choose the model or component.** Snowflake is a managed cloud data platform that separates durable storage from virtual-warehouse compute for elastic SQL analytics and data sharing.
3. **Load and connect data.** Use stable keys, validated dimensions and the correct history rules.
4. **Verify analytical results.** Check row counts, join cardinality, aggregates and effective-date boundaries.

## Visual Explanation

Concept map for **What is Snowflake?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Data Warehousing & Data Modeling<br/>module: Cloud Data Warehouses"] --> T(["What is Snowflake?"])
  T --> D["What it is<br/>Snowflake is a managed cloud data<br/>platform that separates durable<br/>storage from virtual-warehouse<br/>compute for elastic ..."]
  T --> W["Why it matters<br/>Snowflake is a managed cloud data<br/>platform that separates durable<br/>storage from virtual-warehouse ..."]
  D --> E["Real example<br/>A Snowflake warehouse aggregates<br/>daily revenue while storage<br/>remains managed separately."]
  D --> M["Watch out<br/>Joining fact tables directly at<br/>different grains and accidentally<br/>multiplying measures."]
```

## Real-World Example

A Snowflake warehouse aggregates daily revenue while storage remains managed separately.

## Common Mistakes

- Joining fact tables directly at different grains and accidentally multiplying measures.
- Summing semi-additive balances across dates or averaging ratios without appropriate weighting.
- Using current dimension attributes to describe historical events when Type 2 history is required.

## Troubleshooting

If a report total is wrong, first check the declared fact grain, unique keys, fact-to-dimension relationships, missing dimension members and filters. Recalculate a small sample manually before changing the model or DAX measures.

## Interview Questions

### Q: What is Snowflake?
> level: Basic | type: Definition

Snowflake is a managed cloud data platform that separates durable storage from virtual-warehouse compute for elastic SQL analytics and data sharing.

### Q: Give a warehouse design example.
> level: Intermediate | type: Scenario-based

A Snowflake warehouse aggregates daily revenue while storage remains managed separately.

### Q: What would you validate before production?
> level: Advanced | type: Troubleshooting

Check grain, referential integrity, history handling, duplicate keys and metric reconciliation against source data.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is snowflake?</summary>

**Answer:** Snowflake is a managed cloud data platform that separates durable storage from virtual-warehouse compute for elastic SQL analytics and data sharing. **Example:** A Snowflake warehouse aggregates daily revenue while storage remains managed separately.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify the fact grain, keys or historical rule relevant to the example.
3. Describe a query or check that would detect an incorrect business total.

## Summary

- Snowflake is a managed cloud data platform that separates durable storage from virtual-warehouse compute for elastic SQL analytics and data sharing.
- A Snowflake warehouse aggregates daily revenue while storage remains managed separately.
