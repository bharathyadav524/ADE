---
id: c27-t001
title: "What is data quality?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [data-governance, what-is-data-quality]
objectives:
  - "Explain What is data quality? in an interview."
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

**What is data quality?**

## Short Interview Definition

Data quality is the degree to which data is fit for its intended use, measured against agreed business requirements.

## Technical Definition

Define measurable rules and thresholds per dataset, test at ingestion and transformation, and record violations.

## Detailed Explanation

Data quality is the degree to which data is fit for its intended use, measured against agreed business requirements.

**How it works:** Define measurable rules and thresholds per dataset, test at ingestion and transformation, and record violations.

**Example:** A finance team requires 99.9% non-null invoice IDs and no duplicate invoice numbers.

## Simple Explanation

The core idea of what is data quality? is to make data trustworthy or appropriately protected through explicit rules rather than assumptions.

## Why It Matters

A finance team requires 99.9% non-null invoice IDs and no duplicate invoice numbers.

## How It Works Internally

1. Identify the dataset, owner, business requirement and risk.
2. Define measurable rules and thresholds per dataset, test at ingestion and transformation, and record violations.
3. Apply the check or policy to the relevant storage/query path.
4. Log evidence, review exceptions and remediate violations.

## Visual Explanation

This diagram shows how **What is data quality?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  B[("incoming batch")] --> R["rules: not null, unique, range, freshness, referential"]
  R --> Q{"critical rule failed?"}
  Q -->|"no"| PUB[("publish to Silver/Gold")]
  Q -->|"yes"| QR[("quarantine table")] --> AL["alert data owner"]
```

## Real-World Example

A finance team requires 99.9% non-null invoice IDs and no duplicate invoice numbers.

## Common Mistakes

- Calling data high-quality without a use case or threshold.
- Treating a policy or test as complete without verifying enforcement and monitoring.

## Troubleshooting

When a rule, permission or catalog entry behaves unexpectedly, check the exact affected identity/dataset, evaluated configuration, and audit evidence. **Specific issue:** Calling data high-quality without a use case or threshold. Reproduce with an authorized and an unauthorized test identity where applicable.

## Interview Questions

### Q: What is data quality??
> level: Basic | type: Definition

Data quality is the degree to which data is fit for its intended use, measured against agreed business requirements.

### Q: How is it implemented?
> level: Intermediate | type: Definition

Define measurable rules and thresholds per dataset, test at ingestion and transformation, and record violations.

### Q: Give a production scenario and risk.
> level: Advanced | type: Scenario-based

A finance team requires 99.9% non-null invoice IDs and no duplicate invoice numbers. Watch for: Calling data high-quality without a use case or threshold.

## Check Your Understanding

<details>
<summary>What is a key risk in what is data quality??</summary>

**Answer:** Calling data high-quality without a use case or threshold.

</details>

## Practice

1. Identify the owner, test evidence and acceptance criteria for what is data quality?.
2. Design a validation or access test for: A finance team requires 99.9% non-null invoice IDs and no duplicate invoice numbers.

## Summary

- Data quality is the degree to which data is fit for its intended use, measured against agreed business requirements.
- Define measurable rules and thresholds per dataset, test at ingestion and transformation, and record violations.
- **Avoid:** Calling data high-quality without a use case or threshold.
