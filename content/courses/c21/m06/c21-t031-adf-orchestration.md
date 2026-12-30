---
id: c21-t031
title: "ADF orchestration"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, adf-orchestration]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t030]
related: [c21-t032]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**ADF orchestration**

## Short Interview Definition

Azure Data Factory orchestrates data movement and processing through pipelines, activities, datasets, linked services, integration runtimes and triggers.

## Technical Definition

Azure Data Factory orchestrates data movement and processing through pipelines, activities, datasets, linked services, integration runtimes and triggers.

## Detailed Explanation

Azure Data Factory orchestrates data movement and processing through pipelines, activities, datasets, linked services, integration runtimes and triggers.

**Practical situation:** An ADF pipeline copies SQL orders to ADLS then starts a Databricks notebook.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, An ADF pipeline copies SQL orders to ADLS then starts a Databricks notebook.

## Why It Matters

Azure Data Factory orchestrates data movement and processing through pipelines, activities, datasets, linked services, integration runtimes and triggers. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: Azure Data Factory orchestrates data movement and processing through pipelines, activities, datasets, linked services, integration runtimes and triggers.
3. **Output.** An ADF pipeline copies SQL orders to ADLS then starts a Databricks notebook.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

This diagram shows how **ADF orchestration** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  A["extract_orders"] --> C["transform_sales"]
  B["extract_customers"] --> C
  C --> D["load_warehouse"]
  D --> E["refresh_dashboard"]
  C -.->|"fail: retry 3x with backoff, then alert"| C
```

## Real-World Example

An ADF pipeline copies SQL orders to ADLS then starts a Databricks notebook.

## Platform Syntax Reference

```text
ADF pipeline components:
Trigger -> Pipeline -> Copy Activity -> Dataset / Linked Service
Integration Runtime executes data movement.
Monitor run IDs, failures and row counts.
```

**Not executed:** Requires a configured external platform and version-specific verification.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: ADF orchestration
> level: Basic | type: Definition

Azure Data Factory orchestrates data movement and processing through pipelines, activities, datasets, linked services, integration runtimes and triggers.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

An ADF pipeline copies SQL orders to ADLS then starts a Databricks notebook.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Azure Data Factory orchestrates data movement and processing through pipelines, activities, datasets, linked services, integration runtimes and triggers. **Example:** An ADF pipeline copies SQL orders to ADLS then starts a Databricks notebook.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- Azure Data Factory orchestrates data movement and processing through pipelines, activities, datasets, linked services, integration runtimes and triggers.
- An ADF pipeline copies SQL orders to ADLS then starts a Databricks notebook.
