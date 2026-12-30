---
id: c24-t006
title: "What is a pipeline?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, what-is-a-pipeline]
objectives:
  - "'What is a pipeline?' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t005]
related: [c24-t007, c24-t012]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**What is a pipeline?**

## Short Interview Definition

A pipeline is a logical group of activities that together perform a task, such as copying data and then transforming it. It is the unit you schedule, parameterize and monitor.

## Technical Definition

A pipeline is a JSON resource with `activities`, `parameters`, `variables`, `concurrency`, `annotations` and `folder`. Activities run in parallel unless connected by dependency conditions. Each execution gets a `RunId`. Pipelines can call other pipelines (Execute Pipeline), be triggered by triggers, and have a concurrency limit to prevent overlapping runs.

## Detailed Explanation

Good pipeline design:
- One clear purpose per pipeline (for example `pl_ingest_sales`).
- Parameters instead of hard-coded values.
- Parent/child pattern: a parent orchestrates, children do one job.
- Set `concurrency` (for example 1) when runs must not overlap.

**Practical situation:** `pl_daily_sales` has Copy (SQL → ADLS) → Databricks Notebook (Silver) → Stored Procedure (log success).

## Simple Explanation

A pipeline is like a recipe card: a list of steps in order. Running the recipe once is a pipeline run.

## Why It Matters

Pipelines are the core object in ADF; every other concept connects to them.

## How It Works Internally

1. Add activities to the canvas.
2. Connect them with success/failure/completion/skipped arrows.
3. Define parameters and variables.
4. Debug, publish and attach a trigger.
5. Each run gets a RunId and status.

## Visual Explanation

Concept map for **What is a pipeline?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Core Components"] --> T(["What is a pipeline?"])
  T --> D["What it is<br/>A pipeline is a JSON resource with<br/>activities, parameters, variables,<br/>concurrency, annotations and<br/>folder."]
  T --> W["Why it matters<br/>Pipelines are the core object in<br/>ADF, every other concept connects<br/>to them."]
  D --> E["Real example<br/>A team split one 60-activity<br/>pipeline into a parent and 6 child<br/>pipelines, which made reruns and<br/>debugging ..."]
  D --> M["Watch out<br/>Building very large pipelines with<br/>dozens of activities."]
```

## Real-World Example

A team split one 60-activity pipeline into a parent and 6 child pipelines, which made reruns and debugging much easier.

## Platform Syntax Reference

```json
{
  "name": "pl_daily_sales",
  "properties": {
    "parameters": { "load_date": { "type": "string" } },
    "concurrency": 1,
    "activities": [ { "name": "CopySales", "type": "Copy" } ]
  }
}
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Building very large pipelines with dozens of activities.
- Leaving concurrency unlimited when runs must not overlap.
- Hard-coding dates and paths.

## Troubleshooting

If two runs overlap and corrupt data, set pipeline `concurrency` to 1 or use a tumbling window trigger; check Monitor for queued runs.

## Interview Questions

### Q: What is a pipeline in ADF?
> level: Basic | type: Definition

A logical grouping of activities that performs a task; the unit you parameterize, schedule and monitor.

### Q: Do activities in a pipeline run sequentially?
> level: Intermediate | type: Definition

Only if connected by dependencies; unconnected activities run in parallel.

### Q: How do you prevent overlapping runs?
> level: Intermediate | type: Scenario-based

Set pipeline concurrency to 1, or use a tumbling window trigger with max concurrency 1.

## Check Your Understanding

<details>
<summary>Two activities are on the canvas with no arrow between them. How do they run?</summary>

**Answer:** In parallel.

</details>

## Practice

1. Design a parent pipeline with two child pipelines.
2. Set concurrency to 1 and trigger two runs to see queuing.

## Summary

- Pipeline = group of activities + parameters + variables.
- Unconnected activities run in parallel.
- Use concurrency and parent/child design.
