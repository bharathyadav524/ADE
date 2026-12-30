---
id: c18-t031
title: "Implementing SCD2 in SQL"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [advanced-sql, data-engineering, implementing-scd2-in-sql]
objectives:
  - Explain the concept in a concise technical interview answer.
  - Trace the query and verify its output.
prerequisites: [c18-t030]
related: [c18-t032]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific SQL course draft; platform and visual review pending.
---

## Interview Question

**Implementing SCD2 in SQL**

## Short Interview Definition

SCD2 SQL implementation closes the active dimension row and inserts a new version when tracked attributes change, using a transaction and stable business key.

## Technical Definition

SCD2 SQL implementation closes the active dimension row and inserts a new version when tracked attributes change, using a transaction and stable business key.

## Detailed Explanation

Ensure only one active row per key, avoid overlapping validity ranges and make retries idempotent.

**Worked situation:** Expire customer 101's Hyderabad row and insert a Bengaluru row effective on the change date.

## Simple Explanation

Expire customer 101's Hyderabad row and insert a Bengaluru row effective on the change date. The important point is to identify the input rows, which SQL rule changes or selects them, and which rows appear in the result.

## Why It Matters

SCD2 SQL implementation closes the active dimension row and inserts a new version when tracked attributes change, using a transaction and stable business key. This affects correctness, scalability, history preservation or data quality in a production data pipeline.

## How It Works Internally

1. **Input:** Expire customer 101's Hyderabad row and insert a Bengaluru row effective on the change date.
2. **SQL rule:** Ensure only one active row per key, avoid overlapping validity ranges and make retries idempotent.
3. **Result:** Compare the returned rows with the defined business key, grouping, ordering or predicate.
4. **Validation:** Check duplicates, NULL handling, tie-breakers, transaction boundaries and engine-specific behavior.

## Visual Explanation

This diagram shows how **Implementing SCD2 in SQL** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  OLD["customer 42 | city Pune | valid 2024-01-01 to 9999-12-31 | current Y"] -->|"city changes to Hyderabad"| CL["close old row<br/>valid_to = 2026-05-01, current N"]
  CL --> NEW["insert new row<br/>customer 42 | Hyderabad | 2026-05-01 to 9999-12-31 | current Y"]
  NOTE["SCD1 = overwrite (no history)<br/>SCD2 = new row per change (full history)"] -.-> NEW
```

## Real-World Example

Expire customer 101's Hyderabad row and insert a Bengaluru row effective on the change date.

## SQL Syntax and Worked Example

**Dialect note:** The runnable query is a SQLite demonstration of the concept. SQL Server, Synapse, Databricks or Snowflake syntax and execution features may differ. Do not copy this as platform-specific production syntax without checking your target engine.

The sample database contains three customers (Asha, Ravi and Meera), three orders (amounts 200, 300 and 150), and small additional test tables for the relevant topics. The following SQL was executed in a fresh in-memory database:

```sql
UPDATE DimCustomer SET valid_to="2026-12-09",is_current=0 WHERE customer_id=1 AND is_current=1;INSERT INTO DimCustomer VALUES(1,"Bengaluru","2026-12-09",NULL,1);SELECT city,is_current FROM DimCustomer WHERE customer_id=1 ORDER BY valid_from;
```

## Verified Query Output

```text
Hyderabad | 0
Bengaluru | 1
```

## Common Mistakes

- Assuming SQL result rows are ordered without ORDER BY.
- Ignoring NULLs, duplicate keys, ties or transaction boundaries.
- Treating a SQLite illustration as verified production SQL for every database dialect.

## Troubleshooting

Start with sample input rows and the expected result. Inspect join keys, filters, types, execution plans and row counts. Use a transaction and rollback for test modifications, and compare outputs against a known baseline.

## Interview Questions

### Q: Implementing SCD2 in SQL
> level: Basic | type: Definition

SCD2 SQL implementation closes the active dimension row and inserts a new version when tracked attributes change, using a transaction and stable business key.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Ensure only one active row per key, avoid overlapping validity ranges and make retries idempotent.

### Q: What would you check in production?
> level: Advanced | type: Scenario-based

Expire customer 101's Hyderabad row and insert a Bengaluru row effective on the change date. Verify correctness, performance and the applicable SQL dialect before release.

## Check Your Understanding

<details>
<summary>What does this concept do and what can go wrong?</summary>

**Answer:** SCD2 SQL implementation closes the active dimension row and inserts a new version when tracked attributes change, using a transaction and stable business key. **Caution:** Ensure only one active row per key, avoid overlapping validity ranges and make retries idempotent.

</details>

## Practice

1. Modify the sample query to handle one extra row.
2. Predict the output before executing the query.
3. Explain one correctness or performance failure mode.

## Summary

- SCD2 SQL implementation closes the active dimension row and inserts a new version when tracked attributes change, using a transaction and stable business key.
- Expire customer 101's Hyderabad row and insert a Bengaluru row effective on the change date.
