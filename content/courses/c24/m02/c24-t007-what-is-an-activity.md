---
id: c24-t007
title: "What is an activity?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, what-is-an-activity]
objectives:
  - "'What is an activity?' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t006]
related: [c24-t006, c24-t018, c24-t038]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**What is an activity?**

## Short Interview Definition

An activity is a single step in a pipeline. ADF has three kinds: data movement (Copy), data transformation (Data Flow, Databricks, Stored Procedure ...) and control flow (Lookup, ForEach, If, Until, Execute Pipeline ...).

## Technical Definition

Each activity has a `type`, `typeProperties`, optional `linkedServiceName`, `dependsOn` conditions and a `policy` (timeout, retry, retryIntervalInSeconds, secureInput/secureOutput). Activity outputs are JSON that later activities read with `@activity('Name').output`. Limits apply, for example a maximum number of activities per pipeline (check current ADF limits).

## Detailed Explanation

| Category | Examples |
| --- | --- |
| Data movement | Copy |
| Transformation | Data Flow, Databricks Notebook/Jar/Python, Stored Procedure, Azure Function, HDInsight, Synapse notebook |
| Control flow | Lookup, Get Metadata, ForEach, If Condition, Switch, Until, Wait, Filter, Set/Append Variable, Execute Pipeline, Web, Fail |

**Practical situation:** Lookup reads a control table, ForEach loops over its rows, and inside it a Copy activity copies each table.

## Simple Explanation

If a pipeline is a recipe, activities are the single steps: 'cut vegetables', 'boil water', 'check salt'.

## Why It Matters

Knowing activity categories and their policies (retry, timeout, secure output) is basic interview material.

## How It Works Internally

1. Pick an activity from the toolbox.
2. Set its linked service/dataset if needed.
3. Configure typeProperties.
4. Set policy: timeout, retries, secure output.
5. Connect dependencies and read outputs downstream.

## Visual Explanation

Concept map for **What is an activity?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Core Components"] --> T(["What is an activity?"])
  T --> D["What it is<br/>Each activity has a type,<br/>typeProperties, optional<br/>linkedServiceName, dependsOn<br/>conditions and a policy (timeout<br/>..."]
  T --> W["Why it matters<br/>Knowing activity categories and<br/>their policies (retry, timeout,<br/>secure output) is basic interview<br/>..."]
  D --> E["Real example<br/>A Web activity fetching a token<br/>has secureOutput enabled so the<br/>token does not appear in<br/>monitoring logs."]
  D --> M["Watch out<br/>Leaving the default 12-hour<br/>timeout on short tasks, so hung<br/>runs waste hours."]
```

## Comparison Table

| Policy setting | Meaning |
| --- | --- |
| timeout | Maximum run time (default 12 hours) |
| retry | Retry attempts on failure |
| retryIntervalInSeconds | Wait between retries (default 30) |
| secureOutput | Hide output from logs (e.g. secrets) |

## Real-World Example

A Web activity fetching a token has secureOutput enabled so the token does not appear in monitoring logs.

## Platform Syntax Reference

```json
{
  "name": "RunSilverNotebook",
  "type": "DatabricksNotebook",
  "dependsOn": [ { "activity": "CopySales", "dependencyConditions": [ "Succeeded" ] } ],
  "policy": { "timeout": "0.02:00:00", "retry": 2, "retryIntervalInSeconds": 120 },
  "typeProperties": { "notebookPath": "/pipelines/silver_sales",
                      "baseParameters": { "load_date": "@pipeline().parameters.load_date" } },
  "linkedServiceName": { "referenceName": "ls_databricks", "type": "LinkedServiceReference" }
}
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Leaving the default 12-hour timeout on short tasks, so hung runs waste hours.
- Not using secureOutput for tokens and passwords.
- Retrying non-idempotent activities blindly.

## Troubleshooting

If an activity hangs, check its timeout and the external service (Databricks job, SQL session). Set a realistic timeout so failures surface quickly.

## Interview Questions

### Q: What types of activities does ADF have?
> level: Basic | type: Definition

Data movement (Copy), transformation (Data Flow, Notebook, Stored Procedure...), and control flow (Lookup, ForEach, If, Until...).

### Q: What is an activity policy?
> level: Intermediate | type: Definition

Settings for timeout, retry count, retry interval and secure input/output.

### Q: How do you hide sensitive output?
> level: Intermediate | type: Scenario-based

Enable secureOutput (and secureInput) on the activity so values are not logged in monitoring.

## Check Your Understanding

<details>
<summary>Which category does ForEach belong to?</summary>

**Answer:** Control flow.

</details>

## Practice

1. Set retry and timeout on a Copy activity.
2. Read one activity's output in the next activity.

## Summary

- Activity = one step.
- Three categories: movement, transformation, control.
- Set policy: timeout, retry, secure output.
