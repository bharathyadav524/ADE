---
id: c17-t015
title: "What is row vs columnar storage?"
status: review
sample: false
difficulty: Beginner
version: 0.9.2
updated: 2026-12-09
tags: [data-engineering, what-is-row-vs-columnar-storage]
objectives:
  - Explain the concept accurately.
  - Understand the technical mechanism and relevant example.
prerequisites: [c17-t014]
related: [c17-t016]
glossary: []
changelog:
  - version: 0.9.2
    date: 2026-12-09
    note: Topic-specific rewrite with diagrams, comparisons and relevant syntax.
---

## Interview Question

**What is row vs columnar storage?**

## Technical Definition

Row storage groups fields by record, while columnar storage groups values by column for efficient scans and compression.

## Detailed Explanation

Row access reads nearby values for one record; columnar readers skip unused columns and often row groups.

**How the concept is applied:** A SELECT of amount from a 50-column Parquet table can avoid reading the other 49 columns.

## Simple Explanation

A SELECT of amount from a 50-column Parquet table can avoid reading the other 49 columns. The system performs the operation described above so that the resulting data can be used reliably by the next step.

## Why It Matters

Row storage groups fields by record, while columnar storage groups values by column for efficient scans and compression. In a production data pipeline, this affects correctness, scalability, maintainability or the ability to recover from failures.

## How It Works Internally

1. **Input:** A SELECT of amount from a 50-column Parquet table can avoid reading the other 49 columns.
2. **Mechanism:** Row access reads nearby values for one record; columnar readers skip unused columns and often row groups.
3. **Result:** The data is stored, transformed, delivered or made available according to the stated operation.
4. **Validation:** Check source completeness, schema compatibility, duplicate handling and operational errors where applicable.

## Visual Explanation

This diagram shows how **What is row vs columnar storage?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

## Comparison Table

| Layout | Strength | Trade-off |
| --- | --- | --- |
| Row | Read/write a whole record | Analytical column scans can be costly |
| Columnar | Scan few columns efficiently | Row-level updates need special handling |

## Real-World Example

A SELECT of amount from a 50-column Parquet table can avoid reading the other 49 columns.

## SQL Syntax and Verified Output

```sql
CREATE TABLE Orders(id INTEGER, amount INTEGER); INSERT INTO Orders VALUES(1,50),(2,70); SELECT SUM(amount) FROM Orders;
```

**Executed with SQLite:**

```text
120
```

## Common Mistakes

- Assuming that moving records guarantees their accuracy or completeness.
- Ignoring schema evolution, retries or duplicate records.
- Confusing a conceptual architecture with a particular product implementation.

## Troubleshooting

Start with the input and expected output in this lesson. Inspect record counts, schema, relevant keys, permissions and logs. Test the transformation or retrieval step on a small dataset, then rerun safely after identifying the cause.

## Interview Questions

### Q: What is row vs columnar storage?
> level: Basic | type: Definition

Row storage groups fields by record, while columnar storage groups values by column for efficient scans and compression.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Row access reads nearby values for one record; columnar readers skip unused columns and often row groups.

### Q: Give a production example.
> level: Advanced | type: Scenario-based

A SELECT of amount from a 50-column Parquet table can avoid reading the other 49 columns.

## Check Your Understanding

<details>
<summary>What does this concept do, and where is it used?</summary>

**Answer:** Row storage groups fields by record, while columnar storage groups values by column for efficient scans and compression. **Example:** A SELECT of amount from a 50-column Parquet table can avoid reading the other 49 columns.

</details>

## Practice

1. Describe the input, processing step and output of this example.
2. Identify a data-quality check appropriate to the concept.
3. Explain how you would safely recover from a partial failure.

## Summary

- Row storage groups fields by record, while columnar storage groups values by column for efficient scans and compression.
- Row access reads nearby values for one record; columnar readers skip unused columns and often row groups.
