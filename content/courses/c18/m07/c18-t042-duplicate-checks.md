---
id: c18-t042
title: "Duplicate checks"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [advanced-sql, data-engineering, duplicate-checks]
objectives:
  - Explain the concept in a concise technical interview answer.
  - Trace the query and verify its output.
prerequisites: [c18-t041]
related: [c18-t043]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific SQL course draft; platform and visual review pending.
---

## Interview Question

**Duplicate checks**

## Short Interview Definition

Duplicate checks group records by the defined business key and flag counts greater than one, optionally using window functions to locate each duplicate row.

## Technical Definition

Duplicate checks group records by the defined business key and flag counts greater than one, optionally using window functions to locate each duplicate row.

## Detailed Explanation

Choose the correct composite business key; duplicate values in non-key columns may be legitimate.

**Worked situation:** Find order_id values appearing more than once.

## Simple Explanation

Find order_id values appearing more than once. The important point is to identify the input rows, which SQL rule changes or selects them, and which rows appear in the result.

## Why It Matters

Duplicate checks group records by the defined business key and flag counts greater than one, optionally using window functions to locate each duplicate row. This affects correctness, scalability, history preservation or data quality in a production data pipeline.

## How It Works Internally

1. **Input:** Find order_id values appearing more than once.
2. **SQL rule:** Choose the correct composite business key; duplicate values in non-key columns may be legitimate.
3. **Result:** Compare the returned rows with the defined business key, grouping, ordering or predicate.
4. **Validation:** Check duplicates, NULL handling, tie-breakers, transaction boundaries and engine-specific behavior.

## Visual Explanation

This diagram shows how **Duplicate checks** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  R["rows: id 7 (v1, 09:00), id 7 (v2, 10:00)"] --> W["ROW_NUMBER() OVER<br/>PARTITION BY id ORDER BY updated DESC"]
  W --> F["keep rn = 1"]
  F --> O["id 7 v2 (latest)"]
```

## Real-World Example

Find order_id values appearing more than once.

## SQL Syntax and Worked Example

**Dialect:** Executed using SQLite on the small sample database described below.

The sample database contains three customers (Asha, Ravi and Meera), three orders (amounts 200, 300 and 150), and small additional test tables for the relevant topics. The following SQL was executed in a fresh in-memory database:

```sql
SELECT order_id,COUNT(*) FROM Staging GROUP BY order_id HAVING COUNT(*)>1;
```

## Verified Query Output

```text
1 | 2
```

## Common Mistakes

- Assuming SQL result rows are ordered without ORDER BY.
- Ignoring NULLs, duplicate keys, ties or transaction boundaries.
- Treating a SQLite illustration as verified production SQL for every database dialect.

## Troubleshooting

Start with sample input rows and the expected result. Inspect join keys, filters, types, execution plans and row counts. Use a transaction and rollback for test modifications, and compare outputs against a known baseline.

## Interview Questions

### Q: Duplicate checks
> level: Basic | type: Definition

Duplicate checks group records by the defined business key and flag counts greater than one, optionally using window functions to locate each duplicate row.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Choose the correct composite business key; duplicate values in non-key columns may be legitimate.

### Q: What would you check in production?
> level: Advanced | type: Scenario-based

Find order_id values appearing more than once. Verify correctness, performance and the applicable SQL dialect before release.

## Check Your Understanding

<details>
<summary>What does this concept do and what can go wrong?</summary>

**Answer:** Duplicate checks group records by the defined business key and flag counts greater than one, optionally using window functions to locate each duplicate row. **Caution:** Choose the correct composite business key; duplicate values in non-key columns may be legitimate.

</details>

## Practice

1. Modify the sample query to handle one extra row.
2. Predict the output before executing the query.
3. Explain one correctness or performance failure mode.

## Summary

- Duplicate checks group records by the defined business key and flag counts greater than one, optionally using window functions to locate each duplicate row.
- Find order_id values appearing more than once.
