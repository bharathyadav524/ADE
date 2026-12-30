---
id: c18-t039
title: "Row count reconciliation"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [advanced-sql, data-engineering, row-count-reconciliation]
objectives:
  - Explain the concept in a concise technical interview answer.
  - Trace the query and verify its output.
prerequisites: [c18-t038]
related: [c18-t040]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific SQL course draft; platform and visual review pending.
---

## Interview Question

**Row count reconciliation**

## Short Interview Definition

Row-count reconciliation compares source, accepted, rejected and target record counts to detect loss, duplication or unexpected filtering.

## Technical Definition

Row-count reconciliation compares source, accepted, rejected and target record counts to detect loss, duplication or unexpected filtering.

## Detailed Explanation

Record counts by batch and business key; investigate mismatches rather than forcing equality when legitimate filters exist.

**Worked situation:** 100 source rows = 97 accepted + 3 rejected.

## Simple Explanation

100 source rows = 97 accepted + 3 rejected. The important point is to identify the input rows, which SQL rule changes or selects them, and which rows appear in the result.

## Why It Matters

Row-count reconciliation compares source, accepted, rejected and target record counts to detect loss, duplication or unexpected filtering. This affects correctness, scalability, history preservation or data quality in a production data pipeline.

## How It Works Internally

1. **Input:** 100 source rows = 97 accepted + 3 rejected.
2. **SQL rule:** Record counts by batch and business key; investigate mismatches rather than forcing equality when legitimate filters exist.
3. **Result:** Compare the returned rows with the defined business key, grouping, ordering or predicate.
4. **Validation:** Check duplicates, NULL handling, tie-breakers, transaction boundaries and engine-specific behavior.

## Visual Explanation

This diagram shows how **Row count reconciliation** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC[("source: 10,000 rows<br/>sum 5.2M")] --> CMP{"match?"}
  TGT[("target: 10,000 rows<br/>sum 5.2M")] --> CMP
  CMP -->|"yes"| OK["publish"]
  CMP -->|"no"| AL["alert + block downstream"]
```

## Real-World Example

100 source rows = 97 accepted + 3 rejected.

## SQL Syntax and Worked Example

**Dialect:** Executed using SQLite on the small sample database described below.

The sample database contains three customers (Asha, Ravi and Meera), three orders (amounts 200, 300 and 150), and small additional test tables for the relevant topics. The following SQL was executed in a fresh in-memory database:

```sql
SELECT (SELECT COUNT(*) FROM Staging) source_count,(SELECT COUNT(*) FROM Orders) target_count;
```

## Verified Query Output

```text
3 | 3
```

## Common Mistakes

- Assuming SQL result rows are ordered without ORDER BY.
- Ignoring NULLs, duplicate keys, ties or transaction boundaries.
- Treating a SQLite illustration as verified production SQL for every database dialect.

## Troubleshooting

Start with sample input rows and the expected result. Inspect join keys, filters, types, execution plans and row counts. Use a transaction and rollback for test modifications, and compare outputs against a known baseline.

## Interview Questions

### Q: Row count reconciliation
> level: Basic | type: Definition

Row-count reconciliation compares source, accepted, rejected and target record counts to detect loss, duplication or unexpected filtering.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Record counts by batch and business key; investigate mismatches rather than forcing equality when legitimate filters exist.

### Q: What would you check in production?
> level: Advanced | type: Scenario-based

100 source rows = 97 accepted + 3 rejected. Verify correctness, performance and the applicable SQL dialect before release.

## Check Your Understanding

<details>
<summary>What does this concept do and what can go wrong?</summary>

**Answer:** Row-count reconciliation compares source, accepted, rejected and target record counts to detect loss, duplication or unexpected filtering. **Caution:** Record counts by batch and business key; investigate mismatches rather than forcing equality when legitimate filters exist.

</details>

## Practice

1. Modify the sample query to handle one extra row.
2. Predict the output before executing the query.
3. Explain one correctness or performance failure mode.

## Summary

- Row-count reconciliation compares source, accepted, rejected and target record counts to detect loss, duplication or unexpected filtering.
- 100 source rows = 97 accepted + 3 rejected.
