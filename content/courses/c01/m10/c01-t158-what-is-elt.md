---
id: c01-t158
title: What is ELT?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- foundations-for-ai-data-engineering
- what-is-elt
objectives:
- Define what is elt in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t157
related:
- c01-t159
glossary:
- term: What is ELT
  definition: Extract-Load-Transform (ELT) loads source data first, then transforms it in the target platform.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is ELT?**

## Technical Definition

Extract-Load-Transform (ELT) loads source data first, then transforms it in the target platform.

## Detailed Explanation

The target engine performs transformations after ingestion.

**Important distinction:** ELT still requires quality checks and governance.

## Simple Explanation

Think about this example: Raw data lands in a lakehouse Bronze layer before Silver processing. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

Raw data lands in a lakehouse Bronze layer before Silver processing. Understanding the mechanism helps explain why the system behaves this way: The target engine performs transformations after ingestion.

## How It Works Internally

1. **Identify the system or input.** Raw data lands in a lakehouse Bronze layer before Silver processing.
2. **Understand the mechanism.** The target engine performs transformations after ingestion.
3. **Check the result and limitations.** ELT still requires quality checks and governance.

## Visual Explanation

This diagram shows how **What is ELT?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  subgraph ETL["ETL"]
    E1["Extract"] --> T1["Transform on ETL server"] --> L1["Load clean data"]
  end
  subgraph ELT["ELT"]
    E2["Extract"] --> L2["Load raw into lake/warehouse"] --> T2["Transform with SQL / Spark there"]
  end
```

## Real-World Example

Raw data lands in a lakehouse Bronze layer before Silver processing.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is ELT** | Extract-Load-Transform (ELT) loads source data first, then transforms it in the target platform. |
| **Important limitation or related concept** | ELT still requires quality checks and governance. |

## Common Mistakes

- ELT still requires quality checks and governance.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is ELT?
> level: Basic | type: Definition | exp: Fresher

Extract-Load-Transform (ELT) loads source data first, then transforms it in the target platform.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

The target engine performs transformations after ingestion.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

ELT still requires quality checks and governance. For example, Raw data lands in a lakehouse Bronze layer before Silver processing.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: The target engine performs transformations after ingestion.
3. Describe why this example is useful: Raw data lands in a lakehouse Bronze layer before Silver processing.

## Summary

- Extract-Load-Transform (ELT) loads source data first, then transforms it in the target platform.
- ELT still requires quality checks and governance.
