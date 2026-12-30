---
id: c17-t038
title: "What is Data Fabric?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.2
updated: 2026-12-09
tags: [data-engineering, what-is-data-fabric]
objectives:
  - Explain the concept accurately.
  - Understand the technical mechanism and relevant example.
prerequisites: [c17-t037]
related: [c17-t039]
glossary: []
changelog:
  - version: 0.9.2
    date: 2026-12-09
    note: Topic-specific rewrite with diagrams, comparisons and relevant syntax.
---

## Interview Question

**What is Data Fabric?**

## Technical Definition

Data Fabric is an architectural approach connecting distributed data through metadata, governance, integration and automation.

## Detailed Explanation

A metadata layer catalogs relationships and enables policy-aware access across platforms.

**How the concept is applied:** Discover a customer dataset across Azure and on-premises systems using shared metadata.

## Simple Explanation

Discover a customer dataset across Azure and on-premises systems using shared metadata. The system performs the operation described above so that the resulting data can be used reliably by the next step.

## Why It Matters

Data Fabric is an architectural approach connecting distributed data through metadata, governance, integration and automation. In a production data pipeline, this affects correctness, scalability, maintainability or the ability to recover from failures.

## How It Works Internally

1. **Input:** Discover a customer dataset across Azure and on-premises systems using shared metadata.
2. **Mechanism:** A metadata layer catalogs relationships and enables policy-aware access across platforms.
3. **Result:** The data is stored, transformed, delivered or made available according to the stated operation.
4. **Validation:** Check source completeness, schema compatibility, duplicate handling and operational errors where applicable.

## Visual Explanation

This diagram shows how **What is Data Fabric?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  P["self-serve data platform"] --> D1["Sales domain<br/>owns sales data product"]
  P --> D2["Finance domain<br/>owns finance data product"]
  P --> D3["HR domain"]
  G["federated governance"] -.-> D1
  G -.-> D2
  G -.-> D3
```

## Worked Example Table

| Input or component | Operation | Result |
|---|---|---|
| What is Data Fabric? | A metadata layer catalogs relationships and enables policy-aware access across platforms. | Discover a customer dataset across Azure and on-premises systems using shared metadata. |

## Real-World Example

Discover a customer dataset across Azure and on-premises systems using shared metadata.

## Common Mistakes

- Assuming that moving records guarantees their accuracy or completeness.
- Ignoring schema evolution, retries or duplicate records.
- Confusing a conceptual architecture with a particular product implementation.

## Troubleshooting

Start with the input and expected output in this lesson. Inspect record counts, schema, relevant keys, permissions and logs. Test the transformation or retrieval step on a small dataset, then rerun safely after identifying the cause.

## Interview Questions

### Q: What is Data Fabric?
> level: Basic | type: Definition

Data Fabric is an architectural approach connecting distributed data through metadata, governance, integration and automation.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

A metadata layer catalogs relationships and enables policy-aware access across platforms.

### Q: Give a production example.
> level: Advanced | type: Scenario-based

Discover a customer dataset across Azure and on-premises systems using shared metadata.

## Check Your Understanding

<details>
<summary>What does this concept do, and where is it used?</summary>

**Answer:** Data Fabric is an architectural approach connecting distributed data through metadata, governance, integration and automation. **Example:** Discover a customer dataset across Azure and on-premises systems using shared metadata.

</details>

## Practice

1. Describe the input, processing step and output of this example.
2. Identify a data-quality check appropriate to the concept.
3. Explain how you would safely recover from a partial failure.

## Summary

- Data Fabric is an architectural approach connecting distributed data through metadata, governance, integration and automation.
- A metadata layer catalogs relationships and enables policy-aware access across platforms.
