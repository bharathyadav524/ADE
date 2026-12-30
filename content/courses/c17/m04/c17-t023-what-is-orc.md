---
id: c17-t023
title: "What is ORC?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.2
updated: 2026-12-09
tags: [data-engineering, what-is-orc]
objectives:
  - Explain the concept accurately.
  - Understand the technical mechanism and relevant example.
prerequisites: [c17-t022]
related: [c17-t024]
glossary: []
changelog:
  - version: 0.9.2
    date: 2026-12-09
    note: Topic-specific rewrite with diagrams, comparisons and relevant syntax.
---

## Interview Question

**What is ORC?**

## Technical Definition

ORC is a columnar file format with compression and indexing features optimized for analytical scans.

## Detailed Explanation

Files contain stripes and column streams with statistics enabling selective reads.

**How the concept is applied:** A Hive engine scans ORC columns region and revenue.

## Simple Explanation

A Hive engine scans ORC columns region and revenue. The system performs the operation described above so that the resulting data can be used reliably by the next step.

## Why It Matters

ORC is a columnar file format with compression and indexing features optimized for analytical scans. In a production data pipeline, this affects correctness, scalability, maintainability or the ability to recover from failures.

## How It Works Internally

1. **Input:** A Hive engine scans ORC columns region and revenue.
2. **Mechanism:** Files contain stripes and column streams with statistics enabling selective reads.
3. **Result:** The data is stored, transformed, delivered or made available according to the stated operation.
4. **Validation:** Check source completeness, schema compatibility, duplicate handling and operational errors where applicable.

## Comparison Table

| Property | ORC | Implication |
| --- | --- | --- |
| Layout | Columnar stripes | Efficient scans |
| Metadata | Statistics/indexes | Pruning opportunities |

## Visual Explanation

This diagram shows how **What is ORC?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  subgraph ROW["Row-based (CSV, Avro)"]
    R1["1, Asha, 500"]
    R2["2, Ravi, 300"]
  end
  subgraph COL["Columnar (Parquet, ORC)"]
    C1["id: 1, 2"]
    C2["name: Asha, Ravi"]
    C3["amount: 500, 300"]
  end
  Q["SUM(amount)"] -->|"reads only amount column"| C3
```

## Real-World Example

A Hive engine scans ORC columns region and revenue.

## Common Mistakes

- Assuming that moving records guarantees their accuracy or completeness.
- Ignoring schema evolution, retries or duplicate records.
- Confusing a conceptual architecture with a particular product implementation.

## Troubleshooting

Start with the input and expected output in this lesson. Inspect record counts, schema, relevant keys, permissions and logs. Test the transformation or retrieval step on a small dataset, then rerun safely after identifying the cause.

## Interview Questions

### Q: What is ORC?
> level: Basic | type: Definition

ORC is a columnar file format with compression and indexing features optimized for analytical scans.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Files contain stripes and column streams with statistics enabling selective reads.

### Q: Give a production example.
> level: Advanced | type: Scenario-based

A Hive engine scans ORC columns region and revenue.

## Check Your Understanding

<details>
<summary>What does this concept do, and where is it used?</summary>

**Answer:** ORC is a columnar file format with compression and indexing features optimized for analytical scans. **Example:** A Hive engine scans ORC columns region and revenue.

</details>

## Practice

1. Describe the input, processing step and output of this example.
2. Identify a data-quality check appropriate to the concept.
3. Explain how you would safely recover from a partial failure.

## Summary

- ORC is a columnar file format with compression and indexing features optimized for analytical scans.
- Files contain stripes and column streams with statistics enabling selective reads.
