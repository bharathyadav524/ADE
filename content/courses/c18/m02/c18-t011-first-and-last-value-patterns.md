---
id: c18-t011
title: "First and last value patterns"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [advanced-sql, data-engineering, first-and-last-value-patterns]
objectives:
  - Explain the concept in a concise technical interview answer.
  - Trace the query and verify its output.
prerequisites: [c18-t010]
related: [c18-t012]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific SQL course draft; platform and visual review pending.
---

## Interview Question

**First and last value patterns**

## Short Interview Definition

FIRST_VALUE and LAST_VALUE are window functions returning the first or last value within a window frame; LAST_VALUE requires care with default frames.

## Technical Definition

FIRST_VALUE and LAST_VALUE are window functions returning the first or last value within a window frame; LAST_VALUE requires care with default frames.

## Detailed Explanation

An explicit frame ending at UNBOUNDED FOLLOWING is often needed for the true last value in a partition.

**Worked situation:** Show each customer's first and last order amounts.

## Simple Explanation

Show each customer's first and last order amounts. The important point is to identify the input rows, which SQL rule changes or selects them, and which rows appear in the result.

## Why It Matters

FIRST_VALUE and LAST_VALUE are window functions returning the first or last value within a window frame; LAST_VALUE requires care with default frames. This affects correctness, scalability, history preservation or data quality in a production data pipeline.

## How It Works Internally

1. **Input:** Show each customer's first and last order amounts.
2. **SQL rule:** An explicit frame ending at UNBOUNDED FOLLOWING is often needed for the true last value in a partition.
3. **Result:** Compare the returned rows with the defined business key, grouping, ordering or predicate.
4. **Validation:** Check duplicates, NULL handling, tie-breakers, transaction boundaries and engine-specific behavior.

## Visual Explanation

Concept map for **First and last value patterns**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Advanced SQL for Data Engineering<br/>module: Advanced Window Functions"] --> T(["First and last value<br/>patterns"])
  T --> D["What it is<br/>FIRST_VALUE and LAST_VALUE are<br/>window functions returning the<br/>first or last value within a<br/>window frame, LAST_VALUE ..."]
  T --> W["Why it matters<br/>FIRST_VALUE and LAST_VALUE are<br/>window functions returning the<br/>first or last value within a<br/>window ..."]
  D --> E["Real example<br/>Show each customer's first and<br/>last order amounts."]
  D --> M["Watch out<br/>Assuming SQL result rows are<br/>ordered without ORDER BY."]
```

## Real-World Example

Show each customer's first and last order amounts.

## SQL Syntax and Worked Example

**Dialect:** Executed using SQLite on the small sample database described below.

The sample database contains three customers (Asha, Ravi and Meera), three orders (amounts 200, 300 and 150), and small additional test tables for the relevant topics. The following SQL was executed in a fresh in-memory database:

```sql
SELECT customer_id,amount,FIRST_VALUE(amount) OVER (PARTITION BY customer_id ORDER BY id) first_amt,LAST_VALUE(amount) OVER (PARTITION BY customer_id ORDER BY id ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) last_amt FROM Orders ORDER BY id;
```

## Verified Query Output

```text
1 | 200 | 200 | 300
1 | 300 | 200 | 300
2 | 150 | 150 | 150
```

## Common Mistakes

- Assuming SQL result rows are ordered without ORDER BY.
- Ignoring NULLs, duplicate keys, ties or transaction boundaries.
- Treating a SQLite illustration as verified production SQL for every database dialect.

## Troubleshooting

Start with sample input rows and the expected result. Inspect join keys, filters, types, execution plans and row counts. Use a transaction and rollback for test modifications, and compare outputs against a known baseline.

## Interview Questions

### Q: First and last value patterns
> level: Basic | type: Definition

FIRST_VALUE and LAST_VALUE are window functions returning the first or last value within a window frame; LAST_VALUE requires care with default frames.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

An explicit frame ending at UNBOUNDED FOLLOWING is often needed for the true last value in a partition.

### Q: What would you check in production?
> level: Advanced | type: Scenario-based

Show each customer's first and last order amounts. Verify correctness, performance and the applicable SQL dialect before release.

## Check Your Understanding

<details>
<summary>What does this concept do and what can go wrong?</summary>

**Answer:** FIRST_VALUE and LAST_VALUE are window functions returning the first or last value within a window frame; LAST_VALUE requires care with default frames. **Caution:** An explicit frame ending at UNBOUNDED FOLLOWING is often needed for the true last value in a partition.

</details>

## Practice

1. Modify the sample query to handle one extra row.
2. Predict the output before executing the query.
3. Explain one correctness or performance failure mode.

## Summary

- FIRST_VALUE and LAST_VALUE are window functions returning the first or last value within a window frame; LAST_VALUE requires care with default frames.
- Show each customer's first and last order amounts.
