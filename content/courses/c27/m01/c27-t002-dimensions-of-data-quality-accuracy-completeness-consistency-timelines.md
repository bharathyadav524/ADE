---
id: c27-t002
title: "Dimensions of data quality (accuracy, completeness, consistency, timeliness, validity, uniqueness)"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [data-governance, dimensions-of-data-quality-accuracy-completeness-consistency-timelines]
objectives:
  - "Explain Dimensions of data quality (accuracy, completeness, consistency, timeliness, validity, uniqueness) in an interview."
  - "Apply it in a governed production data platform."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Course 27 review draft.
---
## Interview Question

**Dimensions of data quality (accuracy, completeness, consistency, timeliness, validity, uniqueness)**

## Short Interview Definition

Six common dimensions are accuracy, completeness, consistency, timeliness, validity and uniqueness.

## Technical Definition

Accuracy compares to truth; completeness checks missing values; consistency checks agreement; timeliness checks age; validity checks format/range; uniqueness checks duplicates.

## Detailed Explanation

Six common dimensions are accuracy, completeness, consistency, timeliness, validity and uniqueness.

**How it works:** Accuracy compares to truth; completeness checks missing values; consistency checks agreement; timeliness checks age; validity checks format/range; uniqueness checks duplicates.

**Example:** An orders table can be complete yet inaccurate when prices are wrong.

## Simple Explanation

The core idea of dimensions of data quality (accuracy, completeness, consistency, timeliness, validity, uniqueness) is to make data trustworthy or appropriately protected through explicit rules rather than assumptions.

## Why It Matters

An orders table can be complete yet inaccurate when prices are wrong.

## How It Works Internally

1. Identify the dataset, owner, business requirement and risk.
2. Accuracy compares to truth; completeness checks missing values; consistency checks agreement; timeliness checks age; validity checks format/range; uniqueness checks duplicates.
3. Apply the check or policy to the relevant storage/query path.
4. Log evidence, review exceptions and remediate violations.

## Visual Explanation

Concept map for **Dimensions of data quality (accuracy, completeness, consistency, timeliness, validity, uniqueness)**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Data Quality, Governance & Security<br/>module: Data Quality"] --> T(["Dimensions of data quality<br/>(accuracy, completeness,<br/>consistency, timeliness,<br/>validity, uniqueness)"])
  T --> D["What it is<br/>Accuracy compares to truth,<br/>completeness checks missing<br/>values, consistency checks<br/>agreement, timeliness checks age<br/>..."]
  T --> W["Why it matters<br/>An orders table can be complete<br/>yet inaccurate when prices are<br/>wrong."]
  D --> E["Real example<br/>An orders table can be complete<br/>yet inaccurate when prices are<br/>wrong."]
  D --> M["Watch out<br/>Confusing validity (well-formed)<br/>with accuracy (factually correct)."]
```

## Real-World Example

An orders table can be complete yet inaccurate when prices are wrong.

## Common Mistakes

- Confusing validity (well-formed) with accuracy (factually correct).
- Treating a policy or test as complete without verifying enforcement and monitoring.

## Troubleshooting

When a rule, permission or catalog entry behaves unexpectedly, check the exact affected identity/dataset, evaluated configuration, and audit evidence. **Specific issue:** Confusing validity (well-formed) with accuracy (factually correct). Reproduce with an authorized and an unauthorized test identity where applicable.

## Interview Questions

### Q: Dimensions of data quality (accuracy, completeness, consistency, timeliness, validity, uniqueness)?
> level: Basic | type: Definition

Six common dimensions are accuracy, completeness, consistency, timeliness, validity and uniqueness.

### Q: How is it implemented?
> level: Intermediate | type: Definition

Accuracy compares to truth; completeness checks missing values; consistency checks agreement; timeliness checks age; validity checks format/range; uniqueness checks duplicates.

### Q: Give a production scenario and risk.
> level: Advanced | type: Scenario-based

An orders table can be complete yet inaccurate when prices are wrong. Watch for: Confusing validity (well-formed) with accuracy (factually correct).

## Check Your Understanding

<details>
<summary>What is a key risk in dimensions of data quality (accuracy, completeness, consistency, timeliness, validity, uniqueness)?</summary>

**Answer:** Confusing validity (well-formed) with accuracy (factually correct).

</details>

## Practice

1. Identify the owner, test evidence and acceptance criteria for dimensions of data quality (accuracy, completeness, consistency, timeliness, validity, uniqueness).
2. Design a validation or access test for: An orders table can be complete yet inaccurate when prices are wrong.

## Summary

- Six common dimensions are accuracy, completeness, consistency, timeliness, validity and uniqueness.
- Accuracy compares to truth; completeness checks missing values; consistency checks agreement; timeliness checks age; validity checks format/range; uniqueness checks duplicates.
- **Avoid:** Confusing validity (well-formed) with accuracy (factually correct).
