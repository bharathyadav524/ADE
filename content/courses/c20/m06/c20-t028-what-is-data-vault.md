---
id: c20-t028
title: "What is Data Vault?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [data-warehouse, dimensional-modeling, what-is-data-vault]
objectives:
  - Explain the concept in a short technical interview answer.
  - Apply the model to a realistic business dataset.
prerequisites: [c20-t027]
related: [c20-t029]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific interactive textbook draft.
---

## Interview Question

**What is Data Vault?**

## Short Interview Definition

Data Vault is a modeling methodology that separates stable business keys, relationships and changing descriptive attributes into hubs, links and satellites for auditable integration.

## Technical Definition

Data Vault is a modeling methodology that separates stable business keys, relationships and changing descriptive attributes into hubs, links and satellites for auditable integration.

## Detailed Textbook Explanation

Data Vault is a modeling methodology that separates stable business keys, relationships and changing descriptive attributes into hubs, links and satellites for auditable integration.

**Practical context:** HubCustomer stores business keys, LinkOrderCustomer stores relationships and SatCustomer stores changing city values.

## Simple Explanation

Think of a company that wants trustworthy sales or support reports. The system must decide what one row means, how records connect and how changes affect history. For this topic: HubCustomer stores business keys, LinkOrderCustomer stores relationships and SatCustomer stores changing city values.

## Why It Matters

Data Vault is a modeling methodology that separates stable business keys, relationships and changing descriptive attributes into hubs, links and satellites for auditable integration. A wrong grain, key or aggregation rule can make a dashboard show incorrect business totals even when the SQL runs successfully.

## How It Works Internally

1. **Define the business process and grain.** Identify exactly what each row represents.
2. **Choose the model or component.** Data Vault is a modeling methodology that separates stable business keys, relationships and changing descriptive attributes into hubs, links and satellites for auditable integration.
3. **Load and connect data.** Use stable keys, validated dimensions and the correct history rules.
4. **Verify analytical results.** Check row counts, join cardinality, aggregates and effective-date boundaries.

## Visual Explanation

Concept map for **What is Data Vault?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Data Warehousing & Data Modeling<br/>module: Modern Modeling Approaches"] --> T(["What is Data Vault?"])
  T --> D["What it is<br/>Data Vault is a modeling<br/>methodology that separates stable<br/>business keys, relationships and<br/>changing descriptive ..."]
  T --> W["Why it matters<br/>Data Vault is a modeling<br/>methodology that separates stable<br/>business keys, relationships and<br/>..."]
  D --> E["Real example<br/>HubCustomer stores business keys,<br/>LinkOrderCustomer stores<br/>relationships and SatCustomer<br/>stores changing city ..."]
  D --> M["Watch out<br/>Joining fact tables directly at<br/>different grains and accidentally<br/>multiplying measures."]
```

## Real-World Example

HubCustomer stores business keys, LinkOrderCustomer stores relationships and SatCustomer stores changing city values.

## Common Mistakes

- Joining fact tables directly at different grains and accidentally multiplying measures.
- Summing semi-additive balances across dates or averaging ratios without appropriate weighting.
- Using current dimension attributes to describe historical events when Type 2 history is required.

## Troubleshooting

If a report total is wrong, first check the declared fact grain, unique keys, fact-to-dimension relationships, missing dimension members and filters. Recalculate a small sample manually before changing the model or DAX measures.

## Interview Questions

### Q: What is Data Vault?
> level: Basic | type: Definition

Data Vault is a modeling methodology that separates stable business keys, relationships and changing descriptive attributes into hubs, links and satellites for auditable integration.

### Q: Give a warehouse design example.
> level: Intermediate | type: Scenario-based

HubCustomer stores business keys, LinkOrderCustomer stores relationships and SatCustomer stores changing city values.

### Q: What would you validate before production?
> level: Advanced | type: Troubleshooting

Check grain, referential integrity, history handling, duplicate keys and metric reconciliation against source data.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is data vault?</summary>

**Answer:** Data Vault is a modeling methodology that separates stable business keys, relationships and changing descriptive attributes into hubs, links and satellites for auditable integration. **Example:** HubCustomer stores business keys, LinkOrderCustomer stores relationships and SatCustomer stores changing city values.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify the fact grain, keys or historical rule relevant to the example.
3. Describe a query or check that would detect an incorrect business total.

## Summary

- Data Vault is a modeling methodology that separates stable business keys, relationships and changing descriptive attributes into hubs, links and satellites for auditable integration.
- HubCustomer stores business keys, LinkOrderCustomer stores relationships and SatCustomer stores changing city values.
