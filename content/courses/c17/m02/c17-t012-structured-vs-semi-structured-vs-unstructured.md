---
id: c17-t012
title: "Structured vs semi-structured vs unstructured"
status: review
sample: false
difficulty: Beginner
version: 0.9.2
updated: 2026-12-09
tags: [data-engineering, structured-vs-semi-structured-vs-unstructured]
objectives:
  - Explain the concept accurately.
  - Understand the technical mechanism and relevant example.
prerequisites: [c17-t011]
related: [c17-t013]
glossary: []
changelog:
  - version: 0.9.2
    date: 2026-12-09
    note: Topic-specific rewrite with diagrams, comparisons and relevant syntax.
---

## Interview Question

**Structured vs semi-structured vs unstructured**

## Technical Definition

Structured data has a defined schema, semi-structured data has flexible markers and unstructured data lacks a fixed table layout.

## Detailed Explanation

Relational rows enforce columns; JSON objects allow variable fields; image and audio require extraction models.

**How the concept is applied:** SQL order rows, JSON click events and scanned invoices need different ingestion methods.

## Simple Explanation

SQL order rows, JSON click events and scanned invoices need different ingestion methods. The system performs the operation described above so that the resulting data can be used reliably by the next step.

## Why It Matters

Structured data has a defined schema, semi-structured data has flexible markers and unstructured data lacks a fixed table layout. In a production data pipeline, this affects correctness, scalability, maintainability or the ability to recover from failures.

## How It Works Internally

1. **Input:** SQL order rows, JSON click events and scanned invoices need different ingestion methods.
2. **Mechanism:** Relational rows enforce columns; JSON objects allow variable fields; image and audio require extraction models.
3. **Result:** The data is stored, transformed, delivered or made available according to the stated operation.
4. **Validation:** Check source completeness, schema compatibility, duplicate handling and operational errors where applicable.

## Comparison Table

| Type | Structure | Example |
| --- | --- | --- |
| Structured | Fixed columns and types | SQL table |
| Semi-structured | Nested flexible fields | JSON event |
| Unstructured | No fixed tabular fields | Scanned invoice |

## Visual Explanation

This diagram shows how **Structured vs semi-structured vs unstructured** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  S["Structured<br/>tables with fixed columns<br/>SQL rows, CSV"] --- SS["Semi-structured<br/>self-describing<br/>JSON, XML, Parquet"]
  SS --- U["Unstructured<br/>no fixed model<br/>PDF, images, audio, email"]
```

## Real-World Example

SQL order rows, JSON click events and scanned invoices need different ingestion methods.

## Common Mistakes

- Assuming that moving records guarantees their accuracy or completeness.
- Ignoring schema evolution, retries or duplicate records.
- Confusing a conceptual architecture with a particular product implementation.

## Troubleshooting

Start with the input and expected output in this lesson. Inspect record counts, schema, relevant keys, permissions and logs. Test the transformation or retrieval step on a small dataset, then rerun safely after identifying the cause.

## Interview Questions

### Q: Structured vs semi-structured vs unstructured
> level: Basic | type: Definition

Structured data has a defined schema, semi-structured data has flexible markers and unstructured data lacks a fixed table layout.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Relational rows enforce columns; JSON objects allow variable fields; image and audio require extraction models.

### Q: Give a production example.
> level: Advanced | type: Scenario-based

SQL order rows, JSON click events and scanned invoices need different ingestion methods.

## Check Your Understanding

<details>
<summary>What does this concept do, and where is it used?</summary>

**Answer:** Structured data has a defined schema, semi-structured data has flexible markers and unstructured data lacks a fixed table layout. **Example:** SQL order rows, JSON click events and scanned invoices need different ingestion methods.

</details>

## Practice

1. Describe the input, processing step and output of this example.
2. Identify a data-quality check appropriate to the concept.
3. Explain how you would safely recover from a partial failure.

## Summary

- Structured data has a defined schema, semi-structured data has flexible markers and unstructured data lacks a fixed table layout.
- Relational rows enforce columns; JSON objects allow variable fields; image and audio require extraction models.
