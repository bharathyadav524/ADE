---
id: c18-t028
title: "What is SCD Type 2?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [advanced-sql, data-engineering, what-is-scd-type-2]
objectives:
  - Explain the concept in a concise technical interview answer.
  - Trace the query and verify its output.
prerequisites: [c18-t027]
related: [c18-t029]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific SQL course draft; platform and visual review pending.
---

## Interview Question

**What is SCD Type 2?**

## Short Interview Definition

SCD Type 2 preserves attribute history by inserting a new version row and closing the previous version, typically with effective dates and a current flag.

## Technical Definition

SCD Type 2 preserves attribute history by inserting a new version row and closing the previous version, typically with effective dates and a current flag.

## Detailed Explanation

Facts join the dimension version valid at event time, not simply the latest row.

**Worked situation:** Keep two customer rows for the old and new city with nonoverlapping effective periods.

## Simple Explanation

Keep two customer rows for the old and new city with nonoverlapping effective periods. The important point is to identify the input rows, which SQL rule changes or selects them, and which rows appear in the result.

## Why It Matters

SCD Type 2 preserves attribute history by inserting a new version row and closing the previous version, typically with effective dates and a current flag. This affects correctness, scalability, history preservation or data quality in a production data pipeline.

## How It Works Internally

1. **Input:** Keep two customer rows for the old and new city with nonoverlapping effective periods.
2. **SQL rule:** Facts join the dimension version valid at event time, not simply the latest row.
3. **Result:** Compare the returned rows with the defined business key, grouping, ordering or predicate.
4. **Validation:** Check duplicates, NULL handling, tie-breakers, transaction boundaries and engine-specific behavior.

## Visual Explanation

This diagram shows how **What is SCD Type 2?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  OLD["customer 42 | city Pune | valid 2024-01-01 to 9999-12-31 | current Y"] -->|"city changes to Hyderabad"| CL["close old row<br/>valid_to = 2026-05-01, current N"]
  CL --> NEW["insert new row<br/>customer 42 | Hyderabad | 2026-05-01 to 9999-12-31 | current Y"]
  NOTE["SCD1 = overwrite (no history)<br/>SCD2 = new row per change (full history)"] -.-> NEW
```

## Comparison Table

| Customer | City | Valid from | Valid to | Current |
| --- | --- | --- | --- | --- |
| 1 | Hyderabad | 2026-01-01 | 2026-12-09 | No |
| 1 | Bengaluru | 2026-12-09 | NULL | Yes |

## Real-World Example

Keep two customer rows for the old and new city with nonoverlapping effective periods.

## SQL Syntax and Worked Example

**Dialect note:** The runnable query is a SQLite demonstration of the concept. SQL Server, Synapse, Databricks or Snowflake syntax and execution features may differ. Do not copy this as platform-specific production syntax without checking your target engine.

The sample database contains three customers (Asha, Ravi and Meera), three orders (amounts 200, 300 and 150), and small additional test tables for the relevant topics. The following SQL was executed in a fresh in-memory database:

```sql
SELECT city,valid_from,valid_to FROM DimCustomer WHERE customer_id=1 ORDER BY valid_from;
```

## Verified Query Output

```text
Hyderabad | 2026-01-01 | NULL
```

## Common Mistakes

- Assuming SQL result rows are ordered without ORDER BY.
- Ignoring NULLs, duplicate keys, ties or transaction boundaries.
- Treating a SQLite illustration as verified production SQL for every database dialect.

## Troubleshooting

Start with sample input rows and the expected result. Inspect join keys, filters, types, execution plans and row counts. Use a transaction and rollback for test modifications, and compare outputs against a known baseline.

## Interview Questions

### Q: What is SCD Type 2?
> level: Basic | type: Definition

SCD Type 2 preserves attribute history by inserting a new version row and closing the previous version, typically with effective dates and a current flag.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Facts join the dimension version valid at event time, not simply the latest row.

### Q: What would you check in production?
> level: Advanced | type: Scenario-based

Keep two customer rows for the old and new city with nonoverlapping effective periods. Verify correctness, performance and the applicable SQL dialect before release.

## Check Your Understanding

<details>
<summary>What does this concept do and what can go wrong?</summary>

**Answer:** SCD Type 2 preserves attribute history by inserting a new version row and closing the previous version, typically with effective dates and a current flag. **Caution:** Facts join the dimension version valid at event time, not simply the latest row.

</details>

## Practice

1. Modify the sample query to handle one extra row.
2. Predict the output before executing the query.
3. Explain one correctness or performance failure mode.

## Summary

- SCD Type 2 preserves attribute history by inserting a new version row and closing the previous version, typically with effective dates and a current flag.
- Keep two customer rows for the old and new city with nonoverlapping effective periods.
