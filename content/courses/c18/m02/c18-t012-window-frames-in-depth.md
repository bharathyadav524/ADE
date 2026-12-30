---
id: c18-t012
title: "Window frames in depth"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [advanced-sql, data-engineering, window-frames-in-depth]
objectives:
  - Explain the concept in a concise technical interview answer.
  - Trace the query and verify its output.
prerequisites: [c18-t011]
related: [c18-t013]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific SQL course draft; platform and visual review pending.
---

## Interview Question

**Window frames in depth**

## Short Interview Definition

Window frames define which ordered rows contribute to a window calculation; ROWS counts row positions while RANGE groups peers by ordering value.

## Technical Definition

Window frames define which ordered rows contribute to a window calculation; ROWS counts row positions while RANGE groups peers by ordering value.

## Detailed Explanation

Use ROWS BETWEEN 2 PRECEDING AND CURRENT ROW for a three-row moving sum.

**Worked situation:** Compare a cumulative total with a rolling three-order total.

## Simple Explanation

Compare a cumulative total with a rolling three-order total. The important point is to identify the input rows, which SQL rule changes or selects them, and which rows appear in the result.

## Why It Matters

Window frames define which ordered rows contribute to a window calculation; ROWS counts row positions while RANGE groups peers by ordering value. This affects correctness, scalability, history preservation or data quality in a production data pipeline.

## How It Works Internally

1. **Input:** Compare a cumulative total with a rolling three-order total.
2. **SQL rule:** Use ROWS BETWEEN 2 PRECEDING AND CURRENT ROW for a three-row moving sum.
3. **Result:** Compare the returned rows with the defined business key, grouping, ordering or predicate.
4. **Validation:** Check duplicates, NULL handling, tie-breakers, transaction boundaries and engine-specific behavior.

## Visual Explanation

Concept map for **Window frames in depth**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Advanced SQL for Data Engineering<br/>module: Advanced Window Functions"] --> T(["Window frames in depth"])
  T --> D["What it is<br/>Window frames define which ordered<br/>rows contribute to a window<br/>calculation, ROWS counts row<br/>positions while RANGE ..."]
  T --> W["Why it matters<br/>Window frames define which ordered<br/>rows contribute to a window<br/>calculation, ROWS counts row ..."]
  D --> E["Real example<br/>Compare a cumulative total with a<br/>rolling three-order total."]
  D --> M["Watch out<br/>Assuming SQL result rows are<br/>ordered without ORDER BY."]
```

## Real-World Example

Compare a cumulative total with a rolling three-order total.

## SQL Syntax and Worked Example

**Dialect:** Executed using SQLite on the small sample database described below.

The sample database contains three customers (Asha, Ravi and Meera), three orders (amounts 200, 300 and 150), and small additional test tables for the relevant topics. The following SQL was executed in a fresh in-memory database:

```sql
SELECT id,SUM(amount) OVER (ORDER BY id ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) last3 FROM Orders ORDER BY id;
```

## Verified Query Output

```text
101 | 200
102 | 500
103 | 650
```

## Common Mistakes

- Assuming SQL result rows are ordered without ORDER BY.
- Ignoring NULLs, duplicate keys, ties or transaction boundaries.
- Treating a SQLite illustration as verified production SQL for every database dialect.

## Troubleshooting

Start with sample input rows and the expected result. Inspect join keys, filters, types, execution plans and row counts. Use a transaction and rollback for test modifications, and compare outputs against a known baseline.

## Interview Questions

### Q: Window frames in depth
> level: Basic | type: Definition

Window frames define which ordered rows contribute to a window calculation; ROWS counts row positions while RANGE groups peers by ordering value.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Use ROWS BETWEEN 2 PRECEDING AND CURRENT ROW for a three-row moving sum.

### Q: What would you check in production?
> level: Advanced | type: Scenario-based

Compare a cumulative total with a rolling three-order total. Verify correctness, performance and the applicable SQL dialect before release.

## Check Your Understanding

<details>
<summary>What does this concept do and what can go wrong?</summary>

**Answer:** Window frames define which ordered rows contribute to a window calculation; ROWS counts row positions while RANGE groups peers by ordering value. **Caution:** Use ROWS BETWEEN 2 PRECEDING AND CURRENT ROW for a three-row moving sum.

</details>

## Practice

1. Modify the sample query to handle one extra row.
2. Predict the output before executing the query.
3. Explain one correctness or performance failure mode.

## Summary

- Window frames define which ordered rows contribute to a window calculation; ROWS counts row positions while RANGE groups peers by ordering value.
- Compare a cumulative total with a rolling three-order total.
