---
id: c18-t007
title: "Ranking patterns"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [advanced-sql, data-engineering, ranking-patterns]
objectives:
  - Explain the concept in a concise technical interview answer.
  - Trace the query and verify its output.
prerequisites: [c18-t006]
related: [c18-t008]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific SQL course draft; platform and visual review pending.
---

## Interview Question

**Ranking patterns**

## Short Interview Definition

Ranking patterns use ROW_NUMBER, RANK or DENSE_RANK over ordered partitions to assign positions, handle ties and select top-N records.

## Technical Definition

Ranking patterns use ROW_NUMBER, RANK or DENSE_RANK over ordered partitions to assign positions, handle ties and select top-N records.

## Detailed Explanation

ROW_NUMBER assigns unique positions; RANK skips positions after ties; DENSE_RANK does not.

**Worked situation:** Rank customer orders by amount descending with a stable tie-breaker.

## Simple Explanation

Rank customer orders by amount descending with a stable tie-breaker. The important point is to identify the input rows, which SQL rule changes or selects them, and which rows appear in the result.

## Why It Matters

Ranking patterns use ROW_NUMBER, RANK or DENSE_RANK over ordered partitions to assign positions, handle ties and select top-N records. This affects correctness, scalability, history preservation or data quality in a production data pipeline.

## How It Works Internally

1. **Input:** Rank customer orders by amount descending with a stable tie-breaker.
2. **SQL rule:** ROW_NUMBER assigns unique positions; RANK skips positions after ties; DENSE_RANK does not.
3. **Result:** Compare the returned rows with the defined business key, grouping, ordering or predicate.
4. **Validation:** Check duplicates, NULL handling, tie-breakers, transaction boundaries and engine-specific behavior.

## Comparison Table

| Function | Ties | Rank gaps |
| --- | --- | --- |
| ROW_NUMBER | Unique positions | No |
| RANK | Same rank | Yes |
| DENSE_RANK | Same rank | No |

## Visual Explanation

This diagram shows how **Ranking patterns** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

Rank customer orders by amount descending with a stable tie-breaker.

## SQL Syntax and Worked Example

**Dialect:** Executed using SQLite on the small sample database described below.

The sample database contains three customers (Asha, Ravi and Meera), three orders (amounts 200, 300 and 150), and small additional test tables for the relevant topics. The following SQL was executed in a fresh in-memory database:

```sql
SELECT id,amount,RANK() OVER (ORDER BY amount DESC) r,DENSE_RANK() OVER (ORDER BY amount DESC) dr FROM Orders ORDER BY amount DESC,id;
```

## Verified Query Output

```text
102 | 300 | 1 | 1
101 | 200 | 2 | 2
103 | 150 | 3 | 3
```

## Common Mistakes

- Assuming SQL result rows are ordered without ORDER BY.
- Ignoring NULLs, duplicate keys, ties or transaction boundaries.
- Treating a SQLite illustration as verified production SQL for every database dialect.

## Troubleshooting

Start with sample input rows and the expected result. Inspect join keys, filters, types, execution plans and row counts. Use a transaction and rollback for test modifications, and compare outputs against a known baseline.

## Interview Questions

### Q: Ranking patterns
> level: Basic | type: Definition

Ranking patterns use ROW_NUMBER, RANK or DENSE_RANK over ordered partitions to assign positions, handle ties and select top-N records.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

ROW_NUMBER assigns unique positions; RANK skips positions after ties; DENSE_RANK does not.

### Q: What would you check in production?
> level: Advanced | type: Scenario-based

Rank customer orders by amount descending with a stable tie-breaker. Verify correctness, performance and the applicable SQL dialect before release.

## Check Your Understanding

<details>
<summary>What does this concept do and what can go wrong?</summary>

**Answer:** Ranking patterns use ROW_NUMBER, RANK or DENSE_RANK over ordered partitions to assign positions, handle ties and select top-N records. **Caution:** ROW_NUMBER assigns unique positions; RANK skips positions after ties; DENSE_RANK does not.

</details>

## Practice

1. Modify the sample query to handle one extra row.
2. Predict the output before executing the query.
3. Explain one correctness or performance failure mode.

## Summary

- Ranking patterns use ROW_NUMBER, RANK or DENSE_RANK over ordered partitions to assign positions, handle ties and select top-N records.
- Rank customer orders by amount descending with a stable tie-breaker.
