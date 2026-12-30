---
id: c24-t066
title: "Aggregate"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, aggregate]
objectives:
  - "'Aggregate' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t065]
related: [c24-t065]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Aggregate**

## Short Interview Definition

Aggregate groups rows and computes totals such as sum, count, avg, min, max.

## Technical Definition

Group by columns + aggregate expressions (`sum(amount)`, `count()`, `countDistinct(x)`, `collect()`). Non-grouped columns are dropped unless aggregated (use first()).

## Detailed Explanation

Use for Gold summaries like daily sales per store.

## Simple Explanation

Totalling a register by day.

## Why It Matters

Basic transformation question.

## How It Works Internally

1. Choose group by.
2. Add aggregates.
3. Preview.

## Visual Explanation

Concept map for **Aggregate**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Mapping Data Flows"] --> T(["Aggregate"])
  T --> D["What it is<br/>Group by columns + aggregate<br/>expressions (sum(amount), count(),<br/>countDistinct(x), collect())."]
  T --> W["Why it matters<br/>Basic transformation question."]
  D --> E["Real example<br/>Daily store totals for Power BI."]
  D --> M["Watch out<br/>Losing needed columns."]
```

## Real-World Example

Daily store totals for Power BI.

## Platform Syntax Reference

```text
group by: store_id, sale_date
total_amount = sum(amount)
order_count  = count()
```

**Not executed:** Data flow expression / reference, not executable alone.

## Common Mistakes

- Losing needed columns.
- Aggregating before deduplication.

## Troubleshooting

Totals too high → duplicates before aggregate.

## Interview Questions

### Q: What is Aggregate?
> level: Basic | type: Definition

Group-by with aggregate functions.

### Q: Keep a column not grouped?
> level: Intermediate | type: Scenario-based

Use first() or add to group by.

### Q: Totals doubled?
> level: Intermediate | type: Troubleshooting

Duplicate rows upstream.

## Check Your Understanding

<details>
<summary>Count distinct function?</summary>

**Answer:** countDistinct.

</details>

## Practice

1. Daily totals per store.

## Summary

- Group + aggregate.
- Columns dropped unless aggregated.
- Dedupe first.
