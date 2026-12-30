---
id: c20-t004
title: "Data warehouse architecture"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [data-warehouse, dimensional-modeling, data-warehouse-architecture]
objectives:
  - Explain the concept in a short technical interview answer.
  - Apply the model to a realistic business dataset.
prerequisites: [c20-t003]
related: [c20-t005]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course-wide topic-specific interactive textbook draft.
---

## Interview Question

**Data warehouse architecture**

## Short Interview Definition

A warehouse architecture typically includes source connectors, ingestion, staging, quality controls, modeled fact/dimension tables, compute, governance and BI consumers.

## Technical Definition

A warehouse architecture typically includes source connectors, ingestion, staging, quality controls, modeled fact/dimension tables, compute, governance and BI consumers.

## Detailed Textbook Explanation

A warehouse architecture typically includes source connectors, ingestion, staging, quality controls, modeled fact/dimension tables, compute, governance and BI consumers.

**Practical context:** SQL Server orders and CRM customers land in staging, become a sales star schema and feed Power BI.

## Simple Explanation

Think of a company that wants trustworthy sales or support reports. The system must decide what one row means, how records connect and how changes affect history. For this topic: SQL Server orders and CRM customers land in staging, become a sales star schema and feed Power BI.

## Why It Matters

A warehouse architecture typically includes source connectors, ingestion, staging, quality controls, modeled fact/dimension tables, compute, governance and BI consumers. A wrong grain, key or aggregation rule can make a dashboard show incorrect business totals even when the SQL runs successfully.

## How It Works Internally

1. **Define the business process and grain.** Identify exactly what each row represents.
2. **Choose the model or component.** A warehouse architecture typically includes source connectors, ingestion, staging, quality controls, modeled fact/dimension tables, compute, governance and BI consumers.
3. **Load and connect data.** Use stable keys, validated dimensions and the correct history rules.
4. **Verify analytical results.** Check row counts, join cardinality, aggregates and effective-date boundaries.

## Visual Explanation

Concept map for **Data warehouse architecture**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Data Warehousing & Data Modeling<br/>module: Data Warehouse Fundamentals"] --> T(["Data warehouse architecture"])
  T --> D["What it is<br/>A warehouse architecture typically<br/>includes source connectors,<br/>ingestion, staging, quality<br/>controls, modeled ..."]
  T --> W["Why it matters<br/>A warehouse architecture typically<br/>includes source connectors,<br/>ingestion, staging, quality ..."]
  D --> E["Real example<br/>SQL Server orders and CRM<br/>customers land in staging, become<br/>a sales star schema and feed Power<br/>BI."]
  D --> M["Watch out<br/>Joining fact tables directly at<br/>different grains and accidentally<br/>multiplying measures."]
```

## Real-World Example

SQL Server orders and CRM customers land in staging, become a sales star schema and feed Power BI.

## SQL Syntax and Worked Example

**Dialect:** SQLite, using the same small FactSales, DimCustomer, DimProduct and DimDate sample tables. This query demonstrates a related modeling or analytical operation, not the complete design or deployment of a cloud platform.

```sql
SELECT p.category,SUM(f.net_amount) FROM FactSales f JOIN DimProduct p ON p.product_key=f.product_key GROUP BY p.category ORDER BY p.category;
```

## Verified Output

```text
Laptop | 250
Phone | 200
```

The query was executed against the sample tables.

## Common Mistakes

- Joining fact tables directly at different grains and accidentally multiplying measures.
- Summing semi-additive balances across dates or averaging ratios without appropriate weighting.
- Using current dimension attributes to describe historical events when Type 2 history is required.

## Troubleshooting

If a report total is wrong, first check the declared fact grain, unique keys, fact-to-dimension relationships, missing dimension members and filters. Recalculate a small sample manually before changing the model or DAX measures.

## Interview Questions

### Q: Data warehouse architecture
> level: Basic | type: Definition

A warehouse architecture typically includes source connectors, ingestion, staging, quality controls, modeled fact/dimension tables, compute, governance and BI consumers.

### Q: Give a warehouse design example.
> level: Intermediate | type: Scenario-based

SQL Server orders and CRM customers land in staging, become a sales star schema and feed Power BI.

### Q: What would you validate before production?
> level: Advanced | type: Troubleshooting

Check grain, referential integrity, history handling, duplicate keys and metric reconciliation against source data.

## Check Your Understanding

<details>
<summary>What is the main idea behind data warehouse architecture?</summary>

**Answer:** A warehouse architecture typically includes source connectors, ingestion, staging, quality controls, modeled fact/dimension tables, compute, governance and BI consumers. **Example:** SQL Server orders and CRM customers land in staging, become a sales star schema and feed Power BI.

</details>

## Practice

1. Explain the definition without reading it.
2. Identify the fact grain, keys or historical rule relevant to the example.
3. Describe a query or check that would detect an incorrect business total.

## Summary

- A warehouse architecture typically includes source connectors, ingestion, staging, quality controls, modeled fact/dimension tables, compute, governance and BI consumers.
- SQL Server orders and CRM customers land in staging, become a sales star schema and feed Power BI.
