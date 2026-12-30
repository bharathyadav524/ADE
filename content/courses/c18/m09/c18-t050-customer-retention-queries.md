---
id: c18-t050
title: "Customer retention queries"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [advanced-sql, data-engineering, customer-retention-queries]
objectives:
  - Explain the concept in a concise technical interview answer.
  - Trace the query and verify its output.
prerequisites: [c18-t049]
related: [c18-t051]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific SQL course draft; platform and visual review pending.
---

## Interview Question

**Customer retention queries**

## Short Interview Definition

Customer retention queries measure whether a customer returns in a later period after an initial activity, with precise definitions of cohort, active status and observation window.

## Technical Definition

Customer retention queries measure whether a customer returns in a later period after an initial activity, with precise definitions of cohort, active status and observation window.

## Detailed Explanation

Use distinct customer-period activity and join periods to measure repeat activity.

**Worked situation:** Count customers active in January who also purchased in February.

## Simple Explanation

Count customers active in January who also purchased in February. The important point is to identify the input rows, which SQL rule changes or selects them, and which rows appear in the result.

## Why It Matters

Customer retention queries measure whether a customer returns in a later period after an initial activity, with precise definitions of cohort, active status and observation window. This affects correctness, scalability, history preservation or data quality in a production data pipeline.

## How It Works Internally

1. **Input:** Count customers active in January who also purchased in February.
2. **SQL rule:** Use distinct customer-period activity and join periods to measure repeat activity.
3. **Result:** Compare the returned rows with the defined business key, grouping, ordering or predicate.
4. **Validation:** Check duplicates, NULL handling, tie-breakers, transaction boundaries and engine-specific behavior.

## Visual Explanation

Concept map for **Customer retention queries**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Advanced SQL for Data Engineering<br/>module: SQL Interview Scenarios"] --> T(["Customer retention queries"])
  T --> D["What it is<br/>Customer retention queries measure<br/>whether a customer returns in a<br/>later period after an initial<br/>activity, with precise ..."]
  T --> W["Why it matters<br/>Customer retention queries measure<br/>whether a customer returns in a<br/>later period after an initial ..."]
  D --> E["Real example<br/>Count customers active in January<br/>who also purchased in February."]
  D --> M["Watch out<br/>Assuming SQL result rows are<br/>ordered without ORDER BY."]
```

## Real-World Example

Count customers active in January who also purchased in February.

## SQL Syntax and Worked Example

**Dialect:** Executed using SQLite on the small sample database described below.

The sample database contains three customers (Asha, Ravi and Meera), three orders (amounts 200, 300 and 150), and small additional test tables for the relevant topics. The following SQL was executed in a fresh in-memory database:

```sql
SELECT COUNT(DISTINCT customer_id) FROM Orders WHERE month=1 AND customer_id IN (SELECT customer_id FROM Orders WHERE month=2);
```

## Verified Query Output

```text
1
```

## Common Mistakes

- Assuming SQL result rows are ordered without ORDER BY.
- Ignoring NULLs, duplicate keys, ties or transaction boundaries.
- Treating a SQLite illustration as verified production SQL for every database dialect.

## Troubleshooting

Start with sample input rows and the expected result. Inspect join keys, filters, types, execution plans and row counts. Use a transaction and rollback for test modifications, and compare outputs against a known baseline.

## Interview Questions

### Q: Customer retention queries
> level: Basic | type: Definition

Customer retention queries measure whether a customer returns in a later period after an initial activity, with precise definitions of cohort, active status and observation window.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Use distinct customer-period activity and join periods to measure repeat activity.

### Q: What would you check in production?
> level: Advanced | type: Scenario-based

Count customers active in January who also purchased in February. Verify correctness, performance and the applicable SQL dialect before release.

## Check Your Understanding

<details>
<summary>What does this concept do and what can go wrong?</summary>

**Answer:** Customer retention queries measure whether a customer returns in a later period after an initial activity, with precise definitions of cohort, active status and observation window. **Caution:** Use distinct customer-period activity and join periods to measure repeat activity.

</details>

## Practice

1. Modify the sample query to handle one extra row.
2. Predict the output before executing the query.
3. Explain one correctness or performance failure mode.

## Summary

- Customer retention queries measure whether a customer returns in a later period after an initial activity, with precise definitions of cohort, active status and observation window.
- Count customers active in January who also purchased in February.
