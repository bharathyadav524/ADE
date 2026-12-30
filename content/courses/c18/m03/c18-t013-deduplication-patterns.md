---
id: c18-t013
title: "Deduplication patterns"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [advanced-sql, data-engineering, deduplication-patterns]
objectives:
  - Explain the concept in a concise technical interview answer.
  - Trace the query and verify its output.
prerequisites: [c18-t012]
related: [c18-t014]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific SQL course draft; platform and visual review pending.
---

## Interview Question

**Deduplication patterns**

## Short Interview Definition

Deduplication selects a deterministic survivor for each business key, commonly using ROW_NUMBER over a partition ordered by freshness and tie-breakers.

## Technical Definition

Deduplication selects a deterministic survivor for each business key, commonly using ROW_NUMBER over a partition ordered by freshness and tie-breakers.

## Detailed Explanation

A unique key and deterministic ORDER BY prevent arbitrary survivor selection; delete only verified duplicates.

**Worked situation:** Keep the latest event for each order_id.

## Simple Explanation

Keep the latest event for each order_id. The important point is to identify the input rows, which SQL rule changes or selects them, and which rows appear in the result.

## Why It Matters

Deduplication selects a deterministic survivor for each business key, commonly using ROW_NUMBER over a partition ordered by freshness and tie-breakers. This affects correctness, scalability, history preservation or data quality in a production data pipeline.

## How It Works Internally

1. **Input:** Keep the latest event for each order_id.
2. **SQL rule:** A unique key and deterministic ORDER BY prevent arbitrary survivor selection; delete only verified duplicates.
3. **Result:** Compare the returned rows with the defined business key, grouping, ordering or predicate.
4. **Validation:** Check duplicates, NULL handling, tie-breakers, transaction boundaries and engine-specific behavior.

## Visual Explanation

This diagram shows how **Deduplication patterns** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  R["rows: id 7 (v1, 09:00), id 7 (v2, 10:00)"] --> W["ROW_NUMBER() OVER<br/>PARTITION BY id ORDER BY updated DESC"]
  W --> F["keep rn = 1"]
  F --> O["id 7 v2 (latest)"]
```

## Real-World Example

Keep the latest event for each order_id.

## SQL Syntax and Worked Example

**Dialect:** Executed using SQLite on the small sample database described below.

The sample database contains three customers (Asha, Ravi and Meera), three orders (amounts 200, 300 and 150), and small additional test tables for the relevant topics. The following SQL was executed in a fresh in-memory database:

```sql
WITH r AS (SELECT *,ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY updated_at DESC,revision DESC) rn FROM Staging) SELECT order_id,amount FROM r WHERE rn=1 ORDER BY order_id;
```

## Verified Query Output

```text
1 | 20
2 | 30
```

## Common Mistakes

- Assuming SQL result rows are ordered without ORDER BY.
- Ignoring NULLs, duplicate keys, ties or transaction boundaries.
- Treating a SQLite illustration as verified production SQL for every database dialect.

## Troubleshooting

Start with sample input rows and the expected result. Inspect join keys, filters, types, execution plans and row counts. Use a transaction and rollback for test modifications, and compare outputs against a known baseline.

## Interview Questions

### Q: Deduplication patterns
> level: Basic | type: Definition

Deduplication selects a deterministic survivor for each business key, commonly using ROW_NUMBER over a partition ordered by freshness and tie-breakers.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

A unique key and deterministic ORDER BY prevent arbitrary survivor selection; delete only verified duplicates.

### Q: What would you check in production?
> level: Advanced | type: Scenario-based

Keep the latest event for each order_id. Verify correctness, performance and the applicable SQL dialect before release.

## Check Your Understanding

<details>
<summary>What does this concept do and what can go wrong?</summary>

**Answer:** Deduplication selects a deterministic survivor for each business key, commonly using ROW_NUMBER over a partition ordered by freshness and tie-breakers. **Caution:** A unique key and deterministic ORDER BY prevent arbitrary survivor selection; delete only verified duplicates.

</details>

## Practice

1. Modify the sample query to handle one extra row.
2. Predict the output before executing the query.
3. Explain one correctness or performance failure mode.

## Summary

- Deduplication selects a deterministic survivor for each business key, commonly using ROW_NUMBER over a partition ordered by freshness and tie-breakers.
- Keep the latest event for each order_id.
