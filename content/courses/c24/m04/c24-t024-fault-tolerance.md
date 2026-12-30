---
id: c24-t024
title: "Fault tolerance"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, fault-tolerance]
objectives:
  - "'Fault tolerance' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t023]
related: [c24-t018, c24-t075]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Fault tolerance**

## Short Interview Definition

Copy fault tolerance lets the copy continue when some rows or files are bad, skipping them and logging them for review.

## Technical Definition

Options: skip incompatible rows (type conversion, column count mismatch, PK violation for some sinks), skip missing/forbidden files, skip files with invalid names, and session log to a storage location with skipped rows/files. Output shows rowsSkipped. Data consistency verification can check row/file integrity for some scenarios.

## Detailed Explanation

Use fault tolerance to keep pipelines running, **but** alert when rowsSkipped > 0 so bad data is not silently lost.

**Practical situation:** Skip rows with invalid dates and log them to `logs/copy/<runid>/`.

## Simple Explanation

A post office that sets aside damaged letters in a separate bin with a note, instead of stopping all delivery.

## Why It Matters

Shows production thinking: resilience plus visibility.

## How It Works Internally

1. Enable fault tolerance in Copy settings.
2. Choose what to skip.
3. Enable logging to storage.
4. After copy, check rowsSkipped in an If Condition.
5. Alert or quarantine.

## Visual Explanation

```mermaid
flowchart LR
  C["Copy with fault tolerance"] --> OK[("Sink: good rows")]
  C --> LOG[("Log: skipped rows")]
  C --> IF{"rowsSkipped > 0?"}
  IF -->|"Yes"| AL["Alert / audit"]
```

## Real-World Example

A daily load had 12 skipped rows logged; the source team fixed a bad date format within a day.

## Platform Syntax Reference

```json
"enableSkipIncompatibleRow": true,
"logSettings": { "enableCopyActivityLog": true,
  "copyActivityLogSettings": { "logLevel": "Warning", "enableReliableLogging": false },
  "logLocationSettings": { "linkedServiceName": { "referenceName": "ls_adls", "type": "LinkedServiceReference" },
                           "path": "logs/copy" } }
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Skipping without alerts.
- Using fault tolerance to hide systematic schema problems.

## Troubleshooting

Read the log files for the reason column; check expression `@activity('Copy').output.rowsSkipped`.

## Interview Questions

### Q: What is fault tolerance in Copy?
> level: Basic | type: Definition

Settings to skip incompatible rows/files and log them.

### Q: How do you avoid silent data loss?
> level: Intermediate | type: Scenario-based

Log skipped rows and alert when rowsSkipped > 0.

### Q: Where do you see skipped count?
> level: Basic | type: Definition

In Copy activity output (rowsSkipped).

## Check Your Understanding

<details>
<summary>Which expression reads skipped rows?</summary>

**Answer:** @activity('CopyName').output.rowsSkipped

</details>

## Practice

1. Add an If Condition that alerts when rows are skipped.

## Summary

- Skip and log bad rows/files.
- Always alert on skips.
- rowsSkipped in output.
