---
id: c18-t021
title: "What is MERGE for upserts?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [advanced-sql, data-engineering, what-is-merge-for-upserts]
objectives:
  - Explain the concept in a concise technical interview answer.
  - Trace the query and verify its output.
prerequisites: [c18-t020]
related: [c18-t022]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific SQL course draft; platform and visual review pending.
---

## Interview Question

**What is MERGE for upserts?**

## Short Interview Definition

MERGE is a conditional data-modification operation that matches source and target keys to update existing rows and insert missing rows; supported syntax and concurrency behavior vary by engine.

## Technical Definition

MERGE is a conditional data-modification operation that matches source and target keys to update existing rows and insert missing rows; supported syntax and concurrency behavior vary by engine.

## Detailed Explanation

Enforce key uniqueness and deduplicate source rows before merging to avoid ambiguous matches.

**Worked situation:** Upsert order_id 101 rather than creating a duplicate.

## Simple Explanation

Upsert order_id 101 rather than creating a duplicate. The important point is to identify the input rows, which SQL rule changes or selects them, and which rows appear in the result.

## Why It Matters

MERGE is a conditional data-modification operation that matches source and target keys to update existing rows and insert missing rows; supported syntax and concurrency behavior vary by engine. This affects correctness, scalability, history preservation or data quality in a production data pipeline.

## How It Works Internally

1. **Input:** Upsert order_id 101 rather than creating a duplicate.
2. **SQL rule:** Enforce key uniqueness and deduplicate source rows before merging to avoid ambiguous matches.
3. **Result:** Compare the returned rows with the defined business key, grouping, ordering or predicate.
4. **Validation:** Check duplicates, NULL handling, tie-breakers, transaction boundaries and engine-specific behavior.

## Visual Explanation

This diagram shows how **What is MERGE for upserts?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["updates (source)"] --> M{"MERGE ON t.id = s.id"}
  TGT[("target Delta table")] --> M
  M -->|"matched"| U["UPDATE SET *"]
  M -->|"not matched"| I["INSERT *"]
  M -->|"matched AND s.deleted"| D["DELETE"]
```

## Real-World Example

Upsert order_id 101 rather than creating a duplicate.

## SQL Syntax and Worked Example

**Dialect note:** The runnable query is a SQLite demonstration of the concept. SQL Server, Synapse, Databricks or Snowflake syntax and execution features may differ. Do not copy this as platform-specific production syntax without checking your target engine.

The sample database contains three customers (Asha, Ravi and Meera), three orders (amounts 200, 300 and 150), and small additional test tables for the relevant topics. The following SQL was executed in a fresh in-memory database:

```sql
INSERT INTO Target(id,amount) VALUES(1,70) ON CONFLICT(id) DO UPDATE SET amount=excluded.amount;SELECT * FROM Target;
```

## Verified Query Output

```text
1 | 70
```

## Common Mistakes

- Assuming SQL result rows are ordered without ORDER BY.
- Ignoring NULLs, duplicate keys, ties or transaction boundaries.
- Treating a SQLite illustration as verified production SQL for every database dialect.

## Troubleshooting

Start with sample input rows and the expected result. Inspect join keys, filters, types, execution plans and row counts. Use a transaction and rollback for test modifications, and compare outputs against a known baseline.

## Interview Questions

### Q: What is MERGE for upserts?
> level: Basic | type: Definition

MERGE is a conditional data-modification operation that matches source and target keys to update existing rows and insert missing rows; supported syntax and concurrency behavior vary by engine.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Enforce key uniqueness and deduplicate source rows before merging to avoid ambiguous matches.

### Q: What would you check in production?
> level: Advanced | type: Scenario-based

Upsert order_id 101 rather than creating a duplicate. Verify correctness, performance and the applicable SQL dialect before release.

## Check Your Understanding

<details>
<summary>What does this concept do and what can go wrong?</summary>

**Answer:** MERGE is a conditional data-modification operation that matches source and target keys to update existing rows and insert missing rows; supported syntax and concurrency behavior vary by engine. **Caution:** Enforce key uniqueness and deduplicate source rows before merging to avoid ambiguous matches.

</details>

## Practice

1. Modify the sample query to handle one extra row.
2. Predict the output before executing the query.
3. Explain one correctness or performance failure mode.

## Summary

- MERGE is a conditional data-modification operation that matches source and target keys to update existing rows and insert missing rows; supported syntax and concurrency behavior vary by engine.
- Upsert order_id 101 rather than creating a duplicate.
