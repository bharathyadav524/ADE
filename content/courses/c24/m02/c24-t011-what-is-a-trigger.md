---
id: c24-t011
title: "What is a trigger?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, what-is-a-trigger]
objectives:
  - "'What is a trigger?' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t010]
related: [c24-t052, c24-t053, c24-t054, c24-t055]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**What is a trigger?**

## Short Interview Definition

A trigger starts a pipeline run automatically. ADF supports schedule, tumbling window, storage event and custom event triggers; you can also run manually.

## Technical Definition

Triggers are separate resources linked to one or more pipelines (tumbling window: exactly one pipeline), with parameter values mapped from trigger properties such as `@trigger().scheduledTime` or `@triggerBody().fileName`. Triggers must be **started** and **published** to fire. Event triggers use Azure Event Grid.

## Detailed Explanation

- **Schedule:** wall-clock calendar (daily 2 AM).
- **Tumbling window:** fixed, non-overlapping windows with state, backfill, retry and dependencies.
- **Storage event:** blob created/deleted in Blob/ADLS.
- **Custom event:** custom Event Grid topic events.

**Practical situation:** Daily 01:00 IST schedule trigger runs `pl_daily_sales`; a storage event trigger runs `pl_ingest_file` when a vendor drops a file.

## Simple Explanation

Triggers are like alarm clocks (schedule), shift timers (tumbling window) and doorbells (events).

## Why It Matters

You must explain which trigger fits which requirement.

## How It Works Internally

1. Create trigger (Manage or pipeline → Add trigger).
2. Choose type and settings.
3. Map trigger values to pipeline parameters.
4. Publish and make sure the trigger is Started.

## Visual Explanation

This diagram shows how **What is a trigger?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["Kafka / Event Hubs / files"] --> RS["readStream"] --> TR["transform"] --> WS["writeStream"]
  WS --> SINK[("Delta table")]
  WS --> CP[("checkpoint<br/>offsets + state")]
  T["trigger: every 1 min / availableNow"] -.-> WS
```

## Comparison Table

| Trigger | Use when |
| --- | --- |
| Schedule | Simple time-based runs |
| Tumbling window | Time-sliced loads, backfill, dependencies |
| Storage event | Run when a file arrives |
| Custom event | Business events from apps |

## Real-World Example

A finance team uses tumbling window hourly triggers so missed hours from an outage were rerun automatically one by one.

## Common Mistakes

- Creating a trigger but not starting/publishing it.
- Using schedule trigger when backfill is needed.
- Forgetting time zone settings.

## Troubleshooting

If a trigger did not fire, check Monitor → Trigger runs, trigger status (Started), publish status, and for events the Event Grid resource provider registration.

## Interview Questions

### Q: What trigger types exist in ADF?
> level: Basic | type: Definition

Schedule, tumbling window, storage event and custom event.

### Q: Schedule vs tumbling window?
> level: Intermediate | type: Comparison

Schedule is fire-and-forget at times; tumbling window has fixed windows with state, backfill, retry and dependencies, and maps to one pipeline.

### Q: A file arrives at random times. Which trigger?
> level: Basic | type: Scenario-based

Storage event trigger on BlobCreated.

## Check Your Understanding

<details>
<summary>Which trigger type supports backfill of past windows?</summary>

**Answer:** Tumbling window.

</details>

## Practice

1. Create a schedule trigger in IST time zone.
2. Create a storage event trigger filtered on .csv files.

## Summary

- Four trigger types.
- Must be started and published.
- Pass trigger values to pipeline parameters.
