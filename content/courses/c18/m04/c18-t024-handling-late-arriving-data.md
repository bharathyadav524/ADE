---
id: c18-t024
title: "Handling late-arriving data"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [advanced-sql, data-engineering, handling-late-arriving-data]
objectives:
  - Explain the concept in a concise technical interview answer.
  - Trace the query and verify its output.
prerequisites: [c18-t023]
related: [c18-t025]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific SQL course draft; platform and visual review pending.
---

## Interview Question

**Handling late-arriving data**

## Short Interview Definition

Late-arriving data reaches a pipeline after the expected processing window and may require reprocessing or correction of historical aggregates.

## Technical Definition

Late-arriving data reaches a pipeline after the expected processing window and may require reprocessing or correction of historical aggregates.

## Detailed Explanation

Use event time, allowed lateness and idempotent upserts or backfills.

**Worked situation:** A transaction from Monday arrives on Wednesday and updates Monday's revenue.

## Simple Explanation

A transaction from Monday arrives on Wednesday and updates Monday's revenue. The important point is to identify the input rows, which SQL rule changes or selects them, and which rows appear in the result.

## Why It Matters

Late-arriving data reaches a pipeline after the expected processing window and may require reprocessing or correction of historical aggregates. This affects correctness, scalability, history preservation or data quality in a production data pipeline.

## How It Works Internally

1. **Input:** A transaction from Monday arrives on Wednesday and updates Monday's revenue.
2. **SQL rule:** Use event time, allowed lateness and idempotent upserts or backfills.
3. **Result:** Compare the returned rows with the defined business key, grouping, ordering or predicate.
4. **Validation:** Check duplicates, NULL handling, tie-breakers, transaction boundaries and engine-specific behavior.

## Visual Explanation

This diagram shows how **Handling late-arriving data** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  E["event created 10:00:05<br/>(event time)"] --> N["network delay"] --> P["arrives 10:03:00<br/>(processing time)"]
  WM["watermark = max event time - 5 min"] --> D{"event older than watermark?"}
  P --> D
  D -->|"no"| IN["included in window"]
  D -->|"yes"| DROP["dropped / side output"]
```

## Real-World Example

A transaction from Monday arrives on Wednesday and updates Monday's revenue.

## SQL Syntax and Worked Example

**Dialect:** Executed using SQLite on the small sample database described below.

The sample database contains three customers (Asha, Ravi and Meera), three orders (amounts 200, 300 and 150), and small additional test tables for the relevant topics. The following SQL was executed in a fresh in-memory database:

```sql
SELECT id,amount FROM Orders WHERE date(updated_at)>="2026-12-08" ORDER BY id;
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

### Q: Handling late-arriving data
> level: Basic | type: Definition

Late-arriving data reaches a pipeline after the expected processing window and may require reprocessing or correction of historical aggregates.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Use event time, allowed lateness and idempotent upserts or backfills.

### Q: What would you check in production?
> level: Advanced | type: Scenario-based

A transaction from Monday arrives on Wednesday and updates Monday's revenue. Verify correctness, performance and the applicable SQL dialect before release.

## Check Your Understanding

<details>
<summary>What does this concept do and what can go wrong?</summary>

**Answer:** Late-arriving data reaches a pipeline after the expected processing window and may require reprocessing or correction of historical aggregates. **Caution:** Use event time, allowed lateness and idempotent upserts or backfills.

</details>

## Practice

1. Modify the sample query to handle one extra row.
2. Predict the output before executing the query.
3. Explain one correctness or performance failure mode.

## Summary

- Late-arriving data reaches a pipeline after the expected processing window and may require reprocessing or correction of historical aggregates.
- A transaction from Monday arrives on Wednesday and updates Monday's revenue.
