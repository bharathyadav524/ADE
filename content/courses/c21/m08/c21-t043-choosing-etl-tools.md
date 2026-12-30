---
id: c21-t043
title: "Choosing ETL tools"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, choosing-etl-tools]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t042]
related: [c21-t044]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Choosing ETL tools**

## Short Interview Definition

Choose ETL tools by evaluating source connectors, CDC, scale, latency, orchestration, governance, cost, support and recovery requirements.

## Technical Definition

Choose ETL tools by evaluating source connectors, CDC, scale, latency, orchestration, governance, cost, support and recovery requirements.

## Detailed Explanation

Choose ETL tools by evaluating source connectors, CDC, scale, latency, orchestration, governance, cost, support and recovery requirements.

**Practical situation:** Select ADF for Azure integrations, dbt for warehouse SQL transformations and Spark for large-scale processing.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, Select ADF for Azure integrations, dbt for warehouse SQL transformations and Spark for large-scale processing.

## Why It Matters

Choose ETL tools by evaluating source connectors, CDC, scale, latency, orchestration, governance, cost, support and recovery requirements. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: Choose ETL tools by evaluating source connectors, CDC, scale, latency, orchestration, governance, cost, support and recovery requirements.
3. **Output.** Select ADF for Azure integrations, dbt for warehouse SQL transformations and Spark for large-scale processing.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Comparison Table

| Tool | Primary role |
| --- | --- |
| ADF | Azure orchestration and copy |
| dbt | SQL transformations |
| Spark | Distributed compute |
| Airflow | Workflow orchestration |

## Visual Explanation

This diagram shows how **Choosing ETL tools** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  subgraph ETL["ETL"]
    E1["Extract"] --> T1["Transform on ETL server"] --> L1["Load clean data"]
  end
  subgraph ELT["ELT"]
    E2["Extract"] --> L2["Load raw into lake/warehouse"] --> T2["Transform with SQL / Spark there"]
  end
```

## Real-World Example

Select ADF for Azure integrations, dbt for warehouse SQL transformations and Spark for large-scale processing.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: Choosing ETL tools
> level: Basic | type: Definition

Choose ETL tools by evaluating source connectors, CDC, scale, latency, orchestration, governance, cost, support and recovery requirements.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Select ADF for Azure integrations, dbt for warehouse SQL transformations and Spark for large-scale processing.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Choose ETL tools by evaluating source connectors, CDC, scale, latency, orchestration, governance, cost, support and recovery requirements. **Example:** Select ADF for Azure integrations, dbt for warehouse SQL transformations and Spark for large-scale processing.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- Choose ETL tools by evaluating source connectors, CDC, scale, latency, orchestration, governance, cost, support and recovery requirements.
- Select ADF for Azure integrations, dbt for warehouse SQL transformations and Spark for large-scale processing.
