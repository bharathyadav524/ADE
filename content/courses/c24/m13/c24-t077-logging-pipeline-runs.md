---
id: c24-t077
title: "Logging pipeline runs"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, logging-pipeline-runs]
objectives:
  - "'Logging pipeline runs' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t076]
related: [c24-t036, c24-t079]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Logging pipeline runs**

## Short Interview Definition

Logging pipeline runs means writing run details (pipeline, RunId, status, rows, times, errors) to an audit table or Log Analytics.

## Technical Definition

Options: Stored Procedure activity writing to SQL audit table at start/end/failure; diagnostic settings sending ADFPipelineRun/ADFActivityRun/ADFTriggerRun to Log Analytics (longer retention than ADF's 45 days); Copy activity session logs.

## Detailed Explanation

Use both: business audit table for row counts and Log Analytics for operations.

## Simple Explanation

A logbook at the gate recording every vehicle.

## Why It Matters

Production design question.

## How It Works Internally

1. Log start.
2. Run.
3. Log success with counts or failure with error.
4. Send diagnostics to Log Analytics.

## Visual Explanation

Concept map for **Logging pipeline runs**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Error Handling & Monitoring"] --> T(["Logging pipeline runs"])
  T --> D["What it is<br/>Options: Stored Procedure activity<br/>writing to SQL audit table at<br/>start/end/failure, diagnostic<br/>settings sending ..."]
  T --> W["Why it matters<br/>Production design question."]
  D --> E["Real example<br/>Monthly report of rows loaded per<br/>table from audit."]
  D --> M["Watch out<br/>Relying only on 45-day Monitor<br/>history."]
```

## Real-World Example

Monthly report of rows loaded per table from audit.

## Platform Syntax Reference

```sql
CREATE PROCEDURE etl.usp_log_run @pipeline VARCHAR(200), @run_id VARCHAR(100),
  @status VARCHAR(20), @rows BIGINT = NULL, @error NVARCHAR(MAX) = NULL AS
INSERT INTO etl.audit(pipeline, run_id, status, rows_copied, error, logged_at)
VALUES (@pipeline, @run_id, @status, @rows, @error, SYSUTCDATETIME());
```

**Not executed:** Requires the target SQL database.

## Common Mistakes

- Relying only on 45-day Monitor history.
- No row counts.

## Troubleshooting

Missing logs → logging activity on wrong dependency path; use Completed or both paths.

## Interview Questions

### Q: How do you log runs?
> level: Intermediate | type: Definition

Stored procedure audit table + diagnostics to Log Analytics.

### Q: Monitor retention?
> level: Basic | type: Definition

45 days.

### Q: Need 1-year history?
> level: Intermediate | type: Scenario-based

Diagnostic settings to Log Analytics/storage.

## Check Your Understanding

<details>
<summary>ADF run history retention?</summary>

**Answer:** 45 days.

</details>

## Practice

1. Create audit proc and call it on success/failure.

## Summary

- Audit table.
- Log Analytics.
- Rows + errors.
