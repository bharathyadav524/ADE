---
id: c20-t027
title: "Effective dates and current flags"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [data-warehouse, dimensional-modeling, effective-dates-and-current-flags]
objectives:
  - Explain the concept in a short technical interview answer.
  - Apply the model to a realistic business dataset.
prerequisites: [c20-t026]
related: [c20-t028]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific interactive textbook draft.
---

## Interview Question

**Effective dates and current flags**

## Short Interview Definition

Effective dates define when an SCD2 row is valid, commonly using [valid_from, valid_to) intervals; a current flag identifies the open version and must agree with the dates.

## Technical Definition

Effective dates define when an SCD2 row is valid, commonly using [valid_from, valid_to) intervals; a current flag identifies the open version and must agree with the dates.

## Detailed Textbook Explanation

Effective dates define when an SCD2 row is valid, commonly using [valid_from, valid_to) intervals; a current flag identifies the open version and must agree with the dates.

**Practical context:** The old row ends at 2026-12-09 and the new row begins on that date.

## Simple Explanation

Think of a company that wants trustworthy sales or support reports. The system must decide what one row means, how records connect and how changes affect history. For this topic: The old row ends at 2026-12-09 and the new row begins on that date.

## Why It Matters

Effective dates define when an SCD2 row is valid, commonly using [valid_from, valid_to) intervals; a current flag identifies the open version and must agree with the dates. A wrong grain, key or aggregation rule can make a dashboard show incorrect business totals even when the SQL runs successfully.

## How It Works Internally

1. **Define the business process and grain.** Identify exactly what each row represents.
2. **Choose the model or component.** Effective dates define when an SCD2 row is valid, commonly using [valid_from, valid_to) intervals; a current flag identifies the open version and must agree with the dates.
3. **Load and connect data.** Use stable keys, validated dimensions and the correct history rules.
4. **Verify analytical results.** Check row counts, join cardinality, aggregates and effective-date boundaries.

## Visual Explanation

Concept map for **Effective dates and current flags**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Data Warehousing & Data Modeling<br/>module: Slowly Changing Dimensions"] --> T(["Effective dates and current<br/>flags"])
  T --> D["What it is<br/>Effective dates define when an<br/>SCD2 row is valid, commonly using<br/>valid_from, valid_to) intervals, a<br/>current flag ..."]
  T --> W["Why it matters<br/>Effective dates define when an<br/>SCD2 row is valid, commonly using<br/>valid_from, valid_to) intervals, a<br/>..."]
  D --> E["Real example<br/>The old row ends at 2026-12-09 and<br/>the new row begins on that date."]
  D --> M["Watch out<br/>Joining fact tables directly at<br/>different grains and accidentally<br/>multiplying measures."]
```

## Real-World Example

The old row ends at 2026-12-09 and the new row begins on that date.

## SQL Syntax and Worked Example

**Dialect:** SQLite, using the same small FactSales, DimCustomer, DimProduct and DimDate sample tables. This query demonstrates a related modeling or analytical operation, not the complete design or deployment of a cloud platform.

```sql
SELECT city,is_current FROM DimCustomer WHERE business_key="C101" ORDER BY valid_from;
```

## Verified Output

```text
Hyderabad | 0
Bengaluru | 1
```

The query was executed against the sample tables.

## SCD2 Design Rule

Use a half-open validity interval: `valid_from <= event_time < valid_to`, treating a missing `valid_to` as open-ended. Every business key must have at most one active version at any point in time. An update must expire the old version and insert the new version in one transaction.

## Common Mistakes

- Joining fact tables directly at different grains and accidentally multiplying measures.
- Summing semi-additive balances across dates or averaging ratios without appropriate weighting.
- Using current dimension attributes to describe historical events when Type 2 history is required.

## Troubleshooting

If a report total is wrong, first check the declared fact grain, unique keys, fact-to-dimension relationships, missing dimension members and filters. Recalculate a small sample manually before changing the model or DAX measures.

## Interview Questions

### Q: Effective dates and current flags
> level: Basic | type: Definition

Effective dates define when an SCD2 row is valid, commonly using [valid_from, valid_to) intervals; a current flag identifies the open version and must agree with the dates.

### Q: Give a warehouse design example.
> level: Intermediate | type: Scenario-based

The old row ends at 2026-12-09 and the new row begins on that date.

### Q: What would you validate before production?
> level: Advanced | type: Troubleshooting

Check grain, referential integrity, history handling, duplicate keys and metric reconciliation against source data.

## Check Your Understanding

<details>
<summary>What is the main idea behind effective dates and current flags?</summary>

**Answer:** Effective dates define when an SCD2 row is valid, commonly using [valid_from, valid_to) intervals; a current flag identifies the open version and must agree with the dates. **Example:** The old row ends at 2026-12-09 and the new row begins on that date.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify the fact grain, keys or historical rule relevant to the example.
3. Describe a query or check that would detect an incorrect business total.

## Summary

- Effective dates define when an SCD2 row is valid, commonly using [valid_from, valid_to) intervals; a current flag identifies the open version and must agree with the dates.
- The old row ends at 2026-12-09 and the new row begins on that date.
