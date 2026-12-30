---
id: c28-t042
title: "Log Analytics"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-30
tags: [azure-cloud, log-analytics]
objectives:
  - "Explain Log Analytics in an interview."
  - "Use the concept in an Azure AI/data solution."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Course 28 review draft.
---
## Interview Question

**Log Analytics**

## Short Interview Definition

Log Analytics stores and queries operational logs using Kusto Query Language (KQL).

## Technical Definition

Resources send diagnostic data to a workspace; KQL filters, joins and summarizes records.

## Detailed Explanation

Log Analytics stores and queries operational logs using Kusto Query Language (KQL).

**Internal operation:** Resources send diagnostic data to a workspace; KQL filters, joins and summarizes records.

**Practical scenario:** Find failed Azure Data Factory activities in the last 24 hours.

## Simple Explanation

For a beginner, log analytics is one building block in an Azure environment. It connects configuration, security and a useful business outcome.

## Why It Matters

Find failed Azure Data Factory activities in the last 24 hours.

## How It Works Internally

1. Choose the correct Azure scope, region and resource or identity.
2. Resources send diagnostic data to a workspace; KQL filters, joins and summarizes records.
3. Apply least privilege and validate connectivity or configuration.
4. Monitor health, cost and security after deployment.

## Visual Explanation

This diagram shows how **Log Analytics** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  R["Azure resources + apps"] --> DS["diagnostic settings / SDK"]
  DS --> LA[("Log Analytics workspace")]
  DS --> M["metrics"]
  LA --> KQL["KQL queries + workbooks"]
  M --> AL["alert rules -> action group (email, Teams)"]
  LA --> AL
```

## Real-World Example

Find failed Azure Data Factory activities in the last 24 hours.

## Platform Syntax Reference

```kusto
AzureDiagnostics | where TimeGenerated > ago(24h) | summarize count() by ResourceType
```

**Not executed:** Adapt names, scopes, CLI/tool versions and credentials before running.

## Common Mistakes

- Using an expensive high-retention workspace without filtering noisy logs.
- Deploying without least privilege, tags or monitoring.

## Troubleshooting

If this Azure configuration fails, check the subscription/tenant context, permissions, region/SKU availability and diagnostic logs. **Specific risk:** Using an expensive high-retention workspace without filtering noisy logs. Compare deployed resource properties with the intended configuration.

## Interview Questions

### Q: Log Analytics?
> level: Basic | type: Definition

Log Analytics stores and queries operational logs using Kusto Query Language (KQL).

### Q: How does it work?
> level: Intermediate | type: Definition

Resources send diagnostic data to a workspace; KQL filters, joins and summarizes records.

### Q: Give a real Azure scenario and risk.
> level: Advanced | type: Scenario-based

Find failed Azure Data Factory activities in the last 24 hours. Avoid: Using an expensive high-retention workspace without filtering noisy logs.

## Check Your Understanding

<details>
<summary>What is one important mistake with log analytics?</summary>

**Answer:** Using an expensive high-retention workspace without filtering noisy logs.

</details>

## Practice

1. Sketch the deployment or access flow for log analytics.
2. Explain how you would test: Find failed Azure Data Factory activities in the last 24 hours.

## Summary

- Log Analytics stores and queries operational logs using Kusto Query Language (KQL).
- Resources send diagnostic data to a workspace; KQL filters, joins and summarizes records.
- **Watch out:** Using an expensive high-retention workspace without filtering noisy logs.
