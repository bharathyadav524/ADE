---
id: c27-t011
title: "Volume monitoring"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [data-governance, volume-monitoring]
objectives:
  - "Explain Volume monitoring in an interview."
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

**Volume monitoring**

## Short Interview Definition

Volume monitoring checks row/file counts and rate changes against expected patterns.

## Technical Definition

Compare counts with historical baselines, source counts and seasonal patterns; use thresholds and anomaly detection.

## Detailed Explanation

Volume monitoring checks row/file counts and rate changes against expected patterns.

**How it works:** Compare counts with historical baselines, source counts and seasonal patterns; use thresholds and anomaly detection.

**Example:** A daily orders load drops from 1M to 20k rows despite green pipeline status.

## Simple Explanation

The core idea of volume monitoring is to make data trustworthy or appropriately protected through explicit rules rather than assumptions.

## Why It Matters

A daily orders load drops from 1M to 20k rows despite green pipeline status.

## How It Works Internally

1. Identify the dataset, owner, business requirement and risk.
2. Compare counts with historical baselines, source counts and seasonal patterns; use thresholds and anomaly detection.
3. Apply the check or policy to the relevant storage/query path.
4. Log evidence, review exceptions and remediate violations.

## Visual Explanation

Concept map for **Volume monitoring**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Data Quality, Governance & Security<br/>module: Data Observability"] --> T(["Volume monitoring"])
  T --> D["What it is<br/>Compare counts with historical<br/>baselines, source counts and<br/>seasonal patterns, use thresholds<br/>and anomaly detection."]
  T --> W["Why it matters<br/>A daily orders load drops from 1M<br/>to 20k rows despite green pipeline<br/>status."]
  D --> E["Real example<br/>A daily orders load drops from 1M<br/>to 20k rows despite green pipeline<br/>status."]
  D --> M["Watch out<br/>Fixed thresholds causing false<br/>alerts on weekends or holidays."]
```

## Real-World Example

A daily orders load drops from 1M to 20k rows despite green pipeline status.

## Platform Syntax Reference

```sql
SELECT CAST(ingested_at AS DATE) AS day, COUNT(*) AS rows FROM bronze.orders GROUP BY CAST(ingested_at AS DATE);
```

**Not executed:** Reference only; adapt to your environment and permissions.

## Common Mistakes

- Fixed thresholds causing false alerts on weekends or holidays.
- Treating a policy or test as complete without verifying enforcement and monitoring.

## Troubleshooting

When a rule, permission or catalog entry behaves unexpectedly, check the exact affected identity/dataset, evaluated configuration, and audit evidence. **Specific issue:** Fixed thresholds causing false alerts on weekends or holidays. Reproduce with an authorized and an unauthorized test identity where applicable.

## Interview Questions

### Q: Volume monitoring?
> level: Basic | type: Definition

Volume monitoring checks row/file counts and rate changes against expected patterns.

### Q: How is it implemented?
> level: Intermediate | type: Definition

Compare counts with historical baselines, source counts and seasonal patterns; use thresholds and anomaly detection.

### Q: Give a production scenario and risk.
> level: Advanced | type: Scenario-based

A daily orders load drops from 1M to 20k rows despite green pipeline status. Watch for: Fixed thresholds causing false alerts on weekends or holidays.

## Check Your Understanding

<details>
<summary>What is a key risk in volume monitoring?</summary>

**Answer:** Fixed thresholds causing false alerts on weekends or holidays.

</details>

## Practice

1. Identify the owner, test evidence and acceptance criteria for volume monitoring.
2. Design a validation or access test for: A daily orders load drops from 1M to 20k rows despite green pipeline status.

## Summary

- Volume monitoring checks row/file counts and rate changes against expected patterns.
- Compare counts with historical baselines, source counts and seasonal patterns; use thresholds and anomaly detection.
- **Avoid:** Fixed thresholds causing false alerts on weekends or holidays.
