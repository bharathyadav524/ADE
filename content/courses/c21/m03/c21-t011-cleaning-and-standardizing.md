---
id: c21-t011
title: "Cleaning and standardizing"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, cleaning-and-standardizing]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t010]
related: [c21-t012]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Cleaning and standardizing**

## Short Interview Definition

Cleaning fixes or quarantines invalid values; standardizing converts fields to consistent types, units, formats and naming conventions.

## Technical Definition

Cleaning fixes or quarantines invalid values; standardizing converts fields to consistent types, units, formats and naming conventions.

## Detailed Explanation

Cleaning fixes or quarantines invalid values; standardizing converts fields to consistent types, units, formats and naming conventions.

**Practical situation:** Trim city names, cast amounts to integers and reject negative amounts.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, Trim city names, cast amounts to integers and reject negative amounts.

## Why It Matters

Cleaning fixes or quarantines invalid values; standardizing converts fields to consistent types, units, formats and naming conventions. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: Cleaning fixes or quarantines invalid values; standardizing converts fields to consistent types, units, formats and naming conventions.
3. **Output.** Trim city names, cast amounts to integers and reject negative amounts.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

Concept map for **Cleaning and standardizing**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["ETL, ELT & Data Pipelines<br/>module: Transformation"] --> T(["Cleaning and standardizing"])
  T --> D["What it is<br/>Cleaning fixes or quarantines<br/>invalid values, standardizing<br/>converts fields to consistent<br/>types, units, formats and ..."]
  T --> W["Why it matters<br/>Cleaning fixes or quarantines<br/>invalid values, standardizing<br/>converts fields to consistent<br/>types ..."]
  D --> E["Real example<br/>Trim city names, cast amounts to<br/>integers and reject negative<br/>amounts."]
  D --> M["Watch out<br/>Retrying a write that is not<br/>idempotent and producing<br/>duplicates."]
```

## Real-World Example

Trim city names, cast amounts to integers and reject negative amounts.

## Python Syntax and Verified Output

```python
raw=[{"id":1,"amount":"20"},{"id":2,"amount":"-5"}]
print([int(r["amount"]) for r in raw if int(r["amount"])>=0])
```

```text
[20]
```

This local example was executed with Python.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: Cleaning and standardizing
> level: Basic | type: Definition

Cleaning fixes or quarantines invalid values; standardizing converts fields to consistent types, units, formats and naming conventions.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Trim city names, cast amounts to integers and reject negative amounts.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Cleaning fixes or quarantines invalid values; standardizing converts fields to consistent types, units, formats and naming conventions. **Example:** Trim city names, cast amounts to integers and reject negative amounts.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- Cleaning fixes or quarantines invalid values; standardizing converts fields to consistent types, units, formats and naming conventions.
- Trim city names, cast amounts to integers and reject negative amounts.
