---
id: c17-t034
title: "What are Bronze, Silver and Gold layers?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.2
updated: 2026-12-09
tags: [data-engineering, what-are-bronze-silver-and-gold-layers]
objectives:
  - Explain the concept accurately.
  - Understand the technical mechanism and relevant example.
prerequisites: [c17-t033]
related: [c17-t035]
glossary: []
changelog:
  - version: 0.9.2
    date: 2026-12-09
    note: Topic-specific rewrite with diagrams, comparisons and relevant syntax.
---

## Interview Question

**What are Bronze, Silver and Gold layers?**

## Technical Definition

Bronze, Silver and Gold are progressively refined lakehouse layers, not specific storage products.

## Detailed Explanation

Bronze stores source-fidelity records; Silver validates and conforms; Gold publishes stable business definitions.

**How the concept is applied:** A Bronze JSON amount '50' becomes Silver integer 50 and contributes to Gold daily revenue.

## Simple Explanation

A Bronze JSON amount '50' becomes Silver integer 50 and contributes to Gold daily revenue. The system performs the operation described above so that the resulting data can be used reliably by the next step.

## Why It Matters

Bronze, Silver and Gold are progressively refined lakehouse layers, not specific storage products. In a production data pipeline, this affects correctness, scalability, maintainability or the ability to recover from failures.

## How It Works Internally

1. **Input:** A Bronze JSON amount '50' becomes Silver integer 50 and contributes to Gold daily revenue.
2. **Mechanism:** Bronze stores source-fidelity records; Silver validates and conforms; Gold publishes stable business definitions.
3. **Result:** The data is stored, transformed, delivered or made available according to the stated operation.
4. **Validation:** Check source completeness, schema compatibility, duplicate handling and operational errors where applicable.

## Visual Explanation

This diagram shows how **What are Bronze, Silver and Gold layers?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["sources"] --> B[("Bronze<br/>raw, append-only, replayable")]
  B --> S[("Silver<br/>cleaned, deduped, conformed")]
  S --> G[("Gold<br/>business aggregates, star schema")]
  G --> BI["Power BI"]
  G --> ML["ML features"]
```

## Comparison Table

| Layer | Input | Output |
| --- | --- | --- |
| Bronze | Raw source events | Raw persisted records |
| Silver | Bronze records | Clean typed records |
| Gold | Silver tables | Metrics / marts |

## Real-World Example

A Bronze JSON amount '50' becomes Silver integer 50 and contributes to Gold daily revenue.

## Practical Syntax and Verified Output

```python
bronze=[{"id":1,"amount":"50"},{"id":1,"amount":"50"},{"id":2,"amount":"20"}]
silver={r["id"]:int(r["amount"]) for r in bronze}
print(silver,sum(silver.values()))
```

**Executed output:**

```text
{1: 50, 2: 20} 70
```

## Platform-Specific Syntax Reference

```sql
-- Illustrative Databricks SQL
CREATE OR REPLACE TABLE gold.daily_revenue AS
SELECT order_date, SUM(amount) AS revenue
FROM silver.orders
GROUP BY order_date;
```

**Environment requirement:** Requires a Silver table and Databricks SQL; not executed.

## Common Mistakes

- Assuming that moving records guarantees their accuracy or completeness.
- Ignoring schema evolution, retries or duplicate records.
- Confusing a conceptual architecture with a particular product implementation.

## Troubleshooting

Start with the input and expected output in this lesson. Inspect record counts, schema, relevant keys, permissions and logs. Test the transformation or retrieval step on a small dataset, then rerun safely after identifying the cause.

## Interview Questions

### Q: What are Bronze, Silver and Gold layers?
> level: Basic | type: Definition

Bronze, Silver and Gold are progressively refined lakehouse layers, not specific storage products.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Bronze stores source-fidelity records; Silver validates and conforms; Gold publishes stable business definitions.

### Q: Give a production example.
> level: Advanced | type: Scenario-based

A Bronze JSON amount '50' becomes Silver integer 50 and contributes to Gold daily revenue.

## Check Your Understanding

<details>
<summary>What does this concept do, and where is it used?</summary>

**Answer:** Bronze, Silver and Gold are progressively refined lakehouse layers, not specific storage products. **Example:** A Bronze JSON amount '50' becomes Silver integer 50 and contributes to Gold daily revenue.

</details>

## Practice

1. Describe the input, processing step and output of this example.
2. Identify a data-quality check appropriate to the concept.
3. Explain how you would safely recover from a partial failure.

## Summary

- Bronze, Silver and Gold are progressively refined lakehouse layers, not specific storage products.
- Bronze stores source-fidelity records; Silver validates and conforms; Gold publishes stable business definitions.
