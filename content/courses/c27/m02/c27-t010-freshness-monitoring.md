---
id: c27-t010
title: "Freshness monitoring"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [data-governance, freshness-monitoring]
objectives:
  - "Explain Freshness monitoring in an interview."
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

**Freshness monitoring**

## Short Interview Definition

Freshness monitoring measures how old the latest usable data is relative to an SLA.

## Technical Definition

Track max business event timestamp, latest ingestion time and expected cadence; alert on lag beyond threshold.

## Detailed Explanation

Freshness monitoring measures how old the latest usable data is relative to an SLA.

**How it works:** Track max business event timestamp, latest ingestion time and expected cadence; alert on lag beyond threshold.

**Example:** Alert when the sales Gold table is older than 30 minutes.

## Simple Explanation

The core idea of freshness monitoring is to make data trustworthy or appropriately protected through explicit rules rather than assumptions.

## Why It Matters

Alert when the sales Gold table is older than 30 minutes.

## How It Works Internally

1. Identify the dataset, owner, business requirement and risk.
2. Track max business event timestamp, latest ingestion time and expected cadence; alert on lag beyond threshold.
3. Apply the check or policy to the relevant storage/query path.
4. Log evidence, review exceptions and remediate violations.

## Visual Explanation

This diagram shows how **Freshness monitoring** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  A["policy v1 (2023): 20 days"] --> R["retrieval"]
  B["policy v2 (2026): 24 days"] --> R
  R --> F["filter by effective date / latest version"]
  F --> ANS["answer from v2 + mention source date"]
```

## Real-World Example

Alert when the sales Gold table is older than 30 minutes.

## Platform Syntax Reference

```sql
SELECT MAX(event_time) AS latest_event FROM gold.sales;
```

**Not executed:** Reference only; adapt to your environment and permissions.

## Common Mistakes

- Using only file modified time when business event time matters.
- Treating a policy or test as complete without verifying enforcement and monitoring.

## Troubleshooting

When a rule, permission or catalog entry behaves unexpectedly, check the exact affected identity/dataset, evaluated configuration, and audit evidence. **Specific issue:** Using only file modified time when business event time matters. Reproduce with an authorized and an unauthorized test identity where applicable.

## Interview Questions

### Q: Freshness monitoring?
> level: Basic | type: Definition

Freshness monitoring measures how old the latest usable data is relative to an SLA.

### Q: How is it implemented?
> level: Intermediate | type: Definition

Track max business event timestamp, latest ingestion time and expected cadence; alert on lag beyond threshold.

### Q: Give a production scenario and risk.
> level: Advanced | type: Scenario-based

Alert when the sales Gold table is older than 30 minutes. Watch for: Using only file modified time when business event time matters.

## Check Your Understanding

<details>
<summary>What is a key risk in freshness monitoring?</summary>

**Answer:** Using only file modified time when business event time matters.

</details>

## Practice

1. Identify the owner, test evidence and acceptance criteria for freshness monitoring.
2. Design a validation or access test for: Alert when the sales Gold table is older than 30 minutes.

## Summary

- Freshness monitoring measures how old the latest usable data is relative to an SLA.
- Track max business event timestamp, latest ingestion time and expected cadence; alert on lag beyond threshold.
- **Avoid:** Using only file modified time when business event time matters.
