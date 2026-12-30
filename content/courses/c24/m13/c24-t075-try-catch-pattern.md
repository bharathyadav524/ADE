---
id: c24-t075
title: "Try-catch pattern"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, try-catch-pattern]
objectives:
  - "'Try-catch pattern' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t074]
related: [c24-t047, c24-t077]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Try-catch pattern**

## Short Interview Definition

Try-catch in ADF uses on-failure dependencies to run error handling, and a Fail activity to mark the run failed when needed.

## Technical Definition

Pattern: main activity → on Failure → log error (proc/Web) → Fail activity with message. Or wrap steps in a child pipeline and handle failure on Execute Pipeline. Remember leaf-based pipeline status rules.

## Detailed Explanation

Log, alert and then fail, so monitoring stays honest.

## Simple Explanation

If cooking fails, note what went wrong, call for help, and mark the dish as failed.

## Why It Matters

Error-handling design question.

## How It Works Internally

1. Main step.
2. Failure path log.
3. Alert.
4. Fail activity.

## Visual Explanation

Concept map for **Try-catch pattern**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Error Handling & Monitoring"] --> T(["Try-catch pattern"])
  T --> D["What it is<br/>Pattern: main activity → on<br/>Failure → log error (proc/Web) →<br/>Fail activity with message."]
  T --> W["Why it matters<br/>Error-handling design question."]
  D --> E["Real example<br/>All failures land in etl.error_log<br/>with RunId, and the run is still<br/>red in Monitor."]
  D --> M["Watch out<br/>Swallowing errors (green runs that<br/>failed)."]
```

## Real-World Example

All failures land in etl.error_log with RunId, and the run is still red in Monitor.

## Platform Syntax Reference

```json
{ "name": "FailRun", "type": "Fail",
  "typeProperties": { "message": "@activity('RunChild').error.message", "errorCode": "500" } }
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Swallowing errors (green runs that failed).
- No error message captured.

## Troubleshooting

Alert missing → pipeline succeeded due to handled failure; add Fail.

## Interview Questions

### Q: How to implement try-catch?
> level: Intermediate | type: Scenario-based

On-failure path for handling, then Fail activity.

### Q: What is Fail activity?
> level: Basic | type: Definition

Forces pipeline failure with message and code.

### Q: Why did pipeline succeed despite failure?
> level: Advanced | type: Troubleshooting

Handled leaf succeeded.

## Check Your Understanding

<details>
<summary>Which activity forces failure?</summary>

**Answer:** Fail.

</details>

## Practice

1. Build try-catch around a child pipeline.

## Summary

- On-failure path.
- Log + alert.
- Fail activity.
