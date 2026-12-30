---
id: c26-t012
title: "At-most-once"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [streaming, at-most-once]
objectives:
  - "Explain At-most-once in an interview."
  - "Apply it in a failure-safe streaming design."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Streaming course review draft.
---
## Interview Question

**At-most-once**

## Short Interview Definition

At-most-once processing may lose records but avoids retries that would deliver duplicates.

## Technical Definition

A consumer acknowledges or advances its offset before processing; a crash after acknowledgement loses unprocessed data.

## Detailed Explanation

At-most-once processing may lose records but avoids retries that would deliver duplicates.

**Internal mechanism:** A consumer acknowledges or advances its offset before processing; a crash after acknowledgement loses unprocessed data.

**Design decision:** Decide whether correctness requires replay, deduplication, bounded state, event-time ordering or transactional writes. Use for low-value telemetry where occasional missing samples are acceptable.

## Simple Explanation

Imagine an ongoing feed of records. For at-most-once, the important idea is: At-most-once processing may lose records but avoids retries that would deliver duplicates.

## Why It Matters

Use for low-value telemetry where occasional missing samples are acceptable.

## How It Works Internally

1. Identify the source event, timestamp, key and delivery contract.
2. A consumer acknowledges or advances its offset before processing; a crash after acknowledgement loses unprocessed data.
3. Persist progress or state as needed and make retries safe.
4. Check latency, completeness and duplicates against the business requirement.

## Visual Explanation

This diagram shows how **At-most-once** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  AMO["at-most-once<br/>commit offset before processing<br/>crash -> data lost"]
  ALO["at-least-once<br/>process then commit<br/>crash -> duplicates"]
  EO["exactly-once effect<br/>checkpoint + idempotent / transactional sink"]
  AMO --> ALO --> EO
```

## Real-World Example

Use for low-value telemetry where occasional missing samples are acceptable.

## Common Mistakes

- Choosing at-most-once for payments or audit records.
- Confusing a broker-level guarantee with an end-to-end business guarantee.

## Troubleshooting

When this scenario fails, first inspect the source offsets and timestamps, the consumer lag or state/checkpoint, and the sink results. **Specific failure to check:** Choosing at-most-once for payments or audit records. Compare the input event IDs with sink IDs and reproduce one retry.

## Interview Questions

### Q: At-most-once?
> level: Basic | type: Definition

At-most-once processing may lose records but avoids retries that would deliver duplicates.

### Q: How does it work internally?
> level: Intermediate | type: Definition

A consumer acknowledges or advances its offset before processing; a crash after acknowledgement loses unprocessed data.

### Q: What would you do in production?
> level: Advanced | type: Scenario-based

Use for low-value telemetry where occasional missing samples are acceptable. Prevent this failure: Choosing at-most-once for payments or audit records.

## Check Your Understanding

<details>
<summary>What is the main failure mode to prevent for at-most-once?</summary>

**Answer:** Choosing at-most-once for payments or audit records.

</details>

## Practice

1. Draw the input, state, output and failure-recovery path for at-most-once.
2. Explain how you would test this case: Use for low-value telemetry where occasional missing samples are acceptable.

## Summary

- At-most-once processing may lose records but avoids retries that would deliver duplicates.
- A consumer acknowledges or advances its offset before processing; a crash after acknowledgement loses unprocessed data.
- **Watch out:** Choosing at-most-once for payments or audit records.
