---
id: c24-t080
title: "Debugging failures"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, debugging-failures]
objectives:
  - "'Debugging failures' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t079]
related: [c24-t079, c24-t037]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Debugging failures**

## Short Interview Definition

Debugging failures means reading the error, checking the activity input/output, identifying the layer (trigger, expression, dataset, linked service, IR, source/sink) and fixing it.

## Technical Definition

Common error classes: expression/template errors, auth (401/403/login failed), network/IR (timeouts, SHIR offline), path not found, schema/type conversion, throttling (429), sink constraints. Tools: activity input JSON, error code, Copy details, SHIR logs, Test connection, Debug with breakpoints ('Debug until').

## Detailed Explanation

Reproduce in Debug with same parameters as the failed run.

## Simple Explanation

A doctor checks symptoms, then tests one organ at a time.

## Why It Matters

Scenario troubleshooting questions are common.

## How It Works Internally

1. Read error code/message.
2. Check input JSON values.
3. Classify layer.
4. Reproduce in Debug.
5. Fix and rerun.

## Visual Explanation

```mermaid
flowchart TB
  E["Error"] --> C{"Type"}
  C -->|"expression"| X["Check dynamic content"]
  C -->|"401/403"| AU["Auth/RBAC"]
  C -->|"timeout"| IR["IR/network"]
  C -->|"path"| DS["Dataset params"]
  C -->|"type"| MP["Mapping/schema"]
```

## Comparison Table

| Error | Likely fix |
| --- | --- |
| 403 on ADLS | RBAC for MI |
| Login failed | Credentials/Key Vault |
| Path not found | Dataset parameter |
| Conversion failed | Mapping/types |
| 429 | Retry + throttle |

## Real-World Example

A 'path not found' was caused by an empty load_date parameter in a manual run.

## Common Mistakes

- Changing many things at once.
- Not checking evaluated inputs.

## Troubleshooting

Always compare a successful run's input with the failed run's input.

## Interview Questions

### Q: How do you debug a failed pipeline?
> level: Intermediate | type: Troubleshooting

Read error, inspect input/output, classify layer, reproduce in Debug, fix, rerun.

### Q: Copy fails 403 on ADLS?
> level: Basic | type: Troubleshooting

Assign Storage Blob Data role to MI.

### Q: Works in Debug, fails when triggered?
> level: Advanced | type: Troubleshooting

Unpublished changes, different parameters, or IR/identity differences.

## Check Your Understanding

<details>
<summary>First thing to check after an error?</summary>

**Answer:** Error message and evaluated activity input.

</details>

## Practice

1. Break a dataset path deliberately and debug it.

## Summary

- Classify the layer.
- Inspect inputs.
- Reproduce in Debug.
