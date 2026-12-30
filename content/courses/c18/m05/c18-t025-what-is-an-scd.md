---
id: c18-t025
title: "What is an SCD?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [advanced-sql, data-engineering, what-is-an-scd]
objectives:
  - Explain the concept in a concise technical interview answer.
  - Trace the query and verify its output.
prerequisites: [c18-t024]
related: [c18-t026]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific SQL course draft; platform and visual review pending.
---

## Interview Question

**What is an SCD?**

## Short Interview Definition

A slowly changing dimension (SCD) is a dimensional-modeling technique for managing changes to descriptive attributes over time.

## Technical Definition

A slowly changing dimension (SCD) is a dimensional-modeling technique for managing changes to descriptive attributes over time.

## Detailed Explanation

Different SCD types choose whether to preserve, overwrite or separately store history.

**Worked situation:** Track a customer's city changing from Hyderabad to Bengaluru.

## Simple Explanation

Track a customer's city changing from Hyderabad to Bengaluru. The important point is to identify the input rows, which SQL rule changes or selects them, and which rows appear in the result.

## Why It Matters

A slowly changing dimension (SCD) is a dimensional-modeling technique for managing changes to descriptive attributes over time. This affects correctness, scalability, history preservation or data quality in a production data pipeline.

## How It Works Internally

1. **Input:** Track a customer's city changing from Hyderabad to Bengaluru.
2. **SQL rule:** Different SCD types choose whether to preserve, overwrite or separately store history.
3. **Result:** Compare the returned rows with the defined business key, grouping, ordering or predicate.
4. **Validation:** Check duplicates, NULL handling, tie-breakers, transaction boundaries and engine-specific behavior.

## Comparison Table

| Type | History behavior |
| --- | --- |
| 0 | Never change |
| 1 | Overwrite |
| 2 | Add historical row |
| 3 | Previous column |
| 4 | Separate history |
| 6 | Hybrid 1+2+3 |

## Visual Explanation

This diagram shows how **What is an SCD?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  OLD["customer 42 | city Pune | valid 2024-01-01 to 9999-12-31 | current Y"] -->|"city changes to Hyderabad"| CL["close old row<br/>valid_to = 2026-05-01, current N"]
  CL --> NEW["insert new row<br/>customer 42 | Hyderabad | 2026-05-01 to 9999-12-31 | current Y"]
  NOTE["SCD1 = overwrite (no history)<br/>SCD2 = new row per change (full history)"] -.-> NEW
```

## Real-World Example

Track a customer's city changing from Hyderabad to Bengaluru.

## SQL Syntax and Worked Example

**Dialect:** Executed using SQLite on the small sample database described below.

The sample database contains three customers (Asha, Ravi and Meera), three orders (amounts 200, 300 and 150), and small additional test tables for the relevant topics. The following SQL was executed in a fresh in-memory database:

```sql
SELECT * FROM DimCustomer ORDER BY valid_from;
```

## Verified Query Output

```text
1 | Hyderabad | 2026-01-01 | NULL | 1
```

## Common Mistakes

- Assuming SQL result rows are ordered without ORDER BY.
- Ignoring NULLs, duplicate keys, ties or transaction boundaries.
- Treating a SQLite illustration as verified production SQL for every database dialect.

## Troubleshooting

Start with sample input rows and the expected result. Inspect join keys, filters, types, execution plans and row counts. Use a transaction and rollback for test modifications, and compare outputs against a known baseline.

## Interview Questions

### Q: What is an SCD?
> level: Basic | type: Definition

A slowly changing dimension (SCD) is a dimensional-modeling technique for managing changes to descriptive attributes over time.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Different SCD types choose whether to preserve, overwrite or separately store history.

### Q: What would you check in production?
> level: Advanced | type: Scenario-based

Track a customer's city changing from Hyderabad to Bengaluru. Verify correctness, performance and the applicable SQL dialect before release.

## Check Your Understanding

<details>
<summary>What does this concept do and what can go wrong?</summary>

**Answer:** A slowly changing dimension (SCD) is a dimensional-modeling technique for managing changes to descriptive attributes over time. **Caution:** Different SCD types choose whether to preserve, overwrite or separately store history.

</details>

## Practice

1. Modify the sample query to handle one extra row.
2. Predict the output before executing the query.
3. Explain one correctness or performance failure mode.

## Summary

- A slowly changing dimension (SCD) is a dimensional-modeling technique for managing changes to descriptive attributes over time.
- Track a customer's city changing from Hyderabad to Bengaluru.
