---
id: c24-t037
title: "Activity outputs"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, activity-outputs]
objectives:
  - "'Activity outputs' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t036]
related: [c24-t038, c24-t039]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Activity outputs**

## Short Interview Definition

Activity outputs are JSON results of an activity that later activities read with `@activity('Name').output`.

## Technical Definition

Examples: Lookup → `output.firstRow` or `output.value` (array), `output.count`; Get Metadata → `output.childItems`, `output.lastModified`, `output.exists`; Copy → `output.rowsCopied`, `output.rowsRead`, `output.errors`; Web → `output` (response body); Execute Pipeline → `output.pipelineReturnValue`. Only activities upstream (dependency) can be referenced. Output also has `error.message` for failed activities via `@activity('X').error.message`.

## Detailed Explanation

Open an activity's Output in Debug to see exact JSON paths before writing expressions.

## Simple Explanation

Each worker hands a written report to the next worker.

## Why It Matters

Chaining outputs is core ADF logic.

## How It Works Internally

1. Run activity in Debug.
2. Inspect output JSON.
3. Write @activity('X').output.path.
4. Use in next activity.

## Visual Explanation

Concept map for **Activity outputs**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Dynamic Content & Expressions"] --> T(["Activity outputs"])
  T --> D["What it is<br/>Examples: Lookup → output.firstRow<br/>or output.value (array),<br/>output.count, Get Metadata →<br/>output.childItems ..."]
  T --> W["Why it matters<br/>Chaining outputs is core ADF<br/>logic."]
  D --> E["Real example<br/>Failure handler writes<br/>@activity('CopyOrders').error.message<br/>to the error log table."]
  D --> M["Watch out<br/>Wrong case/path (firstrow vs<br/>firstRow)."]
```

## Real-World Example

Failure handler writes `@activity('CopyOrders').error.message` to the error log table.

## Platform Syntax Reference

```json
"@activity('LookupWatermark').output.firstRow.wm"
"@activity('CopyOrders').output.rowsCopied"
"@activity('CopyOrders').error.message"
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Wrong case/path (firstrow vs firstRow).
- Referencing an activity not connected upstream.

## Troubleshooting

'property does not exist' → check output JSON in Monitor; use ?. for optional properties.

## Interview Questions

### Q: How do you read Lookup's first row?
> level: Basic | type: Definition

@activity('Lk').output.firstRow.col.

### Q: How do you capture an error message?
> level: Intermediate | type: Scenario-based

@activity('X').error.message on the failure path.

### Q: Expression fails 'property does not exist'. Fix?
> level: Intermediate | type: Troubleshooting

Inspect output JSON, correct path/case, or use ?. null-safe access.

## Check Your Understanding

<details>
<summary>Copy rows copied expression?</summary>

**Answer:** @activity('Copy').output.rowsCopied

</details>

## Practice

1. Log rowsCopied and error message for a Copy.

## Summary

- @activity('X').output.
- Inspect JSON first.
- error.message on failure.
