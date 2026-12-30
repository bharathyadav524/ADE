---
id: c18-t008
title: "Running and moving aggregates"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [advanced-sql, data-engineering, running-and-moving-aggregates]
objectives:
  - Explain the concept in a concise technical interview answer.
  - Trace the query and verify its output.
prerequisites: [c18-t007]
related: [c18-t009]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific SQL course draft; platform and visual review pending.
---

## Interview Question

**Running and moving aggregates**

## Short Interview Definition

Running aggregates compute cumulative values over an ordered window; moving aggregates restrict the frame to recent rows.

## Technical Definition

Running aggregates compute cumulative values over an ordered window; moving aggregates restrict the frame to recent rows.

## Detailed Explanation

Explicit ROWS frames avoid peer-group surprises from default RANGE behavior.

**Worked situation:** Compute cumulative revenue and a three-row moving average.

## Simple Explanation

Compute cumulative revenue and a three-row moving average. The important point is to identify the input rows, which SQL rule changes or selects them, and which rows appear in the result.

## Why It Matters

Running aggregates compute cumulative values over an ordered window; moving aggregates restrict the frame to recent rows. This affects correctness, scalability, history preservation or data quality in a production data pipeline.

## How It Works Internally

1. **Input:** Compute cumulative revenue and a three-row moving average.
2. **SQL rule:** Explicit ROWS frames avoid peer-group surprises from default RANGE behavior.
3. **Result:** Compare the returned rows with the defined business key, grouping, ordering or predicate.
4. **Validation:** Check duplicates, NULL handling, tie-breakers, transaction boundaries and engine-specific behavior.

## Visual Explanation

This diagram shows how **Running and moving aggregates** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  R["rows<br/>A 10 | A 20 | B 5"] --> G["GROUP BY customer"]
  G --> GA["group A: 10, 20"]
  G --> GB["group B: 5"]
  GA --> OA["A: SUM 30, COUNT 2"]
  GB --> OB["B: SUM 5, COUNT 1"]
```

## Real-World Example

Compute cumulative revenue and a three-row moving average.

## SQL Syntax and Worked Example

**Dialect:** Executed using SQLite on the small sample database described below.

The sample database contains three customers (Asha, Ravi and Meera), three orders (amounts 200, 300 and 150), and small additional test tables for the relevant topics. The following SQL was executed in a fresh in-memory database:

```sql
SELECT id,amount,SUM(amount) OVER (ORDER BY id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) running,AVG(amount) OVER (ORDER BY id ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) moving FROM Orders ORDER BY id;
```

## Verified Query Output

```text
101 | 200 | 200 | 200.0
102 | 300 | 500 | 250.0
103 | 150 | 650 | 216.66666666666666
```

## Common Mistakes

- Assuming SQL result rows are ordered without ORDER BY.
- Ignoring NULLs, duplicate keys, ties or transaction boundaries.
- Treating a SQLite illustration as verified production SQL for every database dialect.

## Troubleshooting

Start with sample input rows and the expected result. Inspect join keys, filters, types, execution plans and row counts. Use a transaction and rollback for test modifications, and compare outputs against a known baseline.

## Interview Questions

### Q: Running and moving aggregates
> level: Basic | type: Definition

Running aggregates compute cumulative values over an ordered window; moving aggregates restrict the frame to recent rows.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Explicit ROWS frames avoid peer-group surprises from default RANGE behavior.

### Q: What would you check in production?
> level: Advanced | type: Scenario-based

Compute cumulative revenue and a three-row moving average. Verify correctness, performance and the applicable SQL dialect before release.

## Check Your Understanding

<details>
<summary>What does this concept do and what can go wrong?</summary>

**Answer:** Running aggregates compute cumulative values over an ordered window; moving aggregates restrict the frame to recent rows. **Caution:** Explicit ROWS frames avoid peer-group surprises from default RANGE behavior.

</details>

## Practice

1. Modify the sample query to handle one extra row.
2. Predict the output before executing the query.
3. Explain one correctness or performance failure mode.

## Summary

- Running aggregates compute cumulative values over an ordered window; moving aggregates restrict the frame to recent rows.
- Compute cumulative revenue and a three-row moving average.
