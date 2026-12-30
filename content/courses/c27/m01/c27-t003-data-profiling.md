---
id: c27-t003
title: "Data profiling"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [data-governance, data-profiling]
objectives:
  - "Explain Data profiling in an interview."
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

**Data profiling**

## Short Interview Definition

Data profiling computes distributions and statistics to understand a dataset before setting quality rules.

## Technical Definition

Scan row counts, null percentages, distinct counts, min/max, quantiles, patterns and outliers; segment by source and date.

## Detailed Explanation

Data profiling computes distributions and statistics to understand a dataset before setting quality rules.

**How it works:** Scan row counts, null percentages, distinct counts, min/max, quantiles, patterns and outliers; segment by source and date.

**Example:** Profile customer emails before defining a valid-email rule.

## Simple Explanation

The core idea of data profiling is to make data trustworthy or appropriately protected through explicit rules rather than assumptions.

## Why It Matters

Profile customer emails before defining a valid-email rule.

## How It Works Internally

1. Identify the dataset, owner, business requirement and risk.
2. Scan row counts, null percentages, distinct counts, min/max, quantiles, patterns and outliers; segment by source and date.
3. Apply the check or policy to the relevant storage/query path.
4. Log evidence, review exceptions and remediate violations.

## Visual Explanation

Concept map for **Data profiling**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Data Quality, Governance & Security<br/>module: Data Quality"] --> T(["Data profiling"])
  T --> D["What it is<br/>Scan row counts, null percentages,<br/>distinct counts, min/max,<br/>quantiles, patterns and outliers,<br/>segment by source and ..."]
  T --> W["Why it matters<br/>Profile customer emails before<br/>defining a valid-email rule."]
  D --> E["Real example<br/>Profile customer emails before<br/>defining a valid-email rule."]
  D --> M["Watch out<br/>Using a tiny sample and missing<br/>rare invalid values."]
```

## Real-World Example

Profile customer emails before defining a valid-email rule.

## Common Mistakes

- Using a tiny sample and missing rare invalid values.
- Treating a policy or test as complete without verifying enforcement and monitoring.

## Troubleshooting

When a rule, permission or catalog entry behaves unexpectedly, check the exact affected identity/dataset, evaluated configuration, and audit evidence. **Specific issue:** Using a tiny sample and missing rare invalid values. Reproduce with an authorized and an unauthorized test identity where applicable.

## Interview Questions

### Q: Data profiling?
> level: Basic | type: Definition

Data profiling computes distributions and statistics to understand a dataset before setting quality rules.

### Q: How is it implemented?
> level: Intermediate | type: Definition

Scan row counts, null percentages, distinct counts, min/max, quantiles, patterns and outliers; segment by source and date.

### Q: Give a production scenario and risk.
> level: Advanced | type: Scenario-based

Profile customer emails before defining a valid-email rule. Watch for: Using a tiny sample and missing rare invalid values.

## Check Your Understanding

<details>
<summary>What is a key risk in data profiling?</summary>

**Answer:** Using a tiny sample and missing rare invalid values.

</details>

## Practice

1. Identify the owner, test evidence and acceptance criteria for data profiling.
2. Design a validation or access test for: Profile customer emails before defining a valid-email rule.

## Summary

- Data profiling computes distributions and statistics to understand a dataset before setting quality rules.
- Scan row counts, null percentages, distinct counts, min/max, quantiles, patterns and outliers; segment by source and date.
- **Avoid:** Using a tiny sample and missing rare invalid values.
