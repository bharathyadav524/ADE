---
id: c21-t037
title: "Data reconciliation"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, data-reconciliation]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t036]
related: [c21-t038]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Data reconciliation**

## Short Interview Definition

Data reconciliation compares source, accepted, rejected and target records or totals to detect loss, duplication and transformation errors.

## Technical Definition

Data reconciliation compares source, accepted, rejected and target records or totals to detect loss, duplication and transformation errors.

## Detailed Explanation

Data reconciliation compares source, accepted, rejected and target records or totals to detect loss, duplication and transformation errors.

**Practical situation:** 100 source rows equal 97 accepted plus 3 rejected; target count must match accepted records.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, 100 source rows equal 97 accepted plus 3 rejected; target count must match accepted records.

## Why It Matters

Data reconciliation compares source, accepted, rejected and target records or totals to detect loss, duplication and transformation errors. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: Data reconciliation compares source, accepted, rejected and target records or totals to detect loss, duplication and transformation errors.
3. **Output.** 100 source rows equal 97 accepted plus 3 rejected; target count must match accepted records.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

This diagram shows how **Data reconciliation** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC[("source: 10,000 rows<br/>sum 5.2M")] --> CMP{"match?"}
  TGT[("target: 10,000 rows<br/>sum 5.2M")] --> CMP
  CMP -->|"yes"| OK["publish"]
  CMP -->|"no"| AL["alert + block downstream"]
```

## Comparison Table

| Stage | Rows |
| --- | --- |
| Source | 100 |
| Accepted | 97 |
| Rejected | 3 |
| Target | 97 |

## Real-World Example

100 source rows equal 97 accepted plus 3 rejected; target count must match accepted records.

## Python Syntax and Verified Output

```python
source,accepted,rejected,target=100,97,3,97
print(source==accepted+rejected and accepted==target)
```

```text
True
```

This local example was executed with Python.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: Data reconciliation
> level: Basic | type: Definition

Data reconciliation compares source, accepted, rejected and target records or totals to detect loss, duplication and transformation errors.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

100 source rows equal 97 accepted plus 3 rejected; target count must match accepted records.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Data reconciliation compares source, accepted, rejected and target records or totals to detect loss, duplication and transformation errors. **Example:** 100 source rows equal 97 accepted plus 3 rejected; target count must match accepted records.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- Data reconciliation compares source, accepted, rejected and target records or totals to detect loss, duplication and transformation errors.
- 100 source rows equal 97 accepted plus 3 rejected; target count must match accepted records.
