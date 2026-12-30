---
id: c24-t054
title: "Storage event trigger"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, storage-event-trigger]
objectives:
  - "'Storage event trigger' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t053]
related: [c24-t011, c24-t058]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Storage event trigger**

## Short Interview Definition

A storage event trigger starts a pipeline when a blob is created or deleted in Blob Storage or ADLS Gen2.

## Technical Definition

Uses Azure Event Grid (Microsoft.EventGrid provider must be registered). Filters: container, blobPathBeginsWith, blobPathEndsWith, ignoreEmptyBlobs. Pass `@triggerBody().folderPath` and `@triggerBody().fileName` to parameters. One event = one run, so many files → many runs.

## Detailed Explanation

Good for files arriving at unknown times. For thousands of small files, consider a schedule plus Get Metadata instead.

## Simple Explanation

A doorbell that rings when a parcel is dropped.

## Why It Matters

Event-driven ingestion question.

## How It Works Internally

1. Register Event Grid provider.
2. Create trigger with filters.
3. Map folderPath/fileName.
4. Publish and start.

## Visual Explanation

This diagram shows how **Storage event trigger** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["Kafka / Event Hubs / files"] --> RS["readStream"] --> TR["transform"] --> WS["writeStream"]
  WS --> SINK[("Delta table")]
  WS --> CP[("checkpoint<br/>offsets + state")]
  T["trigger: every 1 min / availableNow"] -.-> WS
```

## Real-World Example

Vendor files are processed within a minute of arrival.

## Platform Syntax Reference

```json
"blobPathBeginsWith": "/landing/blobs/vendorA/",
"blobPathEndsWith": ".csv",
"parameters": { "file_name": "@triggerBody().fileName", "folder": "@triggerBody().folderPath" }
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Provider not registered.
- Trigger fires on partial uploads/temp files.

## Troubleshooting

Not firing → check Event Grid subscription created, provider registration, path filters (format /container/blobs/...).

## Interview Questions

### Q: What is a storage event trigger?
> level: Basic | type: Definition

Runs pipelines on blob created/deleted events via Event Grid.

### Q: How to get the file name?
> level: Intermediate | type: Definition

@triggerBody().fileName.

### Q: Trigger fires too often for many small files. Fix?
> level: Advanced | type: Scenario-based

Filter paths, use a marker/_SUCCESS file, or switch to schedule + batch.

## Check Your Understanding

<details>
<summary>Which Azure service delivers events?</summary>

**Answer:** Event Grid.

</details>

## Practice

1. Trigger on .csv in a folder and copy that file.

## Summary

- Blob created/deleted.
- Event Grid.
- @triggerBody() values.
