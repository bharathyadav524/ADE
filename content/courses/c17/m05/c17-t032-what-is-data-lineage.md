---
id: c17-t032
title: "What is data lineage?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.2
updated: 2026-12-09
tags: [data-engineering, what-is-data-lineage]
objectives:
  - Explain the concept accurately.
  - Understand the technical mechanism and relevant example.
prerequisites: [c17-t031]
related: [c17-t033]
glossary: []
changelog:
  - version: 0.9.2
    date: 2026-12-09
    note: Topic-specific rewrite with diagrams, comparisons and relevant syntax.
---

## Interview Question

**What is data lineage?**

## Technical Definition

Data lineage records how datasets and columns originate, transform and flow to downstream consumers.

## Detailed Explanation

Metadata connects source objects, pipeline runs, transformation steps and output tables.

**How the concept is applied:** Trace revenue KPI from Power BI through Gold sales to Silver orders and raw source files.

## Simple Explanation

Trace revenue KPI from Power BI through Gold sales to Silver orders and raw source files. The system performs the operation described above so that the resulting data can be used reliably by the next step.

## Why It Matters

Data lineage records how datasets and columns originate, transform and flow to downstream consumers. In a production data pipeline, this affects correctness, scalability, maintainability or the ability to recover from failures.

## How It Works Internally

1. **Input:** Trace revenue KPI from Power BI through Gold sales to Silver orders and raw source files.
2. **Mechanism:** Metadata connects source objects, pipeline runs, transformation steps and output tables.
3. **Result:** The data is stored, transformed, delivered or made available according to the stated operation.
4. **Validation:** Check source completeness, schema compatibility, duplicate handling and operational errors where applicable.

## Visual Explanation

This diagram shows how **What is data lineage?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC[("SQL / ADLS / Databricks")] --> SCAN["scan + classify (PII)"]
  SCAN --> CAT["data catalog<br/>owners, glossary, sensitivity"]
  CAT --> LIN["lineage: source -> pipeline -> report"]
  CAT --> ACC["access requests + policies"]
```

## Worked Example Table

| Input or component | Operation | Result |
|---|---|---|
| What is data lineage? | Metadata connects source objects, pipeline runs, transformation steps and output tables. | Trace revenue KPI from Power BI through Gold sales to Silver orders and raw source files. |

## Real-World Example

Trace revenue KPI from Power BI through Gold sales to Silver orders and raw source files.

## Common Mistakes

- Assuming that moving records guarantees their accuracy or completeness.
- Ignoring schema evolution, retries or duplicate records.
- Confusing a conceptual architecture with a particular product implementation.

## Troubleshooting

Start with the input and expected output in this lesson. Inspect record counts, schema, relevant keys, permissions and logs. Test the transformation or retrieval step on a small dataset, then rerun safely after identifying the cause.

## Interview Questions

### Q: What is data lineage?
> level: Basic | type: Definition

Data lineage records how datasets and columns originate, transform and flow to downstream consumers.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Metadata connects source objects, pipeline runs, transformation steps and output tables.

### Q: Give a production example.
> level: Advanced | type: Scenario-based

Trace revenue KPI from Power BI through Gold sales to Silver orders and raw source files.

## Check Your Understanding

<details>
<summary>What does this concept do, and where is it used?</summary>

**Answer:** Data lineage records how datasets and columns originate, transform and flow to downstream consumers. **Example:** Trace revenue KPI from Power BI through Gold sales to Silver orders and raw source files.

</details>

## Practice

1. Describe the input, processing step and output of this example.
2. Identify a data-quality check appropriate to the concept.
3. Explain how you would safely recover from a partial failure.

## Summary

- Data lineage records how datasets and columns originate, transform and flow to downstream consumers.
- Metadata connects source objects, pipeline runs, transformation steps and output tables.
