---
id: c17-t037
title: "What is Data Mesh?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.2
updated: 2026-12-09
tags: [data-engineering, what-is-data-mesh]
objectives:
  - Explain the concept accurately.
  - Understand the technical mechanism and relevant example.
prerequisites: [c17-t036]
related: [c17-t038]
glossary: []
changelog:
  - version: 0.9.2
    date: 2026-12-09
    note: Topic-specific rewrite with diagrams, comparisons and relevant syntax.
---

## Interview Question

**What is Data Mesh?**

## Technical Definition

Data Mesh is a domain-oriented operating model where teams own discoverable, governed data products supported by shared infrastructure.

## Detailed Explanation

Domain owners define quality contracts and metadata; federated governance sets cross-domain rules.

**How the concept is applied:** Sales owns a documented sales-orders data product with an SLA.

## Simple Explanation

Sales owns a documented sales-orders data product with an SLA. The system performs the operation described above so that the resulting data can be used reliably by the next step.

## Why It Matters

Data Mesh is a domain-oriented operating model where teams own discoverable, governed data products supported by shared infrastructure. In a production data pipeline, this affects correctness, scalability, maintainability or the ability to recover from failures.

## How It Works Internally

1. **Input:** Sales owns a documented sales-orders data product with an SLA.
2. **Mechanism:** Domain owners define quality contracts and metadata; federated governance sets cross-domain rules.
3. **Result:** The data is stored, transformed, delivered or made available according to the stated operation.
4. **Validation:** Check source completeness, schema compatibility, duplicate handling and operational errors where applicable.

## Visual Explanation

This diagram shows how **What is Data Mesh?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  P["self-serve data platform"] --> D1["Sales domain<br/>owns sales data product"]
  P --> D2["Finance domain<br/>owns finance data product"]
  P --> D3["HR domain"]
  G["federated governance"] -.-> D1
  G -.-> D2
  G -.-> D3
```

## Real-World Example

Sales owns a documented sales-orders data product with an SLA.

## Common Mistakes

- Assuming that moving records guarantees their accuracy or completeness.
- Ignoring schema evolution, retries or duplicate records.
- Confusing a conceptual architecture with a particular product implementation.

## Troubleshooting

Start with the input and expected output in this lesson. Inspect record counts, schema, relevant keys, permissions and logs. Test the transformation or retrieval step on a small dataset, then rerun safely after identifying the cause.

## Interview Questions

### Q: What is Data Mesh?
> level: Basic | type: Definition

Data Mesh is a domain-oriented operating model where teams own discoverable, governed data products supported by shared infrastructure.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Domain owners define quality contracts and metadata; federated governance sets cross-domain rules.

### Q: Give a production example.
> level: Advanced | type: Scenario-based

Sales owns a documented sales-orders data product with an SLA.

## Check Your Understanding

<details>
<summary>What does this concept do, and where is it used?</summary>

**Answer:** Data Mesh is a domain-oriented operating model where teams own discoverable, governed data products supported by shared infrastructure. **Example:** Sales owns a documented sales-orders data product with an SLA.

</details>

## Practice

1. Describe the input, processing step and output of this example.
2. Identify a data-quality check appropriate to the concept.
3. Explain how you would safely recover from a partial failure.

## Summary

- Data Mesh is a domain-oriented operating model where teams own discoverable, governed data products supported by shared infrastructure.
- Domain owners define quality contracts and metadata; federated governance sets cross-domain rules.
