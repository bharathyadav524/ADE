---
id: c17-t035
title: "What is Lambda architecture?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.2
updated: 2026-12-09
tags: [data-engineering, what-is-lambda-architecture]
objectives:
  - Explain the concept accurately.
  - Understand the technical mechanism and relevant example.
prerequisites: [c17-t034]
related: [c17-t036]
glossary: []
changelog:
  - version: 0.9.2
    date: 2026-12-09
    note: Topic-specific rewrite with diagrams, comparisons and relevant syntax.
---

## Interview Question

**What is Lambda architecture?**

## Technical Definition

Lambda architecture uses separate batch and speed processing paths, combining historical and low-latency results.

## Detailed Explanation

Batch recomputes authoritative history while a speed layer serves fresh events; reconciling paths adds complexity.

**How the concept is applied:** Nightly sales totals and live streaming counters feed one dashboard.

## Simple Explanation

Nightly sales totals and live streaming counters feed one dashboard. The system performs the operation described above so that the resulting data can be used reliably by the next step.

## Why It Matters

Lambda architecture uses separate batch and speed processing paths, combining historical and low-latency results. In a production data pipeline, this affects correctness, scalability, maintainability or the ability to recover from failures.

## How It Works Internally

1. **Input:** Nightly sales totals and live streaming counters feed one dashboard.
2. **Mechanism:** Batch recomputes authoritative history while a speed layer serves fresh events; reconciling paths adds complexity.
3. **Result:** The data is stored, transformed, delivered or made available according to the stated operation.
4. **Validation:** Check source completeness, schema compatibility, duplicate handling and operational errors where applicable.

## Visual Explanation

This diagram shows how **What is Lambda architecture?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  subgraph LAMBDA["Lambda"]
    S1["events"] --> BL["batch layer"] --> SV["serving: merge views"]
    S1 --> SL["speed layer"] --> SV
  end
  subgraph KAPPA["Kappa"]
    S2["event log"] --> SP["single stream pipeline<br/>replay log to reprocess"] --> SV2["serving"]
  end
```

## Comparison Table

| Path | Purpose | Trade-off |
| --- | --- | --- |
| Batch | Recompute history | Higher latency |
| Speed | Fresh events | Reconciliation complexity |

## Real-World Example

Nightly sales totals and live streaming counters feed one dashboard.

## Common Mistakes

- Assuming that moving records guarantees their accuracy or completeness.
- Ignoring schema evolution, retries or duplicate records.
- Confusing a conceptual architecture with a particular product implementation.

## Troubleshooting

Start with the input and expected output in this lesson. Inspect record counts, schema, relevant keys, permissions and logs. Test the transformation or retrieval step on a small dataset, then rerun safely after identifying the cause.

## Interview Questions

### Q: What is Lambda architecture?
> level: Basic | type: Definition

Lambda architecture uses separate batch and speed processing paths, combining historical and low-latency results.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Batch recomputes authoritative history while a speed layer serves fresh events; reconciling paths adds complexity.

### Q: Give a production example.
> level: Advanced | type: Scenario-based

Nightly sales totals and live streaming counters feed one dashboard.

## Check Your Understanding

<details>
<summary>What does this concept do, and where is it used?</summary>

**Answer:** Lambda architecture uses separate batch and speed processing paths, combining historical and low-latency results. **Example:** Nightly sales totals and live streaming counters feed one dashboard.

</details>

## Practice

1. Describe the input, processing step and output of this example.
2. Identify a data-quality check appropriate to the concept.
3. Explain how you would safely recover from a partial failure.

## Summary

- Lambda architecture uses separate batch and speed processing paths, combining historical and low-latency results.
- Batch recomputes authoritative history while a speed layer serves fresh events; reconciling paths adds complexity.
