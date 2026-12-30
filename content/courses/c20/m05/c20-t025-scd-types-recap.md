---
id: c20-t025
title: "SCD types recap"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [data-warehouse, dimensional-modeling, scd-types-recap]
objectives:
  - Explain the concept in a short technical interview answer.
  - Apply the model to a realistic business dataset.
prerequisites: [c20-t024]
related: [c20-t026]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific interactive textbook draft.
---

## Interview Question

**SCD types recap**

## Short Interview Definition

Slowly changing dimensions (SCDs) specify how changes to descriptive attributes are handled: overwrite, preserve history, retain prior values or use separate history structures.

## Technical Definition

Slowly changing dimensions (SCDs) specify how changes to descriptive attributes are handled: overwrite, preserve history, retain prior values or use separate history structures.

## Detailed Textbook Explanation

Slowly changing dimensions (SCDs) specify how changes to descriptive attributes are handled: overwrite, preserve history, retain prior values or use separate history structures.

**Practical context:** Type 1 overwrites a city; Type 2 creates a new customer version.

## Simple Explanation

Think of a company that wants trustworthy sales or support reports. The system must decide what one row means, how records connect and how changes affect history. For this topic: Type 1 overwrites a city; Type 2 creates a new customer version.

## Why It Matters

Slowly changing dimensions (SCDs) specify how changes to descriptive attributes are handled: overwrite, preserve history, retain prior values or use separate history structures. A wrong grain, key or aggregation rule can make a dashboard show incorrect business totals even when the SQL runs successfully.

## How It Works Internally

1. **Define the business process and grain.** Identify exactly what each row represents.
2. **Choose the model or component.** Slowly changing dimensions (SCDs) specify how changes to descriptive attributes are handled: overwrite, preserve history, retain prior values or use separate history structures.
3. **Load and connect data.** Use stable keys, validated dimensions and the correct history rules.
4. **Verify analytical results.** Check row counts, join cardinality, aggregates and effective-date boundaries.

## Comparison Table

| SCD type | History |
| --- | --- |
| 0 | Preserve original |
| 1 | Overwrite |
| 2 | Add version |
| 3 | Previous-value columns |
| 4 | Separate history |
| 6 | Hybrid |

## Visual Explanation

This diagram shows how **SCD types recap** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  OLD["customer 42 | city Pune | valid 2024-01-01 to 9999-12-31 | current Y"] -->|"city changes to Hyderabad"| CL["close old row<br/>valid_to = 2026-05-01, current N"]
  CL --> NEW["insert new row<br/>customer 42 | Hyderabad | 2026-05-01 to 9999-12-31 | current Y"]
  NOTE["SCD1 = overwrite (no history)<br/>SCD2 = new row per change (full history)"] -.-> NEW
```

## Real-World Example

Type 1 overwrites a city; Type 2 creates a new customer version.

## SQL Syntax and Worked Example

**Dialect:** SQLite, using the same small FactSales, DimCustomer, DimProduct and DimDate sample tables. This query demonstrates a related modeling or analytical operation, not the complete design or deployment of a cloud platform.

```sql
SELECT business_key,COUNT(*) FROM DimCustomer GROUP BY business_key ORDER BY business_key;
```

## Verified Output

```text
C101 | 2
C102 | 1
```

The query was executed against the sample tables.

## Common Mistakes

- Joining fact tables directly at different grains and accidentally multiplying measures.
- Summing semi-additive balances across dates or averaging ratios without appropriate weighting.
- Using current dimension attributes to describe historical events when Type 2 history is required.

## Troubleshooting

If a report total is wrong, first check the declared fact grain, unique keys, fact-to-dimension relationships, missing dimension members and filters. Recalculate a small sample manually before changing the model or DAX measures.

## Interview Questions

### Q: SCD types recap
> level: Basic | type: Definition

Slowly changing dimensions (SCDs) specify how changes to descriptive attributes are handled: overwrite, preserve history, retain prior values or use separate history structures.

### Q: Give a warehouse design example.
> level: Intermediate | type: Scenario-based

Type 1 overwrites a city; Type 2 creates a new customer version.

### Q: What would you validate before production?
> level: Advanced | type: Troubleshooting

Check grain, referential integrity, history handling, duplicate keys and metric reconciliation against source data.

## Check Your Understanding

<details>
<summary>What is the main idea behind scd types recap?</summary>

**Answer:** Slowly changing dimensions (SCDs) specify how changes to descriptive attributes are handled: overwrite, preserve history, retain prior values or use separate history structures. **Example:** Type 1 overwrites a city; Type 2 creates a new customer version.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify the fact grain, keys or historical rule relevant to the example.
3. Describe a query or check that would detect an incorrect business total.

## Summary

- Slowly changing dimensions (SCDs) specify how changes to descriptive attributes are handled: overwrite, preserve history, retain prior values or use separate history structures.
- Type 1 overwrites a city; Type 2 creates a new customer version.
