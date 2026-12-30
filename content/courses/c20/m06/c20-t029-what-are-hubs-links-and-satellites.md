---
id: c20-t029
title: "What are hubs, links and satellites?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [data-warehouse, dimensional-modeling, what-are-hubs-links-and-satellites]
objectives:
  - Explain the concept in a short technical interview answer.
  - Apply the model to a realistic business dataset.
prerequisites: [c20-t028]
related: [c20-t030]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific interactive textbook draft.
---

## Interview Question

**What are hubs, links and satellites?**

## Short Interview Definition

A hub stores distinct business keys, a link records associations among hubs, and a satellite stores descriptive attributes and history tied to a hub or link.

## Technical Definition

A hub stores distinct business keys, a link records associations among hubs, and a satellite stores descriptive attributes and history tied to a hub or link.

## Detailed Textbook Explanation

A hub stores distinct business keys, a link records associations among hubs, and a satellite stores descriptive attributes and history tied to a hub or link.

**Practical context:** HubProduct identifies SKU; LinkOrderProduct connects order and SKU; satellite tracks product category changes.

## Simple Explanation

Think of a company that wants trustworthy sales or support reports. The system must decide what one row means, how records connect and how changes affect history. For this topic: HubProduct identifies SKU; LinkOrderProduct connects order and SKU; satellite tracks product category changes.

## Why It Matters

A hub stores distinct business keys, a link records associations among hubs, and a satellite stores descriptive attributes and history tied to a hub or link. A wrong grain, key or aggregation rule can make a dashboard show incorrect business totals even when the SQL runs successfully.

## How It Works Internally

1. **Define the business process and grain.** Identify exactly what each row represents.
2. **Choose the model or component.** A hub stores distinct business keys, a link records associations among hubs, and a satellite stores descriptive attributes and history tied to a hub or link.
3. **Load and connect data.** Use stable keys, validated dimensions and the correct history rules.
4. **Verify analytical results.** Check row counts, join cardinality, aggregates and effective-date boundaries.

## Visual Explanation

Concept map for **What are hubs, links and satellites?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Data Warehousing & Data Modeling<br/>module: Modern Modeling Approaches"] --> T(["What are hubs, links and<br/>satellites?"])
  T --> D["What it is<br/>A hub stores distinct business<br/>keys, a link records associations<br/>among hubs, and a satellite stores<br/>descriptive ..."]
  T --> W["Why it matters<br/>A hub stores distinct business<br/>keys, a link records associations<br/>among hubs, and a satellite stores<br/>..."]
  D --> E["Real example<br/>HubProduct identifies SKU,<br/>LinkOrderProduct connects order<br/>and SKU, satellite tracks product<br/>category changes."]
  D --> M["Watch out<br/>Joining fact tables directly at<br/>different grains and accidentally<br/>multiplying measures."]
```

## Real-World Example

HubProduct identifies SKU; LinkOrderProduct connects order and SKU; satellite tracks product category changes.

## Common Mistakes

- Joining fact tables directly at different grains and accidentally multiplying measures.
- Summing semi-additive balances across dates or averaging ratios without appropriate weighting.
- Using current dimension attributes to describe historical events when Type 2 history is required.

## Troubleshooting

If a report total is wrong, first check the declared fact grain, unique keys, fact-to-dimension relationships, missing dimension members and filters. Recalculate a small sample manually before changing the model or DAX measures.

## Interview Questions

### Q: What are hubs, links and satellites?
> level: Basic | type: Definition

A hub stores distinct business keys, a link records associations among hubs, and a satellite stores descriptive attributes and history tied to a hub or link.

### Q: Give a warehouse design example.
> level: Intermediate | type: Scenario-based

HubProduct identifies SKU; LinkOrderProduct connects order and SKU; satellite tracks product category changes.

### Q: What would you validate before production?
> level: Advanced | type: Troubleshooting

Check grain, referential integrity, history handling, duplicate keys and metric reconciliation against source data.

## Check Your Understanding

<details>
<summary>What is the main idea behind what are hubs, links and satellites?</summary>

**Answer:** A hub stores distinct business keys, a link records associations among hubs, and a satellite stores descriptive attributes and history tied to a hub or link. **Example:** HubProduct identifies SKU; LinkOrderProduct connects order and SKU; satellite tracks product category changes.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify the fact grain, keys or historical rule relevant to the example.
3. Describe a query or check that would detect an incorrect business total.

## Summary

- A hub stores distinct business keys, a link records associations among hubs, and a satellite stores descriptive attributes and history tied to a hub or link.
- HubProduct identifies SKU; LinkOrderProduct connects order and SKU; satellite tracks product category changes.
