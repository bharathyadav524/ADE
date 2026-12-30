---
id: c24-t047
title: "Activity dependencies (success, failure, completion, skipped)"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, activity-dependencies-success-failure-completion-skipped]
objectives:
  - "'Activity dependencies (success, failure, completion, skipped)' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t046]
related: [c24-t041, c24-t075]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Activity dependencies (success, failure, completion, skipped)**

## Short Interview Definition

Activity dependencies decide when the next activity runs: on Succeeded, Failed, Completed (either) or Skipped.

## Technical Definition

Multiple conditions on different upstream activities combine with AND. Activities not run because an upstream condition was not met are marked Skipped. Pipeline status is based on leaf activities: e.g., Try-Catch (only failure path) → pipeline succeeds if the handler succeeds; Do-If-Else (success and failure paths) → pipeline status reflects the failure if handled path fails; use Fail activity to force failure.

## Detailed Explanation

Design rules: on-failure for error handling, on-completion for always-run logging, Fail activity to mark the run failed after logging.

## Simple Explanation

Traffic lights: green (success), red (failure), any colour (completion), road closed (skipped).

## Why It Matters

Pipeline status logic is a frequent tricky question.

## How It Works Internally

1. Activity finishes with a status.
2. Downstream conditions are checked.
3. Matching paths run; others are skipped.
4. Leaf activities decide pipeline status.

## Visual Explanation

This diagram shows how **Activity dependencies (success, failure, completion, skipped)** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  A["extract_orders"] --> C["transform_sales"]
  B["extract_customers"] --> C
  C --> D["load_warehouse"]
  D --> E["refresh_dashboard"]
  C -.->|"fail: retry 3x with backoff, then alert"| C
```

## Comparison Table

| Condition | Runs when |
| --- | --- |
| Succeeded | Upstream succeeded |
| Failed | Upstream failed |
| Completed | Upstream succeeded or failed |
| Skipped | Upstream did not run |

## Real-World Example

After adding error logging, pipelines showed Succeeded even when Copy failed; adding a Fail activity fixed alerting.

## Common Mistakes

- Handling failure but forgetting the pipeline now reports success.
- Assuming multiple dependencies are OR (they are AND).

## Troubleshooting

Alert not firing → pipeline marked succeeded because failure was handled; add Fail activity.

## Interview Questions

### Q: Which dependency conditions exist?
> level: Basic | type: Definition

Succeeded, Failed, Completed, Skipped.

### Q: Why does my pipeline succeed when Copy failed?
> level: Advanced | type: Troubleshooting

The failure was handled by an on-failure leaf that succeeded; add a Fail activity.

### Q: Two upstream arrows into one activity: AND or OR?
> level: Intermediate | type: Definition

AND.

## Check Your Understanding

<details>
<summary>Which condition runs regardless of outcome?</summary>

**Answer:** Completed.

</details>

## Practice

1. Build Copy with success, failure and completion paths, then a Fail activity.

## Summary

- Four conditions.
- AND logic.
- Leaf activities decide status.
