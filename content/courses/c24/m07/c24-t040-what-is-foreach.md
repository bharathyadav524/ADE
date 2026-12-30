---
id: c24-t040
title: "What is ForEach?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, what-is-foreach]
objectives:
  - "'What is ForEach?' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t039]
related: [c24-t038, c24-t046, c24-t050]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**What is ForEach?**

## Short Interview Definition

ForEach runs a set of activities once for each item in an array, in parallel or sequentially.

## Technical Definition

`items` = array expression; inside use `@item()`. `isSequential` false (parallel) with `batchCount` default 20, max 50. ForEach cannot directly contain another ForEach/Until; call a child pipeline via Execute Pipeline instead. Variables inside parallel loops are not iteration-safe.

## Detailed Explanation

Use parallel for independent tables; tune batchCount to protect the source. Use sequential when order matters or with Set Variable.

## Simple Explanation

A teacher checking each student's notebook; with helpers, many notebooks at once (batchCount).

## Why It Matters

Core of metadata-driven pipelines.

## How It Works Internally

1. Provide array.
2. Choose sequential or batchCount.
3. Inside, reference @item().
4. Each iteration runs the inner activities.

## Visual Explanation

Concept map for **What is ForEach?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Control Flow"] --> T(["What is ForEach?"])
  T --> D["What it is<br/>items = array expression, inside<br/>use @item()."]
  T --> W["Why it matters<br/>Core of metadata-driven pipelines."]
  D --> E["Real example<br/>batchCount 10 kept source CPU<br/>stable while copying 180 tables in<br/>40 minutes."]
  D --> M["Watch out<br/>Nested ForEach (not allowed<br/>directly)."]
```

## Real-World Example

batchCount 10 kept source CPU stable while copying 180 tables in 40 minutes.

## Platform Syntax Reference

```json
{ "name": "ForEachTable", "type": "ForEach",
  "typeProperties": { "items": "@activity('GetTables').output.value",
    "isSequential": false, "batchCount": 10,
    "activities": [ { "name": "CopyTable", "type": "Copy" } ] } }
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Nested ForEach (not allowed directly).
- Set Variable in parallel loop.
- batchCount too high for source.

## Troubleshooting

Source overloaded → lower batchCount; wrong values in loop → avoid shared variables.

## Interview Questions

### Q: What is ForEach?
> level: Basic | type: Definition

Iterates over an array running inner activities per item.

### Q: Max parallelism?
> level: Intermediate | type: Definition

batchCount up to 50 (default 20).

### Q: How do you nest loops?
> level: Advanced | type: Scenario-based

Outer ForEach calls a child pipeline that contains the inner ForEach.

## Check Your Understanding

<details>
<summary>How do you reference the current element?</summary>

**Answer:** @item()

</details>

## Practice

1. Loop over a Lookup and copy tables with batchCount 5.

## Summary

- @item() per element.
- batchCount ≤ 50.
- Nest via child pipeline.
