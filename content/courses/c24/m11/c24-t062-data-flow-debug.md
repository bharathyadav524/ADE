---
id: c24-t062
title: "Data Flow debug"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, data-flow-debug]
objectives:
  - "'Data Flow debug' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t061]
related: [c24-t061]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Data Flow debug**

## Short Interview Definition

Data Flow debug starts an interactive Spark session so you can preview data at each transformation.

## Technical Definition

Turn on Debug to start a cluster (default 60-minute TTL session). Data preview uses row limits/sampling. Pipeline Debug can use the active debug session. Debug costs compute while on.

## Detailed Explanation

Preview each step, check data types and nulls, then turn debug off.

## Simple Explanation

Tasting food at each step while cooking.

## Why It Matters

Practical usage question.

## How It Works Internally

1. Toggle Debug.
2. Set row limit.
3. Click Data preview per transformation.
4. Turn off when done.

## Visual Explanation

Concept map for **Data Flow debug**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Mapping Data Flows"] --> T(["Data Flow debug"])
  T --> D["What it is<br/>Turn on Debug to start a cluster<br/>(default 60-minute TTL session)."]
  T --> W["Why it matters<br/>Practical usage question."]
  D --> E["Real example<br/>A wrong join key was found in<br/>preview before deployment."]
  D --> M["Watch out<br/>Leaving debug on (cost)."]
```

## Real-World Example

A wrong join key was found in preview before deployment.

## Common Mistakes

- Leaving debug on (cost).
- Trusting sample size results as full-data results.

## Troubleshooting

Preview empty → check source sample settings and filters.

## Interview Questions

### Q: What is Data Flow debug?
> level: Basic | type: Definition

Interactive Spark session for previewing transformations.

### Q: Does debug cost money?
> level: Basic | type: Definition

Yes, while the cluster runs.

### Q: Preview differs from full run?
> level: Intermediate | type: Troubleshooting

Debug uses sample rows; test with full data run.

## Check Your Understanding

<details>
<summary>What does debug preview use?</summary>

**Answer:** A row-limited sample.

</details>

## Practice

1. Debug a data flow and preview 3 steps.

## Summary

- Interactive preview.
- Costs while on.
- Sample data.
