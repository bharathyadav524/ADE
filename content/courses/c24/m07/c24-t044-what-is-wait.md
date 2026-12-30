---
id: c24-t044
title: "What is Wait?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, what-is-wait]
objectives:
  - "'What is Wait?' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t043]
related: [c24-t043]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**What is Wait?**

## Short Interview Definition

Wait pauses the pipeline for a set number of seconds.

## Technical Definition

`waitTimeInSeconds` can be dynamic. It does not consume IR compute but the pipeline run stays active. Often used inside Until or before retrying an external system.

## Detailed Explanation

Use short waits for polling; for long delays prefer triggers instead of keeping runs open.

## Simple Explanation

A pause button between steps.

## Why It Matters

Simple, but used in polling and rate-limiting answers.

## How It Works Internally

1. Set seconds.
2. Pipeline pauses.
3. Next activity continues.

## Visual Explanation

Concept map for **What is Wait?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Control Flow"] --> T(["What is Wait?"])
  T --> D["What it is<br/>waitTimeInSeconds can be dynamic."]
  T --> W["Why it matters<br/>Simple, but used in polling and<br/>rate-limiting answers."]
  D --> E["Real example<br/>Wait 30 seconds between API pages<br/>to respect rate limits."]
  D --> M["Watch out<br/>Very long waits instead of<br/>scheduling."]
```

## Real-World Example

Wait 30 seconds between API pages to respect rate limits.

## Platform Syntax Reference

```json
{ "name": "Wait2Min", "type": "Wait", "typeProperties": { "waitTimeInSeconds": 120 } }
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Very long waits instead of scheduling.
- Waits without Until timeouts.

## Troubleshooting

Pipeline durations too long → check total wait time in activity runs.

## Interview Questions

### Q: What is Wait activity?
> level: Basic | type: Definition

Pauses the pipeline for a given time.

### Q: Where is it used?
> level: Basic | type: Scenario-based

Polling loops and rate limiting.

### Q: Can wait time be dynamic?
> level: Basic | type: Definition

Yes, with an expression.

## Check Your Understanding

<details>
<summary>Which property sets the pause?</summary>

**Answer:** waitTimeInSeconds.

</details>

## Practice

1. Add Wait in an Until polling loop.

## Summary

- Pause in seconds.
- Polling and rate limits.
- Avoid long waits.
