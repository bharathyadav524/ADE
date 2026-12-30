---
id: c18-t043
title: "Data profiling queries"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [advanced-sql, data-engineering, data-profiling-queries]
objectives:
  - Explain the concept in a concise technical interview answer.
  - Trace the query and verify its output.
prerequisites: [c18-t042]
related: [c18-t044]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific SQL course draft; platform and visual review pending.
---

## Interview Question

**Data profiling queries**

## Short Interview Definition

Data profiling queries summarize distributions, missingness, uniqueness, ranges and common values to identify quality issues.

## Technical Definition

Data profiling queries summarize distributions, missingness, uniqueness, ranges and common values to identify quality issues.

## Detailed Explanation

Use COUNT, COUNT(DISTINCT), MIN, MAX and conditional aggregates to create a baseline.

**Worked situation:** Profile missing amounts and distinct customer counts.

## Simple Explanation

Profile missing amounts and distinct customer counts. The important point is to identify the input rows, which SQL rule changes or selects them, and which rows appear in the result.

## Why It Matters

Data profiling queries summarize distributions, missingness, uniqueness, ranges and common values to identify quality issues. This affects correctness, scalability, history preservation or data quality in a production data pipeline.

## How It Works Internally

1. **Input:** Profile missing amounts and distinct customer counts.
2. **SQL rule:** Use COUNT, COUNT(DISTINCT), MIN, MAX and conditional aggregates to create a baseline.
3. **Result:** Compare the returned rows with the defined business key, grouping, ordering or predicate.
4. **Validation:** Check duplicates, NULL handling, tie-breakers, transaction boundaries and engine-specific behavior.

## Visual Explanation

Concept map for **Data profiling queries**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Advanced SQL for Data Engineering<br/>module: Data Quality with SQL"] --> T(["Data profiling queries"])
  T --> D["What it is<br/>Data profiling queries summarize<br/>distributions, missingness,<br/>uniqueness, ranges and common<br/>values to identify quality ..."]
  T --> W["Why it matters<br/>Data profiling queries summarize<br/>distributions, missingness,<br/>uniqueness, ranges and common<br/>values ..."]
  D --> E["Real example<br/>Profile missing amounts and<br/>distinct customer counts."]
  D --> M["Watch out<br/>Assuming SQL result rows are<br/>ordered without ORDER BY."]
```

## Real-World Example

Profile missing amounts and distinct customer counts.

## SQL Syntax and Worked Example

**Dialect:** Executed using SQLite on the small sample database described below.

The sample database contains three customers (Asha, Ravi and Meera), three orders (amounts 200, 300 and 150), and small additional test tables for the relevant topics. The following SQL was executed in a fresh in-memory database:

```sql
SELECT COUNT(*),COUNT(DISTINCT customer_id),MIN(amount),MAX(amount) FROM Orders;
```

## Verified Query Output

```text
3 | 2 | 150 | 300
```

## Common Mistakes

- Assuming SQL result rows are ordered without ORDER BY.
- Ignoring NULLs, duplicate keys, ties or transaction boundaries.
- Treating a SQLite illustration as verified production SQL for every database dialect.

## Troubleshooting

Start with sample input rows and the expected result. Inspect join keys, filters, types, execution plans and row counts. Use a transaction and rollback for test modifications, and compare outputs against a known baseline.

## Interview Questions

### Q: Data profiling queries
> level: Basic | type: Definition

Data profiling queries summarize distributions, missingness, uniqueness, ranges and common values to identify quality issues.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Use COUNT, COUNT(DISTINCT), MIN, MAX and conditional aggregates to create a baseline.

### Q: What would you check in production?
> level: Advanced | type: Scenario-based

Profile missing amounts and distinct customer counts. Verify correctness, performance and the applicable SQL dialect before release.

## Check Your Understanding

<details>
<summary>What does this concept do and what can go wrong?</summary>

**Answer:** Data profiling queries summarize distributions, missingness, uniqueness, ranges and common values to identify quality issues. **Caution:** Use COUNT, COUNT(DISTINCT), MIN, MAX and conditional aggregates to create a baseline.

</details>

## Practice

1. Modify the sample query to handle one extra row.
2. Predict the output before executing the query.
3. Explain one correctness or performance failure mode.

## Summary

- Data profiling queries summarize distributions, missingness, uniqueness, ranges and common values to identify quality issues.
- Profile missing amounts and distinct customer counts.
