---
id: c27-t013
title: "Anomaly detection on data"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [data-governance, anomaly-detection-on-data]
objectives:
  - "Explain Anomaly detection on data in an interview."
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

**Anomaly detection on data**

## Short Interview Definition

Data anomaly detection flags unusual distributions, outliers or relationships in incoming datasets.

## Technical Definition

Compute rolling baselines and statistical/ML scores; segment by seasonality and source; investigate before declaring corruption.

## Detailed Explanation

Data anomaly detection flags unusual distributions, outliers or relationships in incoming datasets.

**How it works:** Compute rolling baselines and statistical/ML scores; segment by seasonality and source; investigate before declaring corruption.

**Example:** Detect a sudden jump in refund ratio by store.

## Simple Explanation

The core idea of anomaly detection on data is to make data trustworthy or appropriately protected through explicit rules rather than assumptions.

## Why It Matters

Detect a sudden jump in refund ratio by store.

## How It Works Internally

1. Identify the dataset, owner, business requirement and risk.
2. Compute rolling baselines and statistical/ML scores; segment by seasonality and source; investigate before declaring corruption.
3. Apply the check or policy to the relevant storage/query path.
4. Log evidence, review exceptions and remediate violations.

## Visual Explanation

Concept map for **Anomaly detection on data**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Data Quality, Governance & Security<br/>module: Data Observability"] --> T(["Anomaly detection on data"])
  T --> D["What it is<br/>Compute rolling baselines and<br/>statistical/ML scores, segment by<br/>seasonality and source,<br/>investigate before declaring ..."]
  T --> W["Why it matters<br/>Detect a sudden jump in refund<br/>ratio by store."]
  D --> E["Real example<br/>Detect a sudden jump in refund<br/>ratio by store."]
  D --> M["Watch out<br/>Treating every legitimate business<br/>spike as bad data."]
```

## Real-World Example

Detect a sudden jump in refund ratio by store.

## Common Mistakes

- Treating every legitimate business spike as bad data.
- Treating a policy or test as complete without verifying enforcement and monitoring.

## Troubleshooting

When a rule, permission or catalog entry behaves unexpectedly, check the exact affected identity/dataset, evaluated configuration, and audit evidence. **Specific issue:** Treating every legitimate business spike as bad data. Reproduce with an authorized and an unauthorized test identity where applicable.

## Interview Questions

### Q: Anomaly detection on data?
> level: Basic | type: Definition

Data anomaly detection flags unusual distributions, outliers or relationships in incoming datasets.

### Q: How is it implemented?
> level: Intermediate | type: Definition

Compute rolling baselines and statistical/ML scores; segment by seasonality and source; investigate before declaring corruption.

### Q: Give a production scenario and risk.
> level: Advanced | type: Scenario-based

Detect a sudden jump in refund ratio by store. Watch for: Treating every legitimate business spike as bad data.

## Check Your Understanding

<details>
<summary>What is a key risk in anomaly detection on data?</summary>

**Answer:** Treating every legitimate business spike as bad data.

</details>

## Practice

1. Identify the owner, test evidence and acceptance criteria for anomaly detection on data.
2. Design a validation or access test for: Detect a sudden jump in refund ratio by store.

## Summary

- Data anomaly detection flags unusual distributions, outliers or relationships in incoming datasets.
- Compute rolling baselines and statistical/ML scores; segment by seasonality and source; investigate before declaring corruption.
- **Avoid:** Treating every legitimate business spike as bad data.
