---
id: c24-t032
title: "What is dynamic content?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, what-is-dynamic-content]
objectives:
  - "'What is dynamic content?' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t031]
related: [c24-t033, c24-t036]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**What is dynamic content?**

## Short Interview Definition

Dynamic content is any property value computed at runtime with an expression, instead of a fixed value.

## Technical Definition

Expressions start with `@` (whole value) or use string interpolation `@{...}` inside text. Most properties accept dynamic content via 'Add dynamic content'. JSON stores them as `{ "value": "@...", "type": "Expression" }`. Use `@@` to write a literal @ at the start.

## Detailed Explanation

Dynamic content turns static pipelines into reusable ones: paths, queries, file names, emails all depend on parameters and dates.

## Simple Explanation

A letter template with 'Dear {name}' filled in when sending.

## Why It Matters

Foundation for all parameterized ADF work.

## How It Works Internally

1. Click Add dynamic content.
2. Build expression from parameters/functions/outputs.
3. ADF evaluates at runtime.
4. Result is passed to the property.

## Visual Explanation

Concept map for **What is dynamic content?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Dynamic Content & Expressions"] --> T(["What is dynamic content?"])
  T --> D["What it is<br/>Expressions start with @ (whole<br/>value) or use string interpolation<br/>@..."]
  T --> W["Why it matters<br/>Foundation for all parameterized<br/>ADF work."]
  D --> E["Real example<br/>A query and folder path change<br/>automatically for each table and<br/>date."]
  D --> M["Watch out<br/>Mixing @ and @ wrongly (string<br/>with @ at start = whole<br/>expression)."]
```

## Real-World Example

A query and folder path change automatically for each table and date.

## Platform Syntax Reference

```json
"sqlReaderQuery": "SELECT * FROM @{pipeline().parameters.schema}.@{pipeline().parameters.table} WHERE ModifiedDate > '@{pipeline().parameters.watermark}'"
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Mixing @ and @{} wrongly (string with @ at start = whole expression).
- Building SQL from untrusted input (SQL injection).

## Troubleshooting

Check evaluated values in the activity Input JSON in Monitor.

## Interview Questions

### Q: What is dynamic content?
> level: Basic | type: Definition

A runtime-evaluated expression used as a property value.

### Q: @ vs @{}?
> level: Intermediate | type: Comparison

@ makes the whole value an expression; @{} interpolates inside a string.

### Q: How do you see the evaluated value?
> level: Basic | type: Troubleshooting

Activity input in Monitor.

## Check Your Understanding

<details>
<summary>How do you write a literal starting with @?</summary>

**Answer:** Use @@.

</details>

## Practice

1. Build a dynamic folder path with table and date.

## Summary

- Runtime expressions.
- @ and @{}.
- Check Monitor inputs.
