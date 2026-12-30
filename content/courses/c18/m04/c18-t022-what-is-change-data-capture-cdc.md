---
id: c18-t022
title: "What is Change Data Capture (CDC)?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [advanced-sql, data-engineering, what-is-change-data-capture-cdc]
objectives:
  - Explain the concept in a concise technical interview answer.
  - Trace the query and verify its output.
prerequisites: [c18-t021]
related: [c18-t023]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific SQL course draft; platform and visual review pending.
---

## Interview Question

**What is Change Data Capture (CDC)?**

## Short Interview Definition

Change Data Capture (CDC) records inserts, updates and deletes from a source system, often using transaction logs and ordered change positions.

## Technical Definition

Change Data Capture (CDC) records inserts, updates and deletes from a source system, often using transaction logs and ordered change positions.

## Detailed Explanation

Consumers apply change events in order and retain checkpoints; deletes must be propagated.

**Worked situation:** Replicate a changed customer address and a deleted order into a lakehouse.

## Simple Explanation

Replicate a changed customer address and a deleted order into a lakehouse. The important point is to identify the input rows, which SQL rule changes or selects them, and which rows appear in the result.

## Why It Matters

Change Data Capture (CDC) records inserts, updates and deletes from a source system, often using transaction logs and ordered change positions. This affects correctness, scalability, history preservation or data quality in a production data pipeline.

## How It Works Internally

1. **Input:** Replicate a changed customer address and a deleted order into a lakehouse.
2. **SQL rule:** Consumers apply change events in order and retain checkpoints; deletes must be propagated.
3. **Result:** Compare the returned rows with the defined business key, grouping, ordering or predicate.
4. **Validation:** Check duplicates, NULL handling, tie-breakers, transaction boundaries and engine-specific behavior.

## Visual Explanation

This diagram shows how **What is Change Data Capture (CDC)?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC[("source DB")] --> LOG["transaction log / CDC table"]
  LOG --> OPS["insert, update, delete rows + operation"]
  OPS --> APPLY["MERGE into target in order"]
  APPLY --> T[("target in sync")]
```

## Comparison Table

| Method | What it supplies | Deletes |
| --- | --- | --- |
| CDC | Change events | Captured |
| Change tracking | Changed keys / versions | Depends on retention and lookup |

## Real-World Example

Replicate a changed customer address and a deleted order into a lakehouse.

## SQL Syntax and Worked Example

**Dialect note:** The runnable query is a SQLite demonstration of the concept. SQL Server, Synapse, Databricks or Snowflake syntax and execution features may differ. Do not copy this as platform-specific production syntax without checking your target engine.

The sample database contains three customers (Asha, Ravi and Meera), three orders (amounts 200, 300 and 150), and small additional test tables for the relevant topics. The following SQL was executed in a fresh in-memory database:

```sql
SELECT order_id,op FROM Changes ORDER BY seq;
```

## Verified Query Output

```text
101 | U
102 | D
```

## Common Mistakes

- Assuming SQL result rows are ordered without ORDER BY.
- Ignoring NULLs, duplicate keys, ties or transaction boundaries.
- Treating a SQLite illustration as verified production SQL for every database dialect.

## Troubleshooting

Start with sample input rows and the expected result. Inspect join keys, filters, types, execution plans and row counts. Use a transaction and rollback for test modifications, and compare outputs against a known baseline.

## Interview Questions

### Q: What is Change Data Capture (CDC)?
> level: Basic | type: Definition

Change Data Capture (CDC) records inserts, updates and deletes from a source system, often using transaction logs and ordered change positions.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Consumers apply change events in order and retain checkpoints; deletes must be propagated.

### Q: What would you check in production?
> level: Advanced | type: Scenario-based

Replicate a changed customer address and a deleted order into a lakehouse. Verify correctness, performance and the applicable SQL dialect before release.

## Check Your Understanding

<details>
<summary>What does this concept do and what can go wrong?</summary>

**Answer:** Change Data Capture (CDC) records inserts, updates and deletes from a source system, often using transaction logs and ordered change positions. **Caution:** Consumers apply change events in order and retain checkpoints; deletes must be propagated.

</details>

## Practice

1. Modify the sample query to handle one extra row.
2. Predict the output before executing the query.
3. Explain one correctness or performance failure mode.

## Summary

- Change Data Capture (CDC) records inserts, updates and deletes from a source system, often using transaction logs and ordered change positions.
- Replicate a changed customer address and a deleted order into a lakehouse.
