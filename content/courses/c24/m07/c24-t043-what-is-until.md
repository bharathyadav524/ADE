---
id: c24-t043
title: "What is Until?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, what-is-until]
objectives:
  - "'What is Until?' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t042]
related: [c24-t044, c24-t074]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**What is Until?**

## Short Interview Definition

Until repeats activities until a condition becomes true or a timeout is reached, like a do-while loop.

## Technical Definition

Runs inner activities first, then evaluates `expression`; stops when true. Has a `timeout`. Used for polling (wait for a file, API job status) and paging. Use Wait inside to avoid tight loops.

## Detailed Explanation

Always set a sensible timeout and a Wait between checks.

## Simple Explanation

Knocking on a door every 5 minutes until someone opens or you give up at 1 hour.

## Why It Matters

Polling patterns are common in API and file ingestion.

## How It Works Internally

1. Inner activities run.
2. Condition checked.
3. If false, repeat.
4. Stop on true or timeout.

## Visual Explanation

```mermaid
flowchart LR
  U["Until"] --> C["Web: check job status"]
  C --> W["Wait 60s"]
  W --> Q{"status == 'Succeeded'?"}
  Q -->|"No"| C
  Q -->|"Yes"| E["Continue"]
```

## Real-World Example

Poll an export API every minute until the report file is ready.

## Platform Syntax Reference

```json
"expression": { "value": "@equals(variables('status'),'Succeeded')", "type": "Expression" },
"timeout": "0.01:00:00"
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- No Wait inside, hammering the API.
- No timeout.

## Troubleshooting

Loop never ends → print status each iteration; check JSON path of status.

## Interview Questions

### Q: What is Until?
> level: Basic | type: Definition

A loop that runs until a condition is true or timeout.

### Q: Until vs ForEach?
> level: Basic | type: Comparison

ForEach over known array; Until repeats until a condition.

### Q: How do you poll an API safely?
> level: Intermediate | type: Scenario-based

Until with Web + Wait and a timeout.

## Check Your Understanding

<details>
<summary>Is the condition checked before or after the first run?</summary>

**Answer:** After (do-while).

</details>

## Practice

1. Poll for a file using Get Metadata in Until.

## Summary

- Do-while loop.
- Wait + timeout.
- Polling pattern.
