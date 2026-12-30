---
id: c21-t006
title: "Extracting from databases"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, extracting-from-databases]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t005]
related: [c21-t007]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Extracting from databases**

## Short Interview Definition

Database extraction reads source records through queries, snapshots or change streams with appropriate isolation, permissions and incremental boundaries.

## Technical Definition

Database extraction reads source records through queries, snapshots or change streams with appropriate isolation, permissions and incremental boundaries.

## Detailed Explanation

Database extraction reads source records through queries, snapshots or change streams with appropriate isolation, permissions and incremental boundaries.

**Practical situation:** Read orders from SQL Server using a read-only account and stable ordering.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, Read orders from SQL Server using a read-only account and stable ordering.

## Why It Matters

Database extraction reads source records through queries, snapshots or change streams with appropriate isolation, permissions and incremental boundaries. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: Database extraction reads source records through queries, snapshots or change streams with appropriate isolation, permissions and incremental boundaries.
3. **Output.** Read orders from SQL Server using a read-only account and stable ordering.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

Concept map for **Extracting from databases**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["ETL, ELT & Data Pipelines<br/>module: Extraction"] --> T(["Extracting from databases"])
  T --> D["What it is<br/>Database extraction reads source<br/>records through queries, snapshots<br/>or change streams with appropriate<br/>isolation ..."]
  T --> W["Why it matters<br/>Database extraction reads source<br/>records through queries, snapshots<br/>or change streams with ..."]
  D --> E["Real example<br/>Read orders from SQL Server using<br/>a read-only account and stable<br/>ordering."]
  D --> M["Watch out<br/>Retrying a write that is not<br/>idempotent and producing<br/>duplicates."]
```

## Real-World Example

Read orders from SQL Server using a read-only account and stable ordering.

## Python Syntax and Verified Output

```python
import sqlite3
db=sqlite3.connect(":memory:")
db.execute("CREATE TABLE orders(id INTEGER,amount INTEGER)")
db.executemany("INSERT INTO orders VALUES(?,?)",[(1,20),(2,30)])
print(db.execute("SELECT SUM(amount) FROM orders").fetchone()[0])
```

```text
50
```

This local example was executed with Python.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: Extracting from databases
> level: Basic | type: Definition

Database extraction reads source records through queries, snapshots or change streams with appropriate isolation, permissions and incremental boundaries.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Read orders from SQL Server using a read-only account and stable ordering.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Database extraction reads source records through queries, snapshots or change streams with appropriate isolation, permissions and incremental boundaries. **Example:** Read orders from SQL Server using a read-only account and stable ordering.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- Database extraction reads source records through queries, snapshots or change streams with appropriate isolation, permissions and incremental boundaries.
- Read orders from SQL Server using a read-only account and stable ordering.
