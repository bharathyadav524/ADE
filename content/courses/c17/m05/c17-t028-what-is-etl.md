---
id: c17-t028
title: "What is ETL?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.2
updated: 2026-12-09
tags: [data-engineering, what-is-etl]
objectives:
  - Explain the concept accurately.
  - Understand the technical mechanism and relevant example.
prerequisites: [c17-t027]
related: [c17-t029]
glossary: []
changelog:
  - version: 0.9.2
    date: 2026-12-09
    note: Topic-specific rewrite with diagrams, comparisons and relevant syntax.
---

## Interview Question

**What is ETL?**

## Technical Definition

ETL means Extract, Transform, Load: source data is transformed before it is loaded into the target.

## Detailed Explanation

An external processing layer validates and reshapes records before target insertion.

**How the concept is applied:** Extract orders, normalize currency, then load clean rows into a warehouse.

## Simple Explanation

Extract orders, normalize currency, then load clean rows into a warehouse. The system performs the operation described above so that the resulting data can be used reliably by the next step.

## Why It Matters

ETL means Extract, Transform, Load: source data is transformed before it is loaded into the target. In a production data pipeline, this affects correctness, scalability, maintainability or the ability to recover from failures.

## How It Works Internally

1. **Input:** Extract orders, normalize currency, then load clean rows into a warehouse.
2. **Mechanism:** An external processing layer validates and reshapes records before target insertion.
3. **Result:** The data is stored, transformed, delivered or made available according to the stated operation.
4. **Validation:** Check source completeness, schema compatibility, duplicate handling and operational errors where applicable.

## Visual Explanation

This diagram shows how **What is ETL?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  subgraph ETL["ETL"]
    E1["Extract"] --> T1["Transform on ETL server"] --> L1["Load clean data"]
  end
  subgraph ELT["ELT"]
    E2["Extract"] --> L2["Load raw into lake/warehouse"] --> T2["Transform with SQL / Spark there"]
  end
```

## Comparison Table

| Step | ETL | Example |
| --- | --- | --- |
| Extract | Read source | Orders API |
| Transform | Clean before target | Cast amounts |
| Load | Write curated data | Warehouse table |

## Real-World Example

Extract orders, normalize currency, then load clean rows into a warehouse.

## SQL Syntax and Verified Output

```sql
CREATE TABLE CleanOrders(id INTEGER PRIMARY KEY,amount INTEGER); INSERT INTO CleanOrders VALUES(1,50),(2,70); SELECT SUM(amount) FROM CleanOrders;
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

### Q: What is ETL?
> level: Basic | type: Definition

ETL means Extract, Transform, Load: source data is transformed before it is loaded into the target.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

An external processing layer validates and reshapes records before target insertion.

### Q: Give a production example.
> level: Advanced | type: Scenario-based

Extract orders, normalize currency, then load clean rows into a warehouse.

## Check Your Understanding

<details>
<summary>What does this concept do, and where is it used?</summary>

**Answer:** ETL means Extract, Transform, Load: source data is transformed before it is loaded into the target. **Example:** Extract orders, normalize currency, then load clean rows into a warehouse.

</details>

## Practice

1. Describe the input, processing step and output of this example.
2. Identify a data-quality check appropriate to the concept.
3. Explain how you would safely recover from a partial failure.

## Summary

- ETL means Extract, Transform, Load: source data is transformed before it is loaded into the target.
- An external processing layer validates and reshapes records before target insertion.
