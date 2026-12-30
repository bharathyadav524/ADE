---
id: c24-t052
title: "Schedule trigger"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, schedule-trigger]
objectives:
  - "'Schedule trigger' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t051]
related: [c24-t011, c24-t053]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Schedule trigger**

## Short Interview Definition

A schedule trigger runs pipelines on a wall-clock schedule, such as daily at 01:00 IST or every 15 minutes.

## Technical Definition

Settings: startTime, endTime, timeZone, recurrence (frequency Minute/Hour/Day/Week/Month, interval, schedule with hours/minutes/weekDays/monthDays). Can start multiple pipelines; one pipeline can have many triggers. No backfill or state; missed runs are not caught up.

## Detailed Explanation

Good for simple daily/hourly jobs. Use `@trigger().scheduledTime` mapped to a parameter for the run date.

## Simple Explanation

An alarm clock.

## Why It Matters

Most-used trigger.

## How It Works Internally

1. Create trigger with recurrence.
2. Set time zone.
3. Map parameters.
4. Publish and start.

## Visual Explanation

This diagram shows how **Schedule trigger** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["Kafka / Event Hubs / files"] --> RS["readStream"] --> TR["transform"] --> WS["writeStream"]
  WS --> SINK[("Delta table")]
  WS --> CP[("checkpoint<br/>offsets + state")]
  T["trigger: every 1 min / availableNow"] -.-> WS
```

## Real-World Example

Weekday-only at 06:00 using weekDays Monday–Friday.

## Platform Syntax Reference

```json
"recurrence": { "frequency": "Day", "interval": 1, "startTime": "2026-12-09T01:00:00",
  "timeZone": "India Standard Time", "schedule": { "hours": [1], "minutes": [0] } }
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Leaving UTC when business uses IST.
- Expecting missed runs to catch up.

## Troubleshooting

Did not run → trigger stopped/unpublished, or startTime in future.

## Interview Questions

### Q: What is a schedule trigger?
> level: Basic | type: Definition

Runs pipelines on a calendar schedule.

### Q: Does it backfill?
> level: Intermediate | type: Definition

No.

### Q: Run only weekdays 6 AM IST?
> level: Basic | type: Scenario-based

Weekly recurrence with weekDays Mon–Fri, hours 6, time zone India Standard Time.

## Check Your Understanding

<details>
<summary>Can one schedule trigger start many pipelines?</summary>

**Answer:** Yes.

</details>

## Practice

1. Create weekday trigger in IST.

## Summary

- Calendar based.
- Set time zone.
- No backfill.
