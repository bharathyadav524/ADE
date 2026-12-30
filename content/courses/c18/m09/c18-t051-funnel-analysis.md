---
id: c18-t051
title: "Funnel analysis"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [advanced-sql, data-engineering, funnel-analysis]
objectives:
  - Explain the concept in a concise technical interview answer.
  - Trace the query and verify its output.
prerequisites: [c18-t050]
related: [c18-t052]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific SQL course draft; platform and visual review pending.
---

## Interview Question

**Funnel analysis**

## Short Interview Definition

Funnel analysis measures progression through ordered events such as view, add-to-cart and purchase, using a defined attribution and time window.

## Technical Definition

Funnel analysis measures progression through ordered events such as view, add-to-cart and purchase, using a defined attribution and time window.

## Detailed Explanation

Ensure events are ordered per user and deduplicate repeated steps before calculating conversion.

**Worked situation:** Count users who viewed a product, then added to cart, then purchased.

## Simple Explanation

Count users who viewed a product, then added to cart, then purchased. The important point is to identify the input rows, which SQL rule changes or selects them, and which rows appear in the result.

## Why It Matters

Funnel analysis measures progression through ordered events such as view, add-to-cart and purchase, using a defined attribution and time window. This affects correctness, scalability, history preservation or data quality in a production data pipeline.

## How It Works Internally

1. **Input:** Count users who viewed a product, then added to cart, then purchased.
2. **SQL rule:** Ensure events are ordered per user and deduplicate repeated steps before calculating conversion.
3. **Result:** Compare the returned rows with the defined business key, grouping, ordering or predicate.
4. **Validation:** Check duplicates, NULL handling, tie-breakers, transaction boundaries and engine-specific behavior.

## Visual Explanation

Concept map for **Funnel analysis**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Advanced SQL for Data Engineering<br/>module: SQL Interview Scenarios"] --> T(["Funnel analysis"])
  T --> D["What it is<br/>Funnel analysis measures<br/>progression through ordered events<br/>such as view, add-to-cart and<br/>purchase, using a defined ..."]
  T --> W["Why it matters<br/>Funnel analysis measures<br/>progression through ordered events<br/>such as view, add-to-cart and<br/>purchase ..."]
  D --> E["Real example<br/>Count users who viewed a product,<br/>then added to cart, then<br/>purchased."]
  D --> M["Watch out<br/>Assuming SQL result rows are<br/>ordered without ORDER BY."]
```

## Real-World Example

Count users who viewed a product, then added to cart, then purchased.

## SQL Syntax and Worked Example

**Dialect:** Executed using SQLite on the small sample database described below.

The sample database contains three customers (Asha, Ravi and Meera), three orders (amounts 200, 300 and 150), and small additional test tables for the relevant topics. The following SQL was executed in a fresh in-memory database:

```sql
SELECT COUNT(DISTINCT CASE WHEN stage="view" THEN user_id END) views,COUNT(DISTINCT CASE WHEN stage="purchase" THEN user_id END) buyers FROM Funnel;
```

## Verified Query Output

```text
2 | 1
```

## Common Mistakes

- Assuming SQL result rows are ordered without ORDER BY.
- Ignoring NULLs, duplicate keys, ties or transaction boundaries.
- Treating a SQLite illustration as verified production SQL for every database dialect.

## Troubleshooting

Start with sample input rows and the expected result. Inspect join keys, filters, types, execution plans and row counts. Use a transaction and rollback for test modifications, and compare outputs against a known baseline.

## Interview Questions

### Q: Funnel analysis
> level: Basic | type: Definition

Funnel analysis measures progression through ordered events such as view, add-to-cart and purchase, using a defined attribution and time window.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Ensure events are ordered per user and deduplicate repeated steps before calculating conversion.

### Q: What would you check in production?
> level: Advanced | type: Scenario-based

Count users who viewed a product, then added to cart, then purchased. Verify correctness, performance and the applicable SQL dialect before release.

## Check Your Understanding

<details>
<summary>What does this concept do and what can go wrong?</summary>

**Answer:** Funnel analysis measures progression through ordered events such as view, add-to-cart and purchase, using a defined attribution and time window. **Caution:** Ensure events are ordered per user and deduplicate repeated steps before calculating conversion.

</details>

## Practice

1. Modify the sample query to handle one extra row.
2. Predict the output before executing the query.
3. Explain one correctness or performance failure mode.

## Summary

- Funnel analysis measures progression through ordered events such as view, add-to-cart and purchase, using a defined attribution and time window.
- Count users who viewed a product, then added to cart, then purchased.
