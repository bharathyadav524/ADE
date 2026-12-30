---
id: c24-t046
title: "What is Filter?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, what-is-filter]
objectives:
  - "'What is Filter?' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t045]
related: [c24-t039, c24-t040]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**What is Filter?**

## Short Interview Definition

Filter applies a condition to an array and returns only matching items.

## Technical Definition

`items` array + `condition` using `@item()`. Output: `output.value` and `output.FilteredItemsCount`. Often after Get Metadata childItems or Lookup.

## Detailed Explanation

Filter is cheaper and clearer than If inside ForEach for selecting items.

## Simple Explanation

A sieve that keeps only what you want.

## Why It Matters

Common in file ingestion.

## How It Works Internally

1. Input array.
2. Condition per item.
3. Output filtered array.
4. ForEach on it.

## Visual Explanation

Concept map for **What is Filter?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Control Flow"] --> T(["What is Filter?"])
  T --> D["What it is<br/>items array + condition using<br/>@item()."]
  T --> W["Why it matters<br/>Common in file ingestion."]
  D --> E["Real example<br/>From 40 items, only 12 CSV files<br/>go to the loop."]
  D --> M["Watch out<br/>Filtering inside ForEach with If<br/>(more runs, more cost)."]
```

## Real-World Example

From 40 items, only 12 CSV files go to the loop.

## Platform Syntax Reference

```json
"items": "@activity('GetFiles').output.childItems",
"condition": "@and(equals(item().type,'File'), endswith(item().name,'.csv'))"
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Filtering inside ForEach with If (more runs, more cost).
- Forgetting type='File' check (folders included).

## Troubleshooting

Zero items → print childItems; check case of extension.

## Interview Questions

### Q: What is Filter activity?
> level: Basic | type: Definition

Returns array items meeting a condition.

### Q: Filter vs If in ForEach?
> level: Intermediate | type: Comparison

Filter reduces items before loop; fewer activity runs.

### Q: Select only CSV files?
> level: Basic | type: Scenario-based

Filter childItems with endswith(item().name,'.csv').

## Check Your Understanding

<details>
<summary>Output array path?</summary>

**Answer:** @activity('Filter').output.value

</details>

## Practice

1. Filter files modified today.

## Summary

- Filter arrays.
- Before loops.
- Check type=File.
