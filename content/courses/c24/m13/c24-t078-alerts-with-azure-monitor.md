---
id: c24-t078
title: "Alerts with Azure Monitor"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, alerts-with-azure-monitor]
objectives:
  - "'Alerts with Azure Monitor' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t077]
related: [c24-t077, c24-t079]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Alerts with Azure Monitor**

## Short Interview Definition

Azure Monitor alerts notify teams when ADF metrics or logs show problems, such as failed pipeline runs.

## Technical Definition

Metric alerts on `PipelineFailedRuns`, `ActivityFailedRuns`, `TriggerFailedRuns`, IR metrics; dimensions filter by pipeline name. Log alerts with KQL on Log Analytics tables. Action groups send email/SMS/Teams/webhook/ITSM.

## Detailed Explanation

Alert on failures and also on 'no successful run in X hours'.

## Simple Explanation

A smoke alarm.

## Why It Matters

Operations question.

## How It Works Internally

1. Choose metric or log query.
2. Set condition.
3. Action group.
4. Test.

## Visual Explanation

This diagram shows how **Alerts with Azure Monitor** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

ServiceNow tickets created automatically on prod failures.

## Platform Syntax Reference

```text
ADFPipelineRun
| where Status == "Failed"
| summarize failures = count() by PipelineName, bin(TimeGenerated, 15m)
```

**Not executed:** Data flow expression / reference, not executable alone.

## Common Mistakes

- Alert storm with no filters.
- No alerts for missing runs.

## Troubleshooting

No alert → check rule scope, dimension filter, action group.

## Interview Questions

### Q: How to alert on failures?
> level: Basic | type: Definition

Azure Monitor metric alert on PipelineFailedRuns with action group.

### Q: Metric vs log alert?
> level: Intermediate | type: Comparison

Metric is simple/near real-time; log uses KQL for complex logic.

### Q: Detect a pipeline that didn't run?
> level: Advanced | type: Scenario-based

Log alert when no succeeded run in a window.

## Check Your Understanding

<details>
<summary>Metric for failed pipelines?</summary>

**Answer:** PipelineFailedRuns.

</details>

## Practice

1. Create failure alert to your email.

## Summary

- Metric/log alerts.
- Action groups.
- Alert on missing runs too.
