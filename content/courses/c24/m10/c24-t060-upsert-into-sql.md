---
id: c24-t060
title: "Upsert into SQL"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, upsert-into-sql]
objectives:
  - "'Upsert into SQL' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t059]
related: [c24-t019, c24-t069]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Upsert into SQL**

## Short Interview Definition

Upsert into SQL means insert new rows and update existing rows based on key columns.

## Technical Definition

Options: Copy sink write behavior Upsert with keys (Azure SQL/SQL Server; uses interim table), Copy to staging table + Stored Procedure with MERGE, Stored procedure sink with table type, or Data Flow Alter Row (upsert policy). Index the keys; MERGE in batches for large volumes.

## Detailed Explanation

Staging + MERGE gives most control (deletes, auditing); built-in upsert is simplest.

## Simple Explanation

Updating a phone book: change existing numbers, add new people.

## Why It Matters

Very common practical question.

## How It Works Internally

1. Copy changes to staging.
2. MERGE into target on key.
3. Log counts.
4. Truncate staging next run.

## Visual Explanation

This diagram shows how **Upsert into SQL** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["updates (source)"] --> M{"MERGE ON t.id = s.id"}
  TGT[("target Delta table")] --> M
  M -->|"matched"| U["UPDATE SET *"]
  M -->|"not matched"| I["INSERT *"]
  M -->|"matched AND s.deleted"| D["DELETE"]
```

## Real-World Example

Daily changed orders are merged into Azure SQL with idempotent reruns.

## Platform Syntax Reference

```sql
MERGE dbo.Orders AS t
USING stg.Orders AS s ON t.OrderId = s.OrderId
WHEN MATCHED THEN UPDATE SET t.Amount = s.Amount, t.ModifiedDate = s.ModifiedDate
WHEN NOT MATCHED THEN INSERT (OrderId, Amount, ModifiedDate) VALUES (s.OrderId, s.Amount, s.ModifiedDate);
```

**Not executed:** Requires the target SQL database.

## Common Mistakes

- Duplicates in staging (MERGE error).
- No index on key.

## Troubleshooting

'MERGE attempted to update the same row more than once' → dedupe staging by key (latest ModifiedDate).

## Interview Questions

### Q: How do you upsert in ADF?
> level: Intermediate | type: Definition

Copy upsert, staging + MERGE proc, or Data Flow Alter Row.

### Q: MERGE error same row more than once?
> level: Advanced | type: Troubleshooting

Duplicate keys in source; dedupe first.

### Q: Built-in upsert vs MERGE?
> level: Intermediate | type: Comparison

Built-in simpler; MERGE gives control over deletes/logging.

## Check Your Understanding

<details>
<summary>What must exist for upsert?</summary>

**Answer:** Key columns.

</details>

## Practice

1. Implement staging + MERGE for one table.

## Summary

- Insert or update by key.
- Copy upsert, MERGE, Alter Row.
- Dedupe staging.
