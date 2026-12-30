---
id: c24-t079
title: "Monitoring pipeline runs"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, monitoring-pipeline-runs]
objectives:
  - "'Monitoring pipeline runs' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t078]
related: [c24-t004, c24-t080]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Monitoring pipeline runs**

## Short Interview Definition

Monitoring pipeline runs in ADF Studio shows each run's status, duration, parameters, activity runs, inputs, outputs and errors.

## Technical Definition

Monitor hub: Pipeline runs (triggered/debug), Trigger runs, Activity runs, IR monitoring, Alerts & metrics. Rerun from start or from failed activity. Gantt view. Filters by status, time, pipeline, annotations. Copy activity details show throughput and stages.

## Detailed Explanation

Daily check: filter Failed last 24h, read error, fix, rerun from failed activity.

## Simple Explanation

A train tracking screen.

## Why It Matters

Operations basics.

## How It Works Internally

1. Open Monitor.
2. Filter.
3. Open run → activity runs.
4. Inspect input/output/error.
5. Rerun.

## Visual Explanation

Concept map for **Monitoring pipeline runs**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Error Handling & Monitoring"] --> T(["Monitoring pipeline runs"])
  T --> D["What it is<br/>Monitor hub: Pipeline runs<br/>(triggered/debug), Trigger runs,<br/>Activity runs, IR monitoring,<br/>Alerts & metrics."]
  T --> W["Why it matters<br/>Operations basics."]
  D --> E["Real example<br/>Rerun from failed activity saved 2<br/>hours of re-copying."]
  D --> M["Watch out<br/>Rerunning whole pipeline<br/>unnecessarily."]
```

## Real-World Example

Rerun from failed activity saved 2 hours of re-copying.

## Common Mistakes

- Rerunning whole pipeline unnecessarily.
- Ignoring debug runs tab.

## Troubleshooting

Run not visible → check time range and Debug vs Triggered tab.

## Interview Questions

### Q: How to rerun only failed part?
> level: Basic | type: Definition

Rerun from failed activity.

### Q: What details does Copy monitoring show?
> level: Intermediate | type: Definition

Rows, throughput, DIUs, stage durations.

### Q: Run missing in Monitor?
> level: Basic | type: Troubleshooting

Wrong time filter or debug tab.

## Check Your Understanding

<details>
<summary>Where to see run parameters?</summary>

**Answer:** Pipeline run details in Monitor.

</details>

## Practice

1. Rerun a failed pipeline from failed activity.

## Summary

- Monitor hub.
- Inputs/outputs/errors.
- Rerun from failure.
