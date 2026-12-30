---
id: c18-t004
title: "PIVOT and UNPIVOT"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [advanced-sql, data-engineering, pivot-and-unpivot]
objectives:
  - Explain the concept in a concise technical interview answer.
  - Trace the query and verify its output.
prerequisites: [c18-t003]
related: [c18-t005]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific SQL course draft; platform and visual review pending.
---

## Interview Question

**PIVOT and UNPIVOT**

## Short Interview Definition

PIVOT transforms distinct row values into output columns; UNPIVOT converts columns into rows.

## Technical Definition

PIVOT transforms distinct row values into output columns; UNPIVOT converts columns into rows.

## Detailed Explanation

Conditional aggregation can emulate pivoting across engines; native PIVOT syntax varies by dialect.

**Worked situation:** Turn monthly sales rows into Jan and Feb amount columns.

## Simple Explanation

Turn monthly sales rows into Jan and Feb amount columns. The important point is to identify the input rows, which SQL rule changes or selects them, and which rows appear in the result.

## Why It Matters

PIVOT transforms distinct row values into output columns; UNPIVOT converts columns into rows. This affects correctness, scalability, history preservation or data quality in a production data pipeline.

## How It Works Internally

1. **Input:** Turn monthly sales rows into Jan and Feb amount columns.
2. **SQL rule:** Conditional aggregation can emulate pivoting across engines; native PIVOT syntax varies by dialect.
3. **Result:** Compare the returned rows with the defined business key, grouping, ordering or predicate.
4. **Validation:** Check duplicates, NULL handling, tie-breakers, transaction boundaries and engine-specific behavior.

## Visual Explanation

Concept map for **PIVOT and UNPIVOT**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Advanced SQL for Data Engineering<br/>module: Advanced Querying"] --> T(["PIVOT and UNPIVOT"])
  T --> D["What it is<br/>PIVOT transforms distinct row<br/>values into output columns,<br/>UNPIVOT converts columns into<br/>rows."]
  T --> W["Why it matters<br/>PIVOT transforms distinct row<br/>values into output columns,<br/>UNPIVOT converts columns into<br/>rows."]
  D --> E["Real example<br/>Turn monthly sales rows into Jan<br/>and Feb amount columns."]
  D --> M["Watch out<br/>Assuming SQL result rows are<br/>ordered without ORDER BY."]
```

## Comparison Table

| Operation | Input | Output |
| --- | --- | --- |
| PIVOT | Rows with category | Columns per category |
| UNPIVOT | Category columns | Rows per category |

## Real-World Example

Turn monthly sales rows into Jan and Feb amount columns.

## SQL Syntax and Worked Example

**Dialect:** Executed using SQLite on the small sample database described below.

The sample database contains three customers (Asha, Ravi and Meera), three orders (amounts 200, 300 and 150), and small additional test tables for the relevant topics. The following SQL was executed in a fresh in-memory database:

```sql
SELECT customer_id,SUM(CASE WHEN month=1 THEN amount ELSE 0 END) AS jan,SUM(CASE WHEN month=2 THEN amount ELSE 0 END) AS feb FROM Sales GROUP BY customer_id;
```

## Verified Query Output

```text
1 | 200 | 300
2 | 150 | 0
```

## Common Mistakes

- Assuming SQL result rows are ordered without ORDER BY.
- Ignoring NULLs, duplicate keys, ties or transaction boundaries.
- Treating a SQLite illustration as verified production SQL for every database dialect.

## Troubleshooting

Start with sample input rows and the expected result. Inspect join keys, filters, types, execution plans and row counts. Use a transaction and rollback for test modifications, and compare outputs against a known baseline.

## Interview Questions

### Q: PIVOT and UNPIVOT
> level: Basic | type: Definition

PIVOT transforms distinct row values into output columns; UNPIVOT converts columns into rows.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Conditional aggregation can emulate pivoting across engines; native PIVOT syntax varies by dialect.

### Q: What would you check in production?
> level: Advanced | type: Scenario-based

Turn monthly sales rows into Jan and Feb amount columns. Verify correctness, performance and the applicable SQL dialect before release.

## Check Your Understanding

<details>
<summary>What does this concept do and what can go wrong?</summary>

**Answer:** PIVOT transforms distinct row values into output columns; UNPIVOT converts columns into rows. **Caution:** Conditional aggregation can emulate pivoting across engines; native PIVOT syntax varies by dialect.

</details>

## Practice

1. Modify the sample query to handle one extra row.
2. Predict the output before executing the query.
3. Explain one correctness or performance failure mode.

## Summary

- PIVOT transforms distinct row values into output columns; UNPIVOT converts columns into rows.
- Turn monthly sales rows into Jan and Feb amount columns.
