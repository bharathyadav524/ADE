---
id: c18-t038
title: "Avoiding common anti-patterns"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [advanced-sql, data-engineering, avoiding-common-anti-patterns]
objectives:
  - Explain the concept in a concise technical interview answer.
  - Trace the query and verify its output.
prerequisites: [c18-t037]
related: [c18-t039]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific SQL course draft; platform and visual review pending.
---

## Interview Question

**Avoiding common anti-patterns**

## Short Interview Definition

SQL anti-patterns are query or schema choices that cause unnecessary work or incorrect results, such as SELECT *, non-SARGable predicates, implicit conversions or unbounded joins.

## Technical Definition

SQL anti-patterns are query or schema choices that cause unnecessary work or incorrect results, such as SELECT *, non-SARGable predicates, implicit conversions or unbounded joins.

## Detailed Explanation

Rewrite predicates to preserve index use and filter early without changing semantics.

**Worked situation:** Replace YEAR(order_date)=2026 with a half-open date range.

## Simple Explanation

Replace YEAR(order_date)=2026 with a half-open date range. The important point is to identify the input rows, which SQL rule changes or selects them, and which rows appear in the result.

## Why It Matters

SQL anti-patterns are query or schema choices that cause unnecessary work or incorrect results, such as SELECT *, non-SARGable predicates, implicit conversions or unbounded joins. This affects correctness, scalability, history preservation or data quality in a production data pipeline.

## How It Works Internally

1. **Input:** Replace YEAR(order_date)=2026 with a half-open date range.
2. **SQL rule:** Rewrite predicates to preserve index use and filter early without changing semantics.
3. **Result:** Compare the returned rows with the defined business key, grouping, ordering or predicate.
4. **Validation:** Check duplicates, NULL handling, tie-breakers, transaction boundaries and engine-specific behavior.

## Visual Explanation

Concept map for **Avoiding common anti-patterns**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Advanced SQL for Data Engineering<br/>module: Query Performance"] --> T(["Avoiding common<br/>anti-patterns"])
  T --> D["What it is<br/>SQL anti-patterns are query or<br/>schema choices that cause<br/>unnecessary work or incorrect<br/>results, such as SELECT * ..."]
  T --> W["Why it matters<br/>SQL anti-patterns are query or<br/>schema choices that cause<br/>unnecessary work or incorrect<br/>results ..."]
  D --> E["Real example<br/>Replace YEAR(order_date)=2026 with<br/>a half-open date range."]
  D --> M["Watch out<br/>Assuming SQL result rows are<br/>ordered without ORDER BY."]
```

## Real-World Example

Replace YEAR(order_date)=2026 with a half-open date range.

## SQL Syntax and Worked Example

**Dialect:** Executed using SQLite on the small sample database described below.

The sample database contains three customers (Asha, Ravi and Meera), three orders (amounts 200, 300 and 150), and small additional test tables for the relevant topics. The following SQL was executed in a fresh in-memory database:

```sql
SELECT * FROM Orders WHERE updated_at>="2026-01-01" AND updated_at<"2027-01-01";
```

## Verified Query Output

```text
101 | 1 | 200 | 2026-12-09 | 1
102 | 1 | 300 | 2026-12-09 | 2
103 | 2 | 150 | 2026-12-07 | 1
```

## Common Mistakes

- Assuming SQL result rows are ordered without ORDER BY.
- Ignoring NULLs, duplicate keys, ties or transaction boundaries.
- Treating a SQLite illustration as verified production SQL for every database dialect.

## Troubleshooting

Start with sample input rows and the expected result. Inspect join keys, filters, types, execution plans and row counts. Use a transaction and rollback for test modifications, and compare outputs against a known baseline.

## Interview Questions

### Q: Avoiding common anti-patterns
> level: Basic | type: Definition

SQL anti-patterns are query or schema choices that cause unnecessary work or incorrect results, such as SELECT *, non-SARGable predicates, implicit conversions or unbounded joins.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Rewrite predicates to preserve index use and filter early without changing semantics.

### Q: What would you check in production?
> level: Advanced | type: Scenario-based

Replace YEAR(order_date)=2026 with a half-open date range. Verify correctness, performance and the applicable SQL dialect before release.

## Check Your Understanding

<details>
<summary>What does this concept do and what can go wrong?</summary>

**Answer:** SQL anti-patterns are query or schema choices that cause unnecessary work or incorrect results, such as SELECT *, non-SARGable predicates, implicit conversions or unbounded joins. **Caution:** Rewrite predicates to preserve index use and filter early without changing semantics.

</details>

## Practice

1. Modify the sample query to handle one extra row.
2. Predict the output before executing the query.
3. Explain one correctness or performance failure mode.

## Summary

- SQL anti-patterns are query or schema choices that cause unnecessary work or incorrect results, such as SELECT *, non-SARGable predicates, implicit conversions or unbounded joins.
- Replace YEAR(order_date)=2026 with a half-open date range.
