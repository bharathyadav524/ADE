---
id: c18-t010
title: "Gaps and islands"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [advanced-sql, data-engineering, gaps-and-islands]
objectives:
  - Explain the concept in a concise technical interview answer.
  - Trace the query and verify its output.
prerequisites: [c18-t009]
related: [c18-t011]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific SQL course draft; platform and visual review pending.
---

## Interview Question

**Gaps and islands**

## Short Interview Definition

Gaps-and-islands queries identify consecutive ranges or missing intervals in ordered data.

## Technical Definition

Gaps-and-islands queries identify consecutive ranges or missing intervals in ordered data.

## Detailed Explanation

A stable grouping key such as value minus ROW_NUMBER identifies consecutive integer islands.

**Worked situation:** Group dates 1,2 and 4,5,6 into two consecutive runs.

## Simple Explanation

Group dates 1,2 and 4,5,6 into two consecutive runs. The important point is to identify the input rows, which SQL rule changes or selects them, and which rows appear in the result.

## Why It Matters

Gaps-and-islands queries identify consecutive ranges or missing intervals in ordered data. This affects correctness, scalability, history preservation or data quality in a production data pipeline.

## How It Works Internally

1. **Input:** Group dates 1,2 and 4,5,6 into two consecutive runs.
2. **SQL rule:** A stable grouping key such as value minus ROW_NUMBER identifies consecutive integer islands.
3. **Result:** Compare the returned rows with the defined business key, grouping, ordering or predicate.
4. **Validation:** Check duplicates, NULL handling, tie-breakers, transaction boundaries and engine-specific behavior.

## Visual Explanation

Concept map for **Gaps and islands**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Advanced SQL for Data Engineering<br/>module: Advanced Window Functions"] --> T(["Gaps and islands"])
  T --> D["What it is<br/>Gaps-and-islands queries identify<br/>consecutive ranges or missing<br/>intervals in ordered data."]
  T --> W["Why it matters<br/>Gaps-and-islands queries identify<br/>consecutive ranges or missing<br/>intervals in ordered data."]
  D --> E["Real example<br/>Group dates 1,2 and 4,5,6 into two<br/>consecutive runs."]
  D --> M["Watch out<br/>Assuming SQL result rows are<br/>ordered without ORDER BY."]
```

## Real-World Example

Group dates 1,2 and 4,5,6 into two consecutive runs.

## SQL Syntax and Worked Example

**Dialect:** Executed using SQLite on the small sample database described below.

The sample database contains three customers (Asha, Ravi and Meera), three orders (amounts 200, 300 and 150), and small additional test tables for the relevant topics. The following SQL was executed in a fresh in-memory database:

```sql
WITH x(n) AS (VALUES(1),(2),(4),(5),(6)),r AS (SELECT n,n-ROW_NUMBER() OVER (ORDER BY n) grp FROM x) SELECT MIN(n),MAX(n) FROM r GROUP BY grp ORDER BY MIN(n);
```

## Verified Query Output

```text
1 | 2
4 | 6
```

## Common Mistakes

- Assuming SQL result rows are ordered without ORDER BY.
- Ignoring NULLs, duplicate keys, ties or transaction boundaries.
- Treating a SQLite illustration as verified production SQL for every database dialect.

## Troubleshooting

Start with sample input rows and the expected result. Inspect join keys, filters, types, execution plans and row counts. Use a transaction and rollback for test modifications, and compare outputs against a known baseline.

## Interview Questions

### Q: Gaps and islands
> level: Basic | type: Definition

Gaps-and-islands queries identify consecutive ranges or missing intervals in ordered data.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

A stable grouping key such as value minus ROW_NUMBER identifies consecutive integer islands.

### Q: What would you check in production?
> level: Advanced | type: Scenario-based

Group dates 1,2 and 4,5,6 into two consecutive runs. Verify correctness, performance and the applicable SQL dialect before release.

## Check Your Understanding

<details>
<summary>What does this concept do and what can go wrong?</summary>

**Answer:** Gaps-and-islands queries identify consecutive ranges or missing intervals in ordered data. **Caution:** A stable grouping key such as value minus ROW_NUMBER identifies consecutive integer islands.

</details>

## Practice

1. Modify the sample query to handle one extra row.
2. Predict the output before executing the query.
3. Explain one correctness or performance failure mode.

## Summary

- Gaps-and-islands queries identify consecutive ranges or missing intervals in ordered data.
- Group dates 1,2 and 4,5,6 into two consecutive runs.
