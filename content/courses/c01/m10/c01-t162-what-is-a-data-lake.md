---
id: c01-t162
title: What is a Data Lake?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- foundations-for-ai-data-engineering
- what-is-a-data-lake
objectives:
- Define what is a data lake in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t161
related:
- c01-t163
glossary:
- term: What is a Data Lake
  definition: A data lake stores large volumes of raw or processed data in flexible file or object formats.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is a Data Lake?**

## Technical Definition

A data lake stores large volumes of raw or processed data in flexible file or object formats.

## Detailed Explanation

Objects are stored cheaply and processing engines read formats as needed.

**Important distinction:** Without metadata and quality controls a lake can become hard to use.

## Simple Explanation

Think about this example: ADLS holds JSON logs, Parquet tables and images. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

ADLS holds JSON logs, Parquet tables and images. Understanding the mechanism helps explain why the system behaves this way: Objects are stored cheaply and processing engines read formats as needed.

## How It Works Internally

1. **Identify the system or input.** ADLS holds JSON logs, Parquet tables and images.
2. **Understand the mechanism.** Objects are stored cheaply and processing engines read formats as needed.
3. **Check the result and limitations.** Without metadata and quality controls a lake can become hard to use.

## Visual Explanation

This diagram shows how **What is a Data Lake?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  DB[("Database<br/>OLTP, current state")] --> DW[("Data warehouse<br/>structured, modeled, SQL")]
  DB --> DL[("Data lake<br/>raw files, any format, cheap")]
  DL --> LH[("Lakehouse<br/>lake files + ACID tables (Delta)")]
  DW -.-> LH
```

## Real-World Example

ADLS holds JSON logs, Parquet tables and images.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is a Data Lake** | A data lake stores large volumes of raw or processed data in flexible file or object formats. |
| **Important limitation or related concept** | Without metadata and quality controls a lake can become hard to use. |

## Common Mistakes

- Without metadata and quality controls a lake can become hard to use.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is a Data Lake?
> level: Basic | type: Definition | exp: Fresher

A data lake stores large volumes of raw or processed data in flexible file or object formats.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

Objects are stored cheaply and processing engines read formats as needed.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

Without metadata and quality controls a lake can become hard to use. For example, ADLS holds JSON logs, Parquet tables and images.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: Objects are stored cheaply and processing engines read formats as needed.
3. Describe why this example is useful: ADLS holds JSON logs, Parquet tables and images.

## Summary

- A data lake stores large volumes of raw or processed data in flexible file or object formats.
- Without metadata and quality controls a lake can become hard to use.
