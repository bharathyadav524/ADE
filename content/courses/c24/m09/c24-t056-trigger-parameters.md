---
id: c24-t056
title: "Trigger parameters"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, trigger-parameters]
objectives:
  - "'Trigger parameters' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t055]
related: [c24-t026, c24-t036]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Trigger parameters**

## Short Interview Definition

Trigger parameters pass trigger information (scheduled time, window, file name, event data) into pipeline parameters.

## Technical Definition

In trigger → pipeline mapping, set values like `@trigger().scheduledTime`, `@trigger().startTime`, `@trigger().outputs.windowStartTime`, `@triggerBody().fileName`, `@triggerBody().event.data.x`. The pipeline reads them as normal parameters. Using parameters keeps the pipeline testable manually.

## Detailed Explanation

Never use @trigger() inside activities; always pass through pipeline parameters.

## Simple Explanation

The doorbell tells you who rang; you write it on your note before starting work.

## Why It Matters

Shows clean design and testability.

## How It Works Internally

1. Define pipeline parameters.
2. Trigger maps values.
3. Pipeline uses parameters.
4. Manual runs supply test values.

## Visual Explanation

This diagram shows how **Trigger parameters** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["Kafka / Event Hubs / files"] --> RS["readStream"] --> TR["transform"] --> WS["writeStream"]
  WS --> SINK[("Delta table")]
  WS --> CP[("checkpoint<br/>offsets + state")]
  T["trigger: every 1 min / availableNow"] -.-> WS
```

## Real-World Example

Rerunning a date manually just means setting run_date in Debug.

## Platform Syntax Reference

```json
"parameters": { "run_date": "@formatDateTime(trigger().scheduledTime,'yyyy-MM-dd')" }
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Using utcnow() in pipeline instead of trigger time (reruns get wrong date).
- Unmapped parameters.

## Troubleshooting

Rerun processed today's date instead of original → use scheduledTime/window parameters.

## Interview Questions

### Q: How do you pass trigger time?
> level: Basic | type: Scenario-based

Map @trigger().scheduledTime to a pipeline parameter.

### Q: Why not utcnow()?
> level: Advanced | type: Scenario-based

Reruns would use current time, not the intended date.

### Q: Where are trigger values available?
> level: Intermediate | type: Definition

Only in the trigger's parameter mapping.

## Check Your Understanding

<details>
<summary>Best date source for reruns?</summary>

**Answer:** Trigger scheduled/window time passed as a parameter.

</details>

## Practice

1. Map scheduledTime to run_date and rerun an old run.

## Summary

- Map trigger values to params.
- Testable pipelines.
- Avoid utcnow for business dates.
