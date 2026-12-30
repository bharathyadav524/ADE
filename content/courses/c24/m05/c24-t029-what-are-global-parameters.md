---
id: c24-t029
title: "What are global parameters?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, what-are-global-parameters]
objectives:
  - "'What are global parameters?' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t028]
related: [c24-t026, c24-t089]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**What are global parameters?**

## Short Interview Definition

Global parameters are factory-wide constants that any pipeline can read, such as environment name or storage account name.

## Technical Definition

Created in Manage → Global parameters; read with `@pipeline().globalParameters.name`. They are included in ARM templates and can be overridden per environment in CI/CD. They cannot be changed during a run.

## Detailed Explanation

Use for values shared by all pipelines (env = dev/test/prod, lake account, alert email). Keep the list short.

## Simple Explanation

A notice board in the office everyone reads.

## Why It Matters

Common in CI/CD discussions.

## How It Works Internally

1. Create in Manage hub.
2. Reference in pipelines.
3. Include in ARM template.
4. Override per environment at deployment.

## Visual Explanation

Concept map for **What are global parameters?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Parameters & Variables"] --> T(["What are global parameters?"])
  T --> D["What it is<br/>Created in Manage → Global<br/>parameters, read with<br/>@pipeline().globalParameters.name."]
  T --> W["Why it matters<br/>Common in CI/CD discussions."]
  D --> E["Real example<br/>env = dev/prod changes audit table<br/>names automatically after<br/>deployment."]
  D --> M["Watch out<br/>Using global parameters for<br/>per-run values."]
```

## Real-World Example

`env` = dev/prod changes audit table names automatically after deployment.

## Platform Syntax Reference

```json
"folder": "@concat(pipeline().globalParameters.env, '/raw/sales')"
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Using global parameters for per-run values.
- Forgetting to include them in the ARM template for deployment.

## Troubleshooting

Prod shows dev values → check global parameter override in the release pipeline.

## Interview Questions

### Q: What are global parameters?
> level: Basic | type: Definition

Factory-wide constants readable by all pipelines.

### Q: Global vs pipeline parameter?
> level: Intermediate | type: Comparison

Global = shared constant per factory; pipeline = per-run input.

### Q: How do they differ across environments?
> level: Advanced | type: Scenario-based

Override them in ARM template parameters during CI/CD.

## Check Your Understanding

<details>
<summary>Expression for global parameter env?</summary>

**Answer:** @pipeline().globalParameters.env

</details>

## Practice

1. Create env global parameter and use it in a path.

## Summary

- Factory-wide constants.
- Override in CI/CD.
- Not for per-run values.
