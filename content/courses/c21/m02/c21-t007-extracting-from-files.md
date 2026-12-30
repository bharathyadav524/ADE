---
id: c21-t007
title: "Extracting from files"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, extracting-from-files]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t006]
related: [c21-t008]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Extracting from files**

## Short Interview Definition

File extraction discovers, reads and validates source files while handling encoding, compression, schema and partial-file delivery.

## Technical Definition

File extraction discovers, reads and validates source files while handling encoding, compression, schema and partial-file delivery.

## Detailed Explanation

File extraction discovers, reads and validates source files while handling encoding, compression, schema and partial-file delivery.

**Practical situation:** Process a vendor CSV only after its upload is complete and checksum verified.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, Process a vendor CSV only after its upload is complete and checksum verified.

## Why It Matters

File extraction discovers, reads and validates source files while handling encoding, compression, schema and partial-file delivery. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: File extraction discovers, reads and validates source files while handling encoding, compression, schema and partial-file delivery.
3. **Output.** Process a vendor CSV only after its upload is complete and checksum verified.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

Concept map for **Extracting from files**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["ETL, ELT & Data Pipelines<br/>module: Extraction"] --> T(["Extracting from files"])
  T --> D["What it is<br/>File extraction discovers, reads<br/>and validates source files while<br/>handling encoding, compression,<br/>schema and ..."]
  T --> W["Why it matters<br/>File extraction discovers, reads<br/>and validates source files while<br/>handling encoding, compression ..."]
  D --> E["Real example<br/>Process a vendor CSV only after<br/>its upload is complete and<br/>checksum verified."]
  D --> M["Watch out<br/>Retrying a write that is not<br/>idempotent and producing<br/>duplicates."]
```

## Real-World Example

Process a vendor CSV only after its upload is complete and checksum verified.

## Python Syntax and Verified Output

```python
import csv,io
rows=list(csv.DictReader(io.StringIO("id,amount\n1,20\n2,30")))
print(len(rows))
```

```text
2
```

This local example was executed with Python.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: Extracting from files
> level: Basic | type: Definition

File extraction discovers, reads and validates source files while handling encoding, compression, schema and partial-file delivery.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Process a vendor CSV only after its upload is complete and checksum verified.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** File extraction discovers, reads and validates source files while handling encoding, compression, schema and partial-file delivery. **Example:** Process a vendor CSV only after its upload is complete and checksum verified.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- File extraction discovers, reads and validates source files while handling encoding, compression, schema and partial-file delivery.
- Process a vendor CSV only after its upload is complete and checksum verified.
