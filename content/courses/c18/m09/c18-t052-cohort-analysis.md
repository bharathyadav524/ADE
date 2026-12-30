---
id: c18-t052
title: "Cohort analysis"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [advanced-sql, data-engineering, cohort-analysis]
objectives:
  - Explain the concept in a concise technical interview answer.
  - Trace the query and verify its output.
prerequisites: [c18-t051]
related: [c18-t053]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific SQL course draft; platform and visual review pending.
---

## Interview Question

**Cohort analysis**

## Short Interview Definition

Cohort analysis groups entities by a shared starting period and tracks their behavior in later periods.

## Technical Definition

Cohort analysis groups entities by a shared starting period and tracks their behavior in later periods.

## Detailed Explanation

Derive cohort month from first activity and compute retention by months since cohort start.

**Worked situation:** Compare repeat purchase rates of January and February signup cohorts.

## Simple Explanation

Compare repeat purchase rates of January and February signup cohorts. The important point is to identify the input rows, which SQL rule changes or selects them, and which rows appear in the result.

## Why It Matters

Cohort analysis groups entities by a shared starting period and tracks their behavior in later periods. This affects correctness, scalability, history preservation or data quality in a production data pipeline.

## How It Works Internally

1. **Input:** Compare repeat purchase rates of January and February signup cohorts.
2. **SQL rule:** Derive cohort month from first activity and compute retention by months since cohort start.
3. **Result:** Compare the returned rows with the defined business key, grouping, ordering or predicate.
4. **Validation:** Check duplicates, NULL handling, tie-breakers, transaction boundaries and engine-specific behavior.

## Visual Explanation

Concept map for **Cohort analysis**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Advanced SQL for Data Engineering<br/>module: SQL Interview Scenarios"] --> T(["Cohort analysis"])
  T --> D["What it is<br/>Cohort analysis groups entities by<br/>a shared starting period and<br/>tracks their behavior in later<br/>periods."]
  T --> W["Why it matters<br/>Cohort analysis groups entities by<br/>a shared starting period and<br/>tracks their behavior in later ..."]
  D --> E["Real example<br/>Compare repeat purchase rates of<br/>January and February signup<br/>cohorts."]
  D --> M["Watch out<br/>Assuming SQL result rows are<br/>ordered without ORDER BY."]
```

## Real-World Example

Compare repeat purchase rates of January and February signup cohorts.

## SQL Syntax and Worked Example

**Dialect:** Executed using SQLite on the small sample database described below.

The sample database contains three customers (Asha, Ravi and Meera), three orders (amounts 200, 300 and 150), and small additional test tables for the relevant topics. The following SQL was executed in a fresh in-memory database:

```sql
SELECT customer_id,MIN(month) cohort_month FROM Orders GROUP BY customer_id ORDER BY customer_id;
```

## Verified Query Output

```text
1 | 1
2 | 1
```

## Common Mistakes

- Assuming SQL result rows are ordered without ORDER BY.
- Ignoring NULLs, duplicate keys, ties or transaction boundaries.
- Treating a SQLite illustration as verified production SQL for every database dialect.

## Troubleshooting

Start with sample input rows and the expected result. Inspect join keys, filters, types, execution plans and row counts. Use a transaction and rollback for test modifications, and compare outputs against a known baseline.

## Interview Questions

### Q: Cohort analysis
> level: Basic | type: Definition

Cohort analysis groups entities by a shared starting period and tracks their behavior in later periods.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Derive cohort month from first activity and compute retention by months since cohort start.

### Q: What would you check in production?
> level: Advanced | type: Scenario-based

Compare repeat purchase rates of January and February signup cohorts. Verify correctness, performance and the applicable SQL dialect before release.

## Check Your Understanding

<details>
<summary>What does this concept do and what can go wrong?</summary>

**Answer:** Cohort analysis groups entities by a shared starting period and tracks their behavior in later periods. **Caution:** Derive cohort month from first activity and compute retention by months since cohort start.

</details>

## Practice

1. Modify the sample query to handle one extra row.
2. Predict the output before executing the query.
3. Explain one correctness or performance failure mode.

## Summary

- Cohort analysis groups entities by a shared starting period and tracks their behavior in later periods.
- Compare repeat purchase rates of January and February signup cohorts.
