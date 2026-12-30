---
id: c21-t002
title: "ETL vs ELT in depth"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, etl-vs-elt-in-depth]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t001]
related: [c21-t003]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**ETL vs ELT in depth**

## Short Interview Definition

ETL transforms extracted data before loading the target; ELT loads raw data first and transforms it using the target platform. Both require quality controls and idempotent loading.

## Technical Definition

ETL transforms extracted data before loading the target; ELT loads raw data first and transforms it using the target platform. Both require quality controls and idempotent loading.

## Detailed Explanation

ETL transforms extracted data before loading the target; ELT loads raw data first and transforms it using the target platform. Both require quality controls and idempotent loading.

**Practical situation:** An ETL service cleans CSV before warehouse insertion; an ELT lakehouse lands raw CSV then creates Silver tables.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, An ETL service cleans CSV before warehouse insertion; an ELT lakehouse lands raw CSV then creates Silver tables.

## Why It Matters

ETL transforms extracted data before loading the target; ELT loads raw data first and transforms it using the target platform. Both require quality controls and idempotent loading. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: ETL transforms extracted data before loading the target; ELT loads raw data first and transforms it using the target platform. Both require quality controls and idempotent loading.
3. **Output.** An ETL service cleans CSV before warehouse insertion; an ELT lakehouse lands raw CSV then creates Silver tables.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

This diagram shows how **ETL vs ELT in depth** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  subgraph ETL["ETL"]
    E1["Extract"] --> T1["Transform on ETL server"] --> L1["Load clean data"]
  end
  subgraph ELT["ELT"]
    E2["Extract"] --> L2["Load raw into lake/warehouse"] --> T2["Transform with SQL / Spark there"]
  end
```

## Comparison Table

| Approach | Transformation location | Benefit |
| --- | --- | --- |
| ETL | Before load | Control before target |
| ELT | Inside target | Scalable target compute |

## Real-World Example

An ETL service cleans CSV before warehouse insertion; an ELT lakehouse lands raw CSV then creates Silver tables.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: ETL vs ELT in depth
> level: Basic | type: Definition

ETL transforms extracted data before loading the target; ELT loads raw data first and transforms it using the target platform. Both require quality controls and idempotent loading.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

An ETL service cleans CSV before warehouse insertion; an ELT lakehouse lands raw CSV then creates Silver tables.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** ETL transforms extracted data before loading the target; ELT loads raw data first and transforms it using the target platform. Both require quality controls and idempotent loading. **Example:** An ETL service cleans CSV before warehouse insertion; an ELT lakehouse lands raw CSV then creates Silver tables.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- ETL transforms extracted data before loading the target; ELT loads raw data first and transforms it using the target platform. Both require quality controls and idempotent loading.
- An ETL service cleans CSV before warehouse insertion; an ELT lakehouse lands raw CSV then creates Silver tables.
