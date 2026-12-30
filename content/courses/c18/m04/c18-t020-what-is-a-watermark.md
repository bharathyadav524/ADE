---
id: c18-t020
title: "What is a watermark?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [advanced-sql, data-engineering, what-is-a-watermark]
objectives:
  - Explain the concept in a concise technical interview answer.
  - Trace the query and verify its output.
prerequisites: [c18-t019]
related: [c18-t021]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific SQL course draft; platform and visual review pending.
---

## Interview Question

**What is a watermark?**

## Short Interview Definition

A watermark is a persisted boundary, such as the last successfully processed timestamp or sequence number, used to identify incremental records.

## Technical Definition

A watermark is a persisted boundary, such as the last successfully processed timestamp or sequence number, used to identify incremental records.

## Detailed Explanation

Advance the watermark only after a successful commit; use overlap or stable tie-breakers for equal timestamps and late data.

**Worked situation:** Read orders updated after the previous committed timestamp.

## Simple Explanation

Read orders updated after the previous committed timestamp. The important point is to identify the input rows, which SQL rule changes or selects them, and which rows appear in the result.

## Why It Matters

A watermark is a persisted boundary, such as the last successfully processed timestamp or sequence number, used to identify incremental records. This affects correctness, scalability, history preservation or data quality in a production data pipeline.

## How It Works Internally

1. **Input:** Read orders updated after the previous committed timestamp.
2. **SQL rule:** Advance the watermark only after a successful commit; use overlap or stable tie-breakers for equal timestamps and late data.
3. **Result:** Compare the returned rows with the defined business key, grouping, ordering or predicate.
4. **Validation:** Check duplicates, NULL handling, tie-breakers, transaction boundaries and engine-specific behavior.

## Visual Explanation

This diagram shows how **What is a watermark?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  WM[("control table<br/>last_watermark = 2026-12-01")] --> Q["SELECT * FROM src<br/>WHERE modified > last_watermark"]
  Q --> LOAD["load changed rows<br/>(MERGE / upsert)"]
  LOAD --> UPD["update watermark = MAX(modified)<br/>only after success"]
  UPD --> WM
```

## Real-World Example

Read orders updated after the previous committed timestamp.

## SQL Syntax and Worked Example

**Dialect:** Executed using SQLite on the small sample database described below.

The sample database contains three customers (Asha, Ravi and Meera), three orders (amounts 200, 300 and 150), and small additional test tables for the relevant topics. The following SQL was executed in a fresh in-memory database:

```sql
SELECT id,amount FROM Orders WHERE updated_at>"2026-12-08" ORDER BY id;
```

## Verified Query Output

```text
101 | 200
102 | 300
```

## Common Mistakes

- Assuming SQL result rows are ordered without ORDER BY.
- Ignoring NULLs, duplicate keys, ties or transaction boundaries.
- Treating a SQLite illustration as verified production SQL for every database dialect.

## Troubleshooting

Start with sample input rows and the expected result. Inspect join keys, filters, types, execution plans and row counts. Use a transaction and rollback for test modifications, and compare outputs against a known baseline.

## Interview Questions

### Q: What is a watermark?
> level: Basic | type: Definition

A watermark is a persisted boundary, such as the last successfully processed timestamp or sequence number, used to identify incremental records.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Advance the watermark only after a successful commit; use overlap or stable tie-breakers for equal timestamps and late data.

### Q: What would you check in production?
> level: Advanced | type: Scenario-based

Read orders updated after the previous committed timestamp. Verify correctness, performance and the applicable SQL dialect before release.

## Check Your Understanding

<details>
<summary>What does this concept do and what can go wrong?</summary>

**Answer:** A watermark is a persisted boundary, such as the last successfully processed timestamp or sequence number, used to identify incremental records. **Caution:** Advance the watermark only after a successful commit; use overlap or stable tie-breakers for equal timestamps and late data.

</details>

## Practice

1. Modify the sample query to handle one extra row.
2. Predict the output before executing the query.
3. Explain one correctness or performance failure mode.

## Summary

- A watermark is a persisted boundary, such as the last successfully processed timestamp or sequence number, used to identify incremental records.
- Read orders updated after the previous committed timestamp.
