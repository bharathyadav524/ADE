---
id: c21-t042
title: "What is Fivetran/Airbyte?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, what-is-fivetran-airbyte]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t041]
related: [c21-t043]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**What is Fivetran/Airbyte?**

## Short Interview Definition

Fivetran is a managed data-integration service, while Airbyte offers connector-based data movement with open-source and managed options; capabilities depend on connector and deployment.

## Technical Definition

Fivetran is a managed data-integration service, while Airbyte offers connector-based data movement with open-source and managed options; capabilities depend on connector and deployment.

## Detailed Explanation

Fivetran is a managed data-integration service, while Airbyte offers connector-based data movement with open-source and managed options; capabilities depend on connector and deployment.

**Practical situation:** Sync a CRM source into an analytical database using a configured connector.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, Sync a CRM source into an analytical database using a configured connector.

## Why It Matters

Fivetran is a managed data-integration service, while Airbyte offers connector-based data movement with open-source and managed options; capabilities depend on connector and deployment. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: Fivetran is a managed data-integration service, while Airbyte offers connector-based data movement with open-source and managed options; capabilities depend on connector and deployment.
3. **Output.** Sync a CRM source into an analytical database using a configured connector.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

Concept map for **What is Fivetran/Airbyte?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["ETL, ELT & Data Pipelines<br/>module: Tools"] --> T(["What is Fivetran/Airbyte?"])
  T --> D["What it is<br/>Fivetran is a managed<br/>data-integration service, while<br/>Airbyte offers connector-based<br/>data movement with open-source and<br/>..."]
  T --> W["Why it matters<br/>Fivetran is a managed<br/>data-integration service, while<br/>Airbyte offers connector-based<br/>data movement ..."]
  D --> E["Real example<br/>Sync a CRM source into an<br/>analytical database using a<br/>configured connector."]
  D --> M["Watch out<br/>Retrying a write that is not<br/>idempotent and producing<br/>duplicates."]
```

## Real-World Example

Sync a CRM source into an analytical database using a configured connector.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: What is Fivetran/Airbyte?
> level: Basic | type: Definition

Fivetran is a managed data-integration service, while Airbyte offers connector-based data movement with open-source and managed options; capabilities depend on connector and deployment.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Sync a CRM source into an analytical database using a configured connector.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Fivetran is a managed data-integration service, while Airbyte offers connector-based data movement with open-source and managed options; capabilities depend on connector and deployment. **Example:** Sync a CRM source into an analytical database using a configured connector.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- Fivetran is a managed data-integration service, while Airbyte offers connector-based data movement with open-source and managed options; capabilities depend on connector and deployment.
- Sync a CRM source into an analytical database using a configured connector.
