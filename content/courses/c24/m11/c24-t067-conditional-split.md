---
id: c24-t067
title: "Conditional split"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, conditional-split]
objectives:
  - "'Conditional split' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t066]
related: [c24-t065]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Conditional split**

## Short Interview Definition

Conditional Split routes rows into different streams based on conditions.

## Technical Definition

First matching or all matching conditions; default stream for others. Typical: valid vs invalid rows, region split.

## Detailed Explanation

Use to quarantine bad data while loading good data.

## Simple Explanation

A sorting desk sending letters to different bins.

## Why It Matters

Data quality pattern.

## How It Works Internally

1. Define conditions.
2. Choose first/all match.
3. Connect each stream to sinks.

## Visual Explanation

```mermaid
flowchart LR
  S["Rows"] --> CS{"Conditional split"}
  CS -->|"valid"| G["Sink Silver"]
  CS -->|"invalid"| Q["Sink quarantine"]
```

## Real-World Example

Rows with null customer go to quarantine with reason column.

## Platform Syntax Reference

```text
valid   : !isNull(customer_id) && amount >= 0
default : invalid
```

**Not executed:** Data flow expression / reference, not executable alone.

## Common Mistakes

- Overlapping conditions with 'all' match duplicating rows.
- Dropping default stream.

## Troubleshooting

Counts don't add up → check match mode.

## Interview Questions

### Q: What is Conditional Split?
> level: Basic | type: Definition

Routes rows by conditions.

### Q: How to quarantine bad rows?
> level: Intermediate | type: Scenario-based

Split invalid to a quarantine sink.

### Q: First vs all match?
> level: Intermediate | type: Comparison

First = one stream per row; all = row can go to many.

## Check Your Understanding

<details>
<summary>Where do unmatched rows go?</summary>

**Answer:** Default stream.

</details>

## Practice

1. Split valid/invalid rows.

## Summary

- Route rows.
- Quarantine.
- Match mode.
