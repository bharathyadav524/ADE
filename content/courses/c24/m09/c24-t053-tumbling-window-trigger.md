---
id: c24-t053
title: "Tumbling window trigger"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, tumbling-window-trigger]
objectives:
  - "'Tumbling window trigger' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t052]
related: [c24-t052, c24-t057]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Tumbling window trigger**

## Short Interview Definition

A tumbling window trigger fires for fixed-size, non-overlapping, contiguous time windows, keeping state so past windows can be backfilled and retried.

## Technical Definition

Settings: frequency/interval, startTime (can be in the past → backfill), maxConcurrency, delay, retryPolicy, dependencies on other tumbling window triggers (including self-dependency). Maps to exactly one pipeline. Pass `@trigger().outputs.windowStartTime` and `windowEndTime` to pipeline parameters. Windows can be rerun individually from Monitor.

## Detailed Explanation

Ideal for time-sliced incremental loads (`WHERE ts >= start AND ts < end`).

## Simple Explanation

Shift workers: each shift covers exact hours; if a shift is missed, someone covers it later.

## Why It Matters

Schedule vs tumbling is a classic question.

## How It Works Internally

1. Define window size and start.
2. ADF creates windows.
3. Each window runs pipeline with start/end.
4. Failures retried; reruns per window.

## Visual Explanation

This diagram shows how **Tumbling window trigger** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["Kafka / Event Hubs / files"] --> RS["readStream"] --> TR["transform"] --> WS["writeStream"]
  WS --> SINK[("Delta table")]
  WS --> CP[("checkpoint<br/>offsets + state")]
  T["trigger: every 1 min / availableNow"] -.-> WS
```

## Real-World Example

After a 6-hour outage, 6 hourly windows ran automatically in order with maxConcurrency 1.

## Platform Syntax Reference

```json
"pipeline": { "parameters": {
  "window_start": "@trigger().outputs.windowStartTime",
  "window_end":   "@trigger().outputs.windowEndTime" } }
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Using >= start and <= end (double counting).
- Attaching to multiple pipelines (not supported).

## Troubleshooting

Window stuck waiting → check dependency trigger windows and maxConcurrency.

## Interview Questions

### Q: What is tumbling window trigger?
> level: Intermediate | type: Definition

Fixed, non-overlapping windows with state, backfill, retry and dependencies.

### Q: Schedule vs tumbling?
> level: Intermediate | type: Comparison

Tumbling keeps state per window, backfills and supports dependencies; schedule doesn't.

### Q: Avoid double counting at boundaries?
> level: Intermediate | type: Scenario-based

Use ts >= windowStart AND ts < windowEnd.

## Check Your Understanding

<details>
<summary>How many pipelines per tumbling window trigger?</summary>

**Answer:** One.

</details>

## Practice

1. Create hourly tumbling trigger from yesterday and watch backfill.

## Summary

- Fixed windows with state.
- Backfill, retry, dependencies.
- One pipeline.
