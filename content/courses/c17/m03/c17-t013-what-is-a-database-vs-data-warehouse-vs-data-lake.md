---
id: c17-t013
title: "What is a database vs data warehouse vs data lake?"
status: review
sample: false
difficulty: Beginner
version: 0.9.2
updated: 2026-12-09
tags: [data-engineering, what-is-a-database-vs-data-warehouse-vs-data-lake]
objectives:
  - Explain the concept accurately.
  - Understand the technical mechanism and relevant example.
prerequisites: [c17-t012]
related: [c17-t014]
glossary: []
changelog:
  - version: 0.9.2
    date: 2026-12-09
    note: Topic-specific rewrite with diagrams, comparisons and relevant syntax.
---

## Interview Question

**What is a database vs data warehouse vs data lake?**

## Technical Definition

Operational databases serve transactions, warehouses optimize analytics, and lakes hold varied raw or processed files.

## Detailed Explanation

OLTP engines support point operations; warehouses use analytical layouts; lakes separate low-cost storage from compute.

**How the concept is applied:** Keep orders in OLTP, raw logs in a lake and sales aggregates in a warehouse.

## Simple Explanation

Keep orders in OLTP, raw logs in a lake and sales aggregates in a warehouse. The system performs the operation described above so that the resulting data can be used reliably by the next step.

## Why It Matters

Operational databases serve transactions, warehouses optimize analytics, and lakes hold varied raw or processed files. In a production data pipeline, this affects correctness, scalability, maintainability or the ability to recover from failures.

## How It Works Internally

1. **Input:** Keep orders in OLTP, raw logs in a lake and sales aggregates in a warehouse.
2. **Mechanism:** OLTP engines support point operations; warehouses use analytical layouts; lakes separate low-cost storage from compute.
3. **Result:** The data is stored, transformed, delivered or made available according to the stated operation.
4. **Validation:** Check source completeness, schema compatibility, duplicate handling and operational errors where applicable.

## Visual Explanation

This diagram shows how **What is a database vs data warehouse vs data lake?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  DB[("Database<br/>OLTP, current state")] --> DW[("Data warehouse<br/>structured, modeled, SQL")]
  DB --> DL[("Data lake<br/>raw files, any format, cheap")]
  DL --> LH[("Lakehouse<br/>lake files + ACID tables (Delta)")]
  DW -.-> LH
```

## Comparison Table

| System | Optimized for | Typical workload |
| --- | --- | --- |
| OLTP database | Transactions and point lookups | Create an order |
| Warehouse | Analytical SQL | Revenue by month |
| Data lake | Varied files at scale | Archive raw events |
| Lakehouse | Lake files plus ACID tables | Delta MERGE and BI |

## Real-World Example

Keep orders in OLTP, raw logs in a lake and sales aggregates in a warehouse.

## Common Mistakes

- Assuming that moving records guarantees their accuracy or completeness.
- Ignoring schema evolution, retries or duplicate records.
- Confusing a conceptual architecture with a particular product implementation.

## Troubleshooting

Start with the input and expected output in this lesson. Inspect record counts, schema, relevant keys, permissions and logs. Test the transformation or retrieval step on a small dataset, then rerun safely after identifying the cause.

## Interview Questions

### Q: What is a database vs data warehouse vs data lake?
> level: Basic | type: Definition

Operational databases serve transactions, warehouses optimize analytics, and lakes hold varied raw or processed files.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

OLTP engines support point operations; warehouses use analytical layouts; lakes separate low-cost storage from compute.

### Q: Give a production example.
> level: Advanced | type: Scenario-based

Keep orders in OLTP, raw logs in a lake and sales aggregates in a warehouse.

## Check Your Understanding

<details>
<summary>What does this concept do, and where is it used?</summary>

**Answer:** Operational databases serve transactions, warehouses optimize analytics, and lakes hold varied raw or processed files. **Example:** Keep orders in OLTP, raw logs in a lake and sales aggregates in a warehouse.

</details>

## Practice

1. Describe the input, processing step and output of this example.
2. Identify a data-quality check appropriate to the concept.
3. Explain how you would safely recover from a partial failure.

## Summary

- Operational databases serve transactions, warehouses optimize analytics, and lakes hold varied raw or processed files.
- OLTP engines support point operations; warehouses use analytical layouts; lakes separate low-cost storage from compute.
