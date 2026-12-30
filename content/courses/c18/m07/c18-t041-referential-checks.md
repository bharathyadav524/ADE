---
id: c18-t041
title: "Referential checks"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [advanced-sql, data-engineering, referential-checks]
objectives:
  - Explain the concept in a concise technical interview answer.
  - Trace the query and verify its output.
prerequisites: [c18-t040]
related: [c18-t042]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific SQL course draft; platform and visual review pending.
---

## Interview Question

**Referential checks**

## Short Interview Definition

Referential checks verify that child keys correspond to valid parent keys, often using foreign keys or anti-joins.

## Technical Definition

Referential checks verify that child keys correspond to valid parent keys, often using foreign keys or anti-joins.

## Detailed Explanation

LEFT JOIN with IS NULL on a non-nullable parent key identifies orphan records.

**Worked situation:** Find orders whose customer_id is missing from Customers.

## Simple Explanation

Find orders whose customer_id is missing from Customers. The important point is to identify the input rows, which SQL rule changes or selects them, and which rows appear in the result.

## Why It Matters

Referential checks verify that child keys correspond to valid parent keys, often using foreign keys or anti-joins. This affects correctness, scalability, history preservation or data quality in a production data pipeline.

## How It Works Internally

1. **Input:** Find orders whose customer_id is missing from Customers.
2. **SQL rule:** LEFT JOIN with IS NULL on a non-nullable parent key identifies orphan records.
3. **Result:** Compare the returned rows with the defined business key, grouping, ordering or predicate.
4. **Validation:** Check duplicates, NULL handling, tie-breakers, transaction boundaries and engine-specific behavior.

## Visual Explanation

This diagram shows how **Referential checks** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
erDiagram
  DEPARTMENT ||--o{ EMPLOYEE : employs
  DEPARTMENT { int dept_id PK string name UK }
  EMPLOYEE { int emp_id PK string email UK int dept_id FK }
```

## Real-World Example

Find orders whose customer_id is missing from Customers.

## SQL Syntax and Worked Example

**Dialect:** Executed using SQLite on the small sample database described below.

The sample database contains three customers (Asha, Ravi and Meera), three orders (amounts 200, 300 and 150), and small additional test tables for the relevant topics. The following SQL was executed in a fresh in-memory database:

```sql
SELECT o.id FROM Orders o LEFT JOIN Customers c ON o.customer_id=c.id WHERE c.id IS NULL;
```

## Verified Query Output

```text
(no rows)
```

## Common Mistakes

- Assuming SQL result rows are ordered without ORDER BY.
- Ignoring NULLs, duplicate keys, ties or transaction boundaries.
- Treating a SQLite illustration as verified production SQL for every database dialect.

## Troubleshooting

Start with sample input rows and the expected result. Inspect join keys, filters, types, execution plans and row counts. Use a transaction and rollback for test modifications, and compare outputs against a known baseline.

## Interview Questions

### Q: Referential checks
> level: Basic | type: Definition

Referential checks verify that child keys correspond to valid parent keys, often using foreign keys or anti-joins.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

LEFT JOIN with IS NULL on a non-nullable parent key identifies orphan records.

### Q: What would you check in production?
> level: Advanced | type: Scenario-based

Find orders whose customer_id is missing from Customers. Verify correctness, performance and the applicable SQL dialect before release.

## Check Your Understanding

<details>
<summary>What does this concept do and what can go wrong?</summary>

**Answer:** Referential checks verify that child keys correspond to valid parent keys, often using foreign keys or anti-joins. **Caution:** LEFT JOIN with IS NULL on a non-nullable parent key identifies orphan records.

</details>

## Practice

1. Modify the sample query to handle one extra row.
2. Predict the output before executing the query.
3. Explain one correctness or performance failure mode.

## Summary

- Referential checks verify that child keys correspond to valid parent keys, often using foreign keys or anti-joins.
- Find orders whose customer_id is missing from Customers.
