---
id: c24-t076
title: "Retry policies"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, retry-policies]
objectives:
  - "'Retry policies' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t075]
related: [c24-t007, c24-t075]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Retry policies**

## Short Interview Definition

Retry policies automatically rerun a failed activity a set number of times with a wait between attempts.

## Technical Definition

Activity policy: `retry` (count), `retryIntervalInSeconds` (default 30), `timeout`. Tumbling window triggers also have retry policy. Retries help with transient issues (throttling, network) but not with logic/data errors.

## Detailed Explanation

Ensure activities are idempotent before retrying (e.g., truncate staging first).

## Simple Explanation

Redialing a busy phone a few times.

## Why It Matters

Resilience question.

## How It Works Internally

1. Set retry and interval.
2. Activity fails.
3. Waits.
4. Retries up to count.

## Visual Explanation

Concept map for **Retry policies**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Error Handling & Monitoring"] --> T(["Retry policies"])
  T --> D["What it is<br/>Activity policy: retry (count),<br/>retryIntervalInSeconds (default<br/>30), timeout."]
  T --> W["Why it matters<br/>Resilience question."]
  D --> E["Real example<br/>Throttled API calls succeed on<br/>second attempt."]
  D --> M["Watch out<br/>Retrying non-idempotent inserts."]
```

## Real-World Example

Throttled API calls succeed on second attempt.

## Platform Syntax Reference

```json
"policy": { "timeout": "0.01:00:00", "retry": 3, "retryIntervalInSeconds": 60 }
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Retrying non-idempotent inserts.
- Retrying obvious config errors.

## Troubleshooting

Duplicates after retry → make sink idempotent.

## Interview Questions

### Q: Retry settings?
> level: Basic | type: Definition

retry count, retryIntervalInSeconds, timeout.

### Q: When not to retry?
> level: Intermediate | type: Scenario-based

Non-idempotent operations or permanent errors.

### Q: Duplicates after retry?
> level: Intermediate | type: Troubleshooting

Not idempotent; use truncate/upsert.

## Check Your Understanding

<details>
<summary>Default retry interval?</summary>

**Answer:** 30 seconds.

</details>

## Practice

1. Set retries on a Web activity.

## Summary

- Retry transient errors.
- Idempotency.
- Set timeout.
