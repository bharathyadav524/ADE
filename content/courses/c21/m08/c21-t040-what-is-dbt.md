---
id: c21-t040
title: "What is dbt?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, what-is-dbt]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t039]
related: [c21-t041]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**What is dbt?**

## Short Interview Definition

dbt is a transformation framework that compiles versioned SQL models and manages dependencies, tests and documentation in an analytical database.

## Technical Definition

dbt is a transformation framework that compiles versioned SQL models and manages dependencies, tests and documentation in an analytical database.

## Detailed Explanation

dbt is a transformation framework that compiles versioned SQL models and manages dependencies, tests and documentation in an analytical database.

**Practical situation:** A dbt model selects from staging orders and creates daily revenue.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, A dbt model selects from staging orders and creates daily revenue.

## Why It Matters

dbt is a transformation framework that compiles versioned SQL models and manages dependencies, tests and documentation in an analytical database. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: dbt is a transformation framework that compiles versioned SQL models and manages dependencies, tests and documentation in an analytical database.
3. **Output.** A dbt model selects from staging orders and creates daily revenue.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

Concept map for **What is dbt?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["ETL, ELT & Data Pipelines<br/>module: Tools"] --> T(["What is dbt?"])
  T --> D["What it is<br/>dbt is a transformation framework<br/>that compiles versioned SQL models<br/>and manages dependencies, tests<br/>and documentation ..."]
  T --> W["Why it matters<br/>dbt is a transformation framework<br/>that compiles versioned SQL models<br/>and manages dependencies ..."]
  D --> E["Real example<br/>A dbt model selects from staging<br/>orders and creates daily revenue."]
  D --> M["Watch out<br/>Retrying a write that is not<br/>idempotent and producing<br/>duplicates."]
```

## Real-World Example

A dbt model selects from staging orders and creates daily revenue.

## Platform Syntax Reference

```sql
-- dbt model example (models/daily_revenue.sql)
SELECT order_date, SUM(amount) AS revenue
FROM {{ ref('stg_orders') }}
GROUP BY order_date
```

**Not executed:** Requires a configured external platform and version-specific verification.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: What is dbt?
> level: Basic | type: Definition

dbt is a transformation framework that compiles versioned SQL models and manages dependencies, tests and documentation in an analytical database.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

A dbt model selects from staging orders and creates daily revenue.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** dbt is a transformation framework that compiles versioned SQL models and manages dependencies, tests and documentation in an analytical database. **Example:** A dbt model selects from staging orders and creates daily revenue.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- dbt is a transformation framework that compiles versioned SQL models and manages dependencies, tests and documentation in an analytical database.
- A dbt model selects from staging orders and creates daily revenue.
