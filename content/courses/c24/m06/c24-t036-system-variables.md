---
id: c24-t036
title: "System variables"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, system-variables]
objectives:
  - "'System variables' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t035]
related: [c24-t032, c24-t077]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**System variables**

## Short Interview Definition

System variables give run context: pipeline name, run ID, trigger time, data factory name and more.

## Technical Definition

Pipeline scope: `@pipeline().DataFactory`, `.Pipeline`, `.RunId`, `.TriggerType`, `.TriggerId`, `.TriggerName`, `.TriggerTime`, `.GroupId`, `.TriggeredByPipelineName`, `.TriggeredByPipelineRunId`. Trigger scope (in trigger definitions): `@trigger().scheduledTime`, `@trigger().startTime`, `@trigger().outputs.windowStartTime/windowEndTime`, `@triggerBody().fileName/folderPath` for storage events, `@triggerBody().event` for custom events.

## Detailed Explanation

System variables are essential for logging and lineage: write RunId and pipeline name to every audit row.

## Simple Explanation

The stamp on a parcel showing who sent it, when, and its tracking number.

## Why It Matters

Logging and audit questions use them.

## How It Works Internally

1. Reference in activities or triggers.
2. ADF fills values at runtime.
3. Store in audit tables or paths.

## Visual Explanation

Concept map for **System variables**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Dynamic Content & Expressions"] --> T(["System variables"])
  T --> D["What it is<br/>Pipeline scope:<br/>@pipeline().DataFactory,<br/>.Pipeline, .RunId, .TriggerType,<br/>.TriggerId, .TriggerName,<br/>.TriggerTime ..."]
  T --> W["Why it matters<br/>Logging and audit questions use<br/>them."]
  D --> E["Real example<br/>Support finds the exact failed run<br/>in Monitor using the RunId saved<br/>in the audit table."]
  D --> M["Watch out<br/>Using @trigger() inside pipeline<br/>activities (map it to a parameter<br/>in the trigger instead)."]
```

## Real-World Example

Support finds the exact failed run in Monitor using the RunId saved in the audit table.

## Platform Syntax Reference

```json
"storedProcedureParameters": {
  "pipeline_name": { "value": "@pipeline().Pipeline", "type": "String" },
  "run_id":        { "value": "@pipeline().RunId", "type": "String" },
  "trigger_time":  { "value": "@pipeline().TriggerTime", "type": "DateTime" } }
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Using @trigger() inside pipeline activities (map it to a parameter in the trigger instead).
- Not logging RunId.

## Troubleshooting

Trigger values empty in pipeline → pass them via trigger parameter mapping.

## Interview Questions

### Q: Name some system variables.
> level: Basic | type: Definition

@pipeline().RunId, .Pipeline, .TriggerTime, .DataFactory, .TriggerName.

### Q: How do you get the file name from a storage event?
> level: Intermediate | type: Definition

@triggerBody().fileName mapped to a pipeline parameter.

### Q: Why log RunId?
> level: Intermediate | type: Scenario-based

To link audit records to Monitor runs for troubleshooting.

## Check Your Understanding

<details>
<summary>Expression for current run ID?</summary>

**Answer:** @pipeline().RunId

</details>

## Practice

1. Log pipeline name, RunId and TriggerTime into a SQL table.

## Summary

- Run context values.
- Trigger values via parameters.
- Use for logging.
