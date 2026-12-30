---
id: c24-t031
title: "Set Variable and Append Variable"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, set-variable-and-append-variable]
objectives:
  - "'Set Variable and Append Variable' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t030]
related: [c24-t030, c24-t040]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Set Variable and Append Variable**

## Short Interview Definition

Set Variable assigns a new value to a variable; Append Variable adds an item to an Array variable.

## Technical Definition

Set Variable: `variableName` + `value` expression; it can also set the pipeline return value for Execute Pipeline callers. Append Variable: only for Array variables, adds one element. A Set Variable cannot reference the same variable in its own expression in classic ADF; use a temp variable.

## Detailed Explanation

Pattern to build a list of failed tables: ForEach (sequential) → on failure Append Variable `failed_tables` → after loop, send the list in an alert.

## Simple Explanation

Set = erase and rewrite; Append = add one more line to a list.

## Why It Matters

Used in error collection and loop logic.

## How It Works Internally

1. Create Array variable.
2. Inside loop, Append Variable with @item().table.
3. After loop, read @variables('failed_tables').
4. Use @string() or @join() to print.

## Visual Explanation

Concept map for **Set Variable and Append Variable**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Parameters & Variables"] --> T(["Set Variable and Append<br/>Variable"])
  T --> D["What it is<br/>Set Variable: variableName + value<br/>expression, it can also set the<br/>pipeline return value for Execute<br/>Pipeline callers."]
  T --> W["Why it matters<br/>Used in error collection and loop<br/>logic."]
  D --> E["Real example<br/>A nightly alert lists '3 tables<br/>failed: Orders, Returns, Stock'."]
  D --> M["Watch out<br/>Appending to a String variable."]
```

## Real-World Example

A nightly alert lists '3 tables failed: Orders, Returns, Stock'.

## Platform Syntax Reference

```json
{ "name": "AddFailed", "type": "AppendVariable",
  "typeProperties": { "variableName": "failed_tables", "value": "@item().table_name" } }
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Appending to a String variable.
- Self-referencing a variable in Set Variable (x = x + 1).

## Troubleshooting

To increment a counter, use a temp variable: temp = add(int(counter),1), then counter = temp.

## Interview Questions

### Q: Set vs Append Variable?
> level: Basic | type: Comparison

Set replaces value; Append adds an element to an array.

### Q: How do you increment a counter?
> level: Intermediate | type: Scenario-based

Use a temp variable to avoid self-reference, then copy back.

### Q: How do you collect failed items in a loop?
> level: Intermediate | type: Scenario-based

Append Variable on the failure path into an Array variable.

## Check Your Understanding

<details>
<summary>Which variable type works with Append Variable?</summary>

**Answer:** Array.

</details>

## Practice

1. Collect table names of failed copies and print them.

## Summary

- Set replaces.
- Append adds to arrays.
- Use temp variable for counters.
