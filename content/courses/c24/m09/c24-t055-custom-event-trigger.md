---
id: c24-t055
title: "Custom event trigger"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, custom-event-trigger]
objectives:
  - "'Custom event trigger' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t054]
related: [c24-t054]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Custom event trigger**

## Short Interview Definition

A custom event trigger starts pipelines from your own Event Grid topic events, such as 'OrderBatchReady' from an application.

## Technical Definition

Subscribe to an Event Grid custom topic; filter by subject begins/ends and event types. Event data available via `@triggerBody().event.data.<field>` (and subject, eventType). Requires Event Grid provider registration and permissions.

## Detailed Explanation

Allows business systems to trigger data loads without polling.

## Simple Explanation

A phone call from a partner saying 'goods ready'.

## Why It Matters

Event-driven architecture knowledge.

## How It Works Internally

1. App publishes event to topic.
2. Trigger filters event types.
3. Pipeline receives event data.

## Visual Explanation

This diagram shows how **Custom event trigger** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["Kafka / Event Hubs / files"] --> RS["readStream"] --> TR["transform"] --> WS["writeStream"]
  WS --> SINK[("Delta table")]
  WS --> CP[("checkpoint<br/>offsets + state")]
  T["trigger: every 1 min / availableNow"] -.-> WS
```

## Real-World Example

ERP raises an event per batch; ADF loads exactly that batch.

## Platform Syntax Reference

```json
"events": [ "OrderBatchReady" ],
"parameters": { "batch_id": "@triggerBody().event.data.batchId" }
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Wrong JSON path into event data.
- No filter, so all events start runs.

## Troubleshooting

Not firing → check event type spelling, subject filters, and the trigger subscription on the topic.

## Interview Questions

### Q: What is a custom event trigger?
> level: Intermediate | type: Definition

Starts pipelines from custom Event Grid topic events.

### Q: How to read event fields?
> level: Advanced | type: Definition

@triggerBody().event.data.field.

### Q: Storage vs custom event?
> level: Intermediate | type: Comparison

Storage = blob events; custom = any app event on a topic.

## Check Your Understanding

<details>
<summary>Where is custom payload?</summary>

**Answer:** triggerBody().event.data

</details>

## Practice

1. Design an event payload for a batch-ready trigger.

## Summary

- Custom topics.
- Filter types/subjects.
- Pass event data.
