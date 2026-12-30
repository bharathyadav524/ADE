---
id: c24-t033
title: "Expression language basics"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, expression-language-basics]
objectives:
  - "'Expression language basics' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t032]
related: [c24-t032, c24-t034, c24-t035]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Expression language basics**

## Short Interview Definition

The ADF expression language uses functions such as concat, equals, if, and, greater, length, json, string, int to compute values.

## Technical Definition

Categories: string (concat, replace, split, substring, toLower), collection (length, contains, first, union, intersection, join), logical (equals, and, or, not, if, greater, less), conversion (int, string, json, bool, array, createArray, coalesce), math (add, sub, mul, div), date (utcnow, formatDateTime, addDays). Property access: `.` or `['x']`; null-safe access with `?`.

## Detailed Explanation

Expressions are functional: no loops or statements. Keep complex logic in SQL or notebooks.

## Simple Explanation

A calculator formula language for pipeline settings.

## Why It Matters

Expression questions are very common in practical rounds.

## How It Works Internally

1. Start with @.
2. Nest functions.
3. Access properties with dot or brackets.
4. Convert types where needed.

## Visual Explanation

Concept map for **Expression language basics**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Dynamic Content & Expressions"] --> T(["Expression language basics"])
  T --> D["What it is<br/>Categories: string (concat,<br/>replace, split, substring,<br/>toLower), collection (length,<br/>contains, first, union ..."]
  T --> W["Why it matters<br/>Expression questions are very<br/>common in practical rounds."]
  D --> E["Real example<br/>@coalesce(activity('Lk').output.firstRow?.wm,<br/>'1900-01-01') gives a default<br/>watermark."]
  D --> M["Watch out<br/>Comparing string to int without<br/>conversion."]
```

## Comparison Table

| Function | Example |
| --- | --- |
| if | @if(equals(1,1),'y','n') |
| coalesce | @coalesce(pipeline().parameters.d, '1900-01-01') |
| json | @json(item().mapping) |
| length | @length(activity('GM').output.childItems) |

## Real-World Example

`@coalesce(activity('Lk').output.firstRow?.wm, '1900-01-01')` gives a default watermark.

## Common Mistakes

- Comparing string to int without conversion.
- Too complex nested expressions with no comments.

## Troubleshooting

'Template validation failed' errors usually mean a typo, wrong quotes, or a type mismatch in the expression.

## Interview Questions

### Q: Write an expression to check if an array is empty.
> level: Basic | type: Scenario-based

@empty(x) or @equals(length(x),0).

### Q: What does coalesce do?
> level: Intermediate | type: Definition

Returns the first non-null value.

### Q: How do you parse a JSON string?
> level: Intermediate | type: Definition

@json(string).

## Check Your Understanding

<details>
<summary>Which function returns first non-null?</summary>

**Answer:** coalesce.

</details>

## Practice

1. Write if/equals/length expressions for three cases.

## Summary

- Functional expression language.
- Convert types.
- Keep it simple.
