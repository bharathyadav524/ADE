---
id: c24-t058
title: "Last modified date pattern"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, last-modified-date-pattern]
objectives:
  - "'Last modified date pattern' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t057]
related: [c24-t039, c24-t054]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Last modified date pattern**

## Short Interview Definition

The last modified date pattern copies only files created or changed after a time, using file system lastModified.

## Technical Definition

Copy source supports `modifiedDatetimeStart` and `modifiedDatetimeEnd`; or Get Metadata + Filter on lastModified. Use window/trigger times as bounds. Copy Data tool offers incremental-by-LastModifiedDate template.

## Detailed Explanation

Works for file stores without timestamps in data. Large folders with many files make listing slow; partitioned folder paths by date are faster.

## Simple Explanation

Picking only the newest letters from the mailbox since your last check.

## Why It Matters

File-based incremental question.

## How It Works Internally

1. Get last window end.
2. Set modifiedDatetimeStart/End.
3. Copy matching files.
4. Store new boundary.

## Visual Explanation

Concept map for **Last modified date pattern**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Incremental Load"] --> T(["Last modified date pattern"])
  T --> D["What it is<br/>Copy source supports<br/>modifiedDatetimeStart and<br/>modifiedDatetimeEnd, or Get<br/>Metadata + Filter on lastModified."]
  T --> W["Why it matters<br/>File-based incremental question."]
  D --> E["Real example<br/>Hourly tumbling trigger copies<br/>files modified in each hour."]
  D --> M["Watch out<br/>Overlapping windows causing<br/>duplicates."]
```

## Real-World Example

Hourly tumbling trigger copies files modified in each hour.

## Platform Syntax Reference

```json
"storeSettings": { "type": "AzureBlobFSReadSettings", "recursive": true,
  "modifiedDatetimeStart": "@pipeline().parameters.window_start",
  "modifiedDatetimeEnd":   "@pipeline().parameters.window_end" }
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Overlapping windows causing duplicates.
- Very large flat folders (slow listing).

## Troubleshooting

Files missed → late-arriving uploads have older lastModified? check boundaries and use a small delay on windows.

## Interview Questions

### Q: How do you copy only new files?
> level: Intermediate | type: Scenario-based

modifiedDatetimeStart/End in Copy source with window times.

### Q: Watermark vs last modified?
> level: Intermediate | type: Comparison

Watermark uses data column; last modified uses file metadata.

### Q: Why partition folders by date?
> level: Intermediate | type: Definition

Faster listing than scanning huge folders.

## Check Your Understanding

<details>
<summary>Which settings filter files by time?</summary>

**Answer:** modifiedDatetimeStart and modifiedDatetimeEnd.

</details>

## Practice

1. Copy files modified in last hour.

## Summary

- File metadata time.
- Window bounds.
- Date-partitioned folders.
