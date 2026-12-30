---
id: c18-t049
title: "Top N per group at scale"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [advanced-sql, data-engineering, top-n-per-group-at-scale]
objectives:
  - Explain the concept in a concise technical interview answer.
  - Trace the query and verify its output.
prerequisites: [c18-t048]
related: [c18-t050]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific SQL course draft; platform and visual review pending.
---

## Interview Question

**Top N per group at scale**

## Short Interview Definition

Top-N-per-group queries rank rows inside each partition and retain N rows per group, with explicit tie-handling and deterministic ordering.

## Technical Definition

Top-N-per-group queries rank rows inside each partition and retain N rows per group, with explicit tie-handling and deterministic ordering.

## Detailed Explanation

ROW_NUMBER returns exactly N rows when available; RANK or DENSE_RANK may return extra tied rows.

**Worked situation:** Return the two largest orders per customer.

## Simple Explanation

Return the two largest orders per customer. The important point is to identify the input rows, which SQL rule changes or selects them, and which rows appear in the result.

## Why It Matters

Top-N-per-group queries rank rows inside each partition and retain N rows per group, with explicit tie-handling and deterministic ordering. This affects correctness, scalability, history preservation or data quality in a production data pipeline.

## How It Works Internally

1. **Input:** Return the two largest orders per customer.
2. **SQL rule:** ROW_NUMBER returns exactly N rows when available; RANK or DENSE_RANK may return extra tied rows.
3. **Result:** Compare the returned rows with the defined business key, grouping, ordering or predicate.
4. **Validation:** Check duplicates, NULL handling, tie-breakers, transaction boundaries and engine-specific behavior.

## Visual Explanation

This diagram shows how **Top N per group at scale** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

Return the two largest orders per customer.

## SQL Syntax and Worked Example

**Dialect:** Executed using SQLite on the small sample database described below.

The sample database contains three customers (Asha, Ravi and Meera), three orders (amounts 200, 300 and 150), and small additional test tables for the relevant topics. The following SQL was executed in a fresh in-memory database:

```sql
WITH r AS (SELECT customer_id,id,amount,ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY amount DESC,id) rn FROM Orders) SELECT * FROM r WHERE rn<=2 ORDER BY customer_id,rn;
```

## Verified Query Output

```text
1 | 102 | 300 | 1
1 | 101 | 200 | 2
2 | 103 | 150 | 1
```

## Common Mistakes

- Assuming SQL result rows are ordered without ORDER BY.
- Ignoring NULLs, duplicate keys, ties or transaction boundaries.
- Treating a SQLite illustration as verified production SQL for every database dialect.

## Troubleshooting

Start with sample input rows and the expected result. Inspect join keys, filters, types, execution plans and row counts. Use a transaction and rollback for test modifications, and compare outputs against a known baseline.

## Interview Questions

### Q: Top N per group at scale
> level: Basic | type: Definition

Top-N-per-group queries rank rows inside each partition and retain N rows per group, with explicit tie-handling and deterministic ordering.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

ROW_NUMBER returns exactly N rows when available; RANK or DENSE_RANK may return extra tied rows.

### Q: What would you check in production?
> level: Advanced | type: Scenario-based

Return the two largest orders per customer. Verify correctness, performance and the applicable SQL dialect before release.

## Check Your Understanding

<details>
<summary>What does this concept do and what can go wrong?</summary>

**Answer:** Top-N-per-group queries rank rows inside each partition and retain N rows per group, with explicit tie-handling and deterministic ordering. **Caution:** ROW_NUMBER returns exactly N rows when available; RANK or DENSE_RANK may return extra tied rows.

</details>

## Practice

1. Modify the sample query to handle one extra row.
2. Predict the output before executing the query.
3. Explain one correctness or performance failure mode.

## Summary

- Top-N-per-group queries rank rows inside each partition and retain N rows per group, with explicit tie-handling and deterministic ordering.
- Return the two largest orders per customer.
