---
id: c17-t036
title: "What is Kappa architecture?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.2
updated: 2026-12-09
tags: [data-engineering, what-is-kappa-architecture]
objectives:
  - Explain the concept accurately.
  - Understand the technical mechanism and relevant example.
prerequisites: [c17-t035]
related: [c17-t037]
glossary: []
changelog:
  - version: 0.9.2
    date: 2026-12-09
    note: Topic-specific rewrite with diagrams, comparisons and relevant syntax.
---

## Interview Question

**What is Kappa architecture?**

## Technical Definition

Kappa architecture uses one streaming processing model for live and replayed events when retained event logs support reprocessing.

## Detailed Explanation

Consumers replay offsets through the same logic instead of maintaining separate batch code.

**How the concept is applied:** Rebuild an order count by replaying Kafka events from an earlier offset.

## Simple Explanation

Rebuild an order count by replaying Kafka events from an earlier offset. The system performs the operation described above so that the resulting data can be used reliably by the next step.

## Why It Matters

Kappa architecture uses one streaming processing model for live and replayed events when retained event logs support reprocessing. In a production data pipeline, this affects correctness, scalability, maintainability or the ability to recover from failures.

## How It Works Internally

1. **Input:** Rebuild an order count by replaying Kafka events from an earlier offset.
2. **Mechanism:** Consumers replay offsets through the same logic instead of maintaining separate batch code.
3. **Result:** The data is stored, transformed, delivered or made available according to the stated operation.
4. **Validation:** Check source completeness, schema compatibility, duplicate handling and operational errors where applicable.

## Visual Explanation

This diagram shows how **What is Kappa architecture?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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
| Single stream path | Live and replay | Requires retained events |

## Real-World Example

Rebuild an order count by replaying Kafka events from an earlier offset.

## Common Mistakes

- Assuming that moving records guarantees their accuracy or completeness.
- Ignoring schema evolution, retries or duplicate records.
- Confusing a conceptual architecture with a particular product implementation.

## Troubleshooting

Start with the input and expected output in this lesson. Inspect record counts, schema, relevant keys, permissions and logs. Test the transformation or retrieval step on a small dataset, then rerun safely after identifying the cause.

## Interview Questions

### Q: What is Kappa architecture?
> level: Basic | type: Definition

Kappa architecture uses one streaming processing model for live and replayed events when retained event logs support reprocessing.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Consumers replay offsets through the same logic instead of maintaining separate batch code.

### Q: Give a production example.
> level: Advanced | type: Scenario-based

Rebuild an order count by replaying Kafka events from an earlier offset.

## Check Your Understanding

<details>
<summary>What does this concept do, and where is it used?</summary>

**Answer:** Kappa architecture uses one streaming processing model for live and replayed events when retained event logs support reprocessing. **Example:** Rebuild an order count by replaying Kafka events from an earlier offset.

</details>

## Practice

1. Describe the input, processing step and output of this example.
2. Identify a data-quality check appropriate to the concept.
3. Explain how you would safely recover from a partial failure.

## Summary

- Kappa architecture uses one streaming processing model for live and replayed events when retained event logs support reprocessing.
- Consumers replay offsets through the same logic instead of maintaining separate batch code.
