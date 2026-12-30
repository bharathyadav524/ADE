---
id: c18-t040
title: "Null and range checks"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [advanced-sql, data-engineering, null-and-range-checks]
objectives:
  - Explain the concept in a concise technical interview answer.
  - Trace the query and verify its output.
prerequisites: [c18-t039]
related: [c18-t041]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific SQL course draft; platform and visual review pending.
---

## Interview Question

**Null and range checks**

## Short Interview Definition

NULL and range checks test missing required fields and values outside permitted limits, usually through conditional counts or constraints.

## Technical Definition

NULL and range checks test missing required fields and values outside permitted limits, usually through conditional counts or constraints.

## Detailed Explanation

Treat zero as a valid value where appropriate; distinguish NULL from blank text.

**Worked situation:** Reject orders with NULL ID or negative amount.

## Simple Explanation

Reject orders with NULL ID or negative amount. The important point is to identify the input rows, which SQL rule changes or selects them, and which rows appear in the result.

## Why It Matters

NULL and range checks test missing required fields and values outside permitted limits, usually through conditional counts or constraints. This affects correctness, scalability, history preservation or data quality in a production data pipeline.

## How It Works Internally

1. **Input:** Reject orders with NULL ID or negative amount.
2. **SQL rule:** Treat zero as a valid value where appropriate; distinguish NULL from blank text.
3. **Result:** Compare the returned rows with the defined business key, grouping, ordering or predicate.
4. **Validation:** Check duplicates, NULL handling, tie-breakers, transaction boundaries and engine-specific behavior.

## Visual Explanation

This diagram shows how **Null and range checks** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  V["amount"] --> Q{"CASE WHEN"}
  Q -->|"> 1000"| H["'High'"]
  Q -->|"> 100"| M["'Medium'"]
  Q -->|"ELSE"| L["'Low'"]
  N["NULL"] --> C["COALESCE(amount, 0) -> 0"]
```

## Real-World Example

Reject orders with NULL ID or negative amount.

## SQL Syntax and Worked Example

**Dialect:** Executed using SQLite on the small sample database described below.

The sample database contains three customers (Asha, Ravi and Meera), three orders (amounts 200, 300 and 150), and small additional test tables for the relevant topics. The following SQL was executed in a fresh in-memory database:

```sql
SELECT COUNT(*) invalid FROM Orders WHERE amount IS NULL OR amount<0;
```

## Verified Query Output

```text
0
```

## Common Mistakes

- Assuming SQL result rows are ordered without ORDER BY.
- Ignoring NULLs, duplicate keys, ties or transaction boundaries.
- Treating a SQLite illustration as verified production SQL for every database dialect.

## Troubleshooting

Start with sample input rows and the expected result. Inspect join keys, filters, types, execution plans and row counts. Use a transaction and rollback for test modifications, and compare outputs against a known baseline.

## Interview Questions

### Q: Null and range checks
> level: Basic | type: Definition

NULL and range checks test missing required fields and values outside permitted limits, usually through conditional counts or constraints.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Treat zero as a valid value where appropriate; distinguish NULL from blank text.

### Q: What would you check in production?
> level: Advanced | type: Scenario-based

Reject orders with NULL ID or negative amount. Verify correctness, performance and the applicable SQL dialect before release.

## Check Your Understanding

<details>
<summary>What does this concept do and what can go wrong?</summary>

**Answer:** NULL and range checks test missing required fields and values outside permitted limits, usually through conditional counts or constraints. **Caution:** Treat zero as a valid value where appropriate; distinguish NULL from blank text.

</details>

## Practice

1. Modify the sample query to handle one extra row.
2. Predict the output before executing the query.
3. Explain one correctness or performance failure mode.

## Summary

- NULL and range checks test missing required fields and values outside permitted limits, usually through conditional counts or constraints.
- Reject orders with NULL ID or negative amount.
