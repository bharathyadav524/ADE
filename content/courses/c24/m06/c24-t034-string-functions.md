---
id: c24-t034
title: "String functions"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, string-functions]
objectives:
  - "'String functions' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t033]
related: [c24-t033]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**String functions**

## Short Interview Definition

String functions build and clean text values: concat, replace, substring, split, toUpper/toLower, trim, indexOf, startsWith/endsWith.

## Technical Definition

String indexing is zero-based. `split` returns an array. Single quotes delimit strings; escape a quote by doubling it (`''`). Interpolation `@{}` is often clearer than concat.

## Detailed Explanation

Common uses: file names, SQL queries, folder paths, extracting dates from file names.

## Simple Explanation

Scissors and glue for text.

## Why It Matters

Practical tests often ask to extract part of a file name.

## How It Works Internally

1. Pick input string.
2. Apply functions.
3. Check quoting.
4. Preview in Debug.

## Visual Explanation

Concept map for **String functions**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Dynamic Content & Expressions"] --> T(["String functions"])
  T --> D["What it is<br/>String indexing is zero-based."]
  T --> W["Why it matters<br/>Practical tests often ask to<br/>extract part of a file name."]
  D --> E["Real example<br/>Extracting 20261208 from<br/>sales_20261208.csv to build the<br/>folder load_date=2026-12-08."]
  D --> M["Watch out<br/>Off-by-one substring index."]
```

## Real-World Example

Extracting `20261208` from `sales_20261208.csv` to build the folder `load_date=2026-12-08`.

## Platform Syntax Reference

```json
"@substring(item().name, 6, 8)"
"@replace(item().name, '.csv', '.parquet')"
"@toLower(concat(pipeline().parameters.schema, '_', pipeline().parameters.table))"
"@split(item().name, '_')[1]"
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Off-by-one substring index.
- Unescaped quotes in SQL text.

## Troubleshooting

substring out-of-range error → check name length before using fixed positions.

## Interview Questions

### Q: Get text after the first underscore?
> level: Intermediate | type: Scenario-based

@split(name,'_')[1].

### Q: How do you escape a single quote?
> level: Basic | type: Definition

Double it: ''.

### Q: concat vs interpolation?
> level: Basic | type: Comparison

Same result; @{} is easier to read inside long strings.

## Check Your Understanding

<details>
<summary>Is substring zero-based?</summary>

**Answer:** Yes.

</details>

## Practice

1. Convert file.csv to file.parquet with replace.

## Summary

- concat, replace, substring, split.
- Zero-based.
- Escape quotes by doubling.
