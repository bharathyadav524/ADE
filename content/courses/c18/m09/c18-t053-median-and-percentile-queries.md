---
id: c18-t053
title: "Median and percentile queries"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [advanced-sql, data-engineering, median-and-percentile-queries]
objectives:
  - Explain the concept in a concise technical interview answer.
  - Trace the query and verify its output.
prerequisites: [c18-t052]
related: [c18-t001]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific SQL course draft; platform and visual review pending.
---

## Interview Question

**Median and percentile queries**

## Short Interview Definition

Median and percentile queries estimate quantiles of an ordered distribution using database-specific functions or portable ranking techniques.

## Technical Definition

Median and percentile queries estimate quantiles of an ordered distribution using database-specific functions or portable ranking techniques.

## Detailed Explanation

PERCENTILE_CONT interpolates while PERCENTILE_DISC selects observed values; support differs across engines.

**Worked situation:** Find the median order amount from 100 transactions.

## Simple Explanation

Find the median order amount from 100 transactions. The important point is to identify the input rows, which SQL rule changes or selects them, and which rows appear in the result.

## Why It Matters

Median and percentile queries estimate quantiles of an ordered distribution using database-specific functions or portable ranking techniques. This affects correctness, scalability, history preservation or data quality in a production data pipeline.

## How It Works Internally

1. **Input:** Find the median order amount from 100 transactions.
2. **SQL rule:** PERCENTILE_CONT interpolates while PERCENTILE_DISC selects observed values; support differs across engines.
3. **Result:** Compare the returned rows with the defined business key, grouping, ordering or predicate.
4. **Validation:** Check duplicates, NULL handling, tie-breakers, transaction boundaries and engine-specific behavior.

## Comparison Table

| Method | Behavior |
| --- | --- |
| PERCENTILE_CONT | Interpolates |
| PERCENTILE_DISC | Returns observed value |

## Visual Explanation

This diagram shows how **Median and percentile queries** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  subgraph P1["PARTITION customer A (ORDER BY date)"]
    a1["Jan 10 -> rn 1, running 10"]
    a2["Feb 20 -> rn 2, running 30"]
  end
  subgraph P2["PARTITION customer B"]
    b1["Jan 5 -> rn 1, running 5"]
  end
  NOTE["Window functions keep every row<br/>GROUP BY would collapse them"] -.-> P1
```

## Real-World Example

Find the median order amount from 100 transactions.

## SQL Syntax and Worked Example

**Dialect note:** The runnable query is a SQLite demonstration of the concept. SQL Server, Synapse, Databricks or Snowflake syntax and execution features may differ. Do not copy this as platform-specific production syntax without checking your target engine.

The sample database contains three customers (Asha, Ravi and Meera), three orders (amounts 200, 300 and 150), and small additional test tables for the relevant topics. The following SQL was executed in a fresh in-memory database:

```sql
WITH ranked AS (SELECT amount,ROW_NUMBER() OVER (ORDER BY amount) rn,COUNT(*) OVER () cnt FROM Orders) SELECT AVG(amount) FROM ranked WHERE rn IN ((cnt+1)/2,(cnt+2)/2);
```

## Verified Query Output

```text
200.0
```

## Common Mistakes

- Assuming SQL result rows are ordered without ORDER BY.
- Ignoring NULLs, duplicate keys, ties or transaction boundaries.
- Treating a SQLite illustration as verified production SQL for every database dialect.

## Troubleshooting

Start with sample input rows and the expected result. Inspect join keys, filters, types, execution plans and row counts. Use a transaction and rollback for test modifications, and compare outputs against a known baseline.

## Interview Questions

### Q: Median and percentile queries
> level: Basic | type: Definition

Median and percentile queries estimate quantiles of an ordered distribution using database-specific functions or portable ranking techniques.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

PERCENTILE_CONT interpolates while PERCENTILE_DISC selects observed values; support differs across engines.

### Q: What would you check in production?
> level: Advanced | type: Scenario-based

Find the median order amount from 100 transactions. Verify correctness, performance and the applicable SQL dialect before release.

## Check Your Understanding

<details>
<summary>What does this concept do and what can go wrong?</summary>

**Answer:** Median and percentile queries estimate quantiles of an ordered distribution using database-specific functions or portable ranking techniques. **Caution:** PERCENTILE_CONT interpolates while PERCENTILE_DISC selects observed values; support differs across engines.

</details>

## Practice

1. Modify the sample query to handle one extra row.
2. Predict the output before executing the query.
3. Explain one correctness or performance failure mode.

## Summary

- Median and percentile queries estimate quantiles of an ordered distribution using database-specific functions or portable ranking techniques.
- Find the median order amount from 100 transactions.
