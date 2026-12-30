---
id: c17-t029
title: "What is ELT?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.2
updated: 2026-12-09
tags: [data-engineering, what-is-elt]
objectives:
  - Explain the concept accurately.
  - Understand the technical mechanism and relevant example.
prerequisites: [c17-t028]
related: [c17-t030]
glossary: []
changelog:
  - version: 0.9.2
    date: 2026-12-09
    note: Topic-specific rewrite with diagrams, comparisons and relevant syntax.
---

## Interview Question

**What is ELT?**

## Technical Definition

ELT means Extract, Load, Transform: raw data is loaded first, then transformed using the target platform.

## Detailed Explanation

The target lakehouse or warehouse executes SQL or Spark transformations on landed data.

**How the concept is applied:** Land raw JSON in Bronze, then build Silver and Gold Delta tables.

## Simple Explanation

Land raw JSON in Bronze, then build Silver and Gold Delta tables. The system performs the operation described above so that the resulting data can be used reliably by the next step.

## Why It Matters

ELT means Extract, Load, Transform: raw data is loaded first, then transformed using the target platform. In a production data pipeline, this affects correctness, scalability, maintainability or the ability to recover from failures.

## How It Works Internally

1. **Input:** Land raw JSON in Bronze, then build Silver and Gold Delta tables.
2. **Mechanism:** The target lakehouse or warehouse executes SQL or Spark transformations on landed data.
3. **Result:** The data is stored, transformed, delivered or made available according to the stated operation.
4. **Validation:** Check source completeness, schema compatibility, duplicate handling and operational errors where applicable.

## Visual Explanation

This diagram shows how **What is ELT?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

| Step | ELT | Example |
| --- | --- | --- |
| Extract | Read source | Orders API |
| Load | Land raw | Bronze |
| Transform | Process in target | Silver/Gold |

## Real-World Example

Land raw JSON in Bronze, then build Silver and Gold Delta tables.

## SQL Syntax and Verified Output

```sql
CREATE TABLE Bronze(id INTEGER,amount TEXT); INSERT INTO Bronze VALUES(1,"50"),(2,"70"); SELECT SUM(CAST(amount AS INTEGER)) FROM Bronze;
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

### Q: What is ELT?
> level: Basic | type: Definition

ELT means Extract, Load, Transform: raw data is loaded first, then transformed using the target platform.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

The target lakehouse or warehouse executes SQL or Spark transformations on landed data.

### Q: Give a production example.
> level: Advanced | type: Scenario-based

Land raw JSON in Bronze, then build Silver and Gold Delta tables.

## Check Your Understanding

<details>
<summary>What does this concept do, and where is it used?</summary>

**Answer:** ELT means Extract, Load, Transform: raw data is loaded first, then transformed using the target platform. **Example:** Land raw JSON in Bronze, then build Silver and Gold Delta tables.

</details>

## Practice

1. Describe the input, processing step and output of this example.
2. Identify a data-quality check appropriate to the concept.
3. Explain how you would safely recover from a partial failure.

## Summary

- ELT means Extract, Load, Transform: raw data is loaded first, then transformed using the target platform.
- The target lakehouse or warehouse executes SQL or Spark transformations on landed data.
