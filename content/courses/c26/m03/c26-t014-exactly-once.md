---
id: c26-t014
title: "Exactly-once"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [streaming, exactly-once]
objectives:
  - "Explain Exactly-once in an interview."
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

**Exactly-once**

## Short Interview Definition

Exactly-once means each event has one logical effect within a defined processing and sink boundary, even after retries.

## Technical Definition

Requires coordinated checkpoint/offset commits and transactional or idempotent sink writes; end-to-end guarantees depend on every external side effect.

## Detailed Explanation

Exactly-once means each event has one logical effect within a defined processing and sink boundary, even after retries.

**Internal mechanism:** Requires coordinated checkpoint/offset commits and transactional or idempotent sink writes; end-to-end guarantees depend on every external side effect.

**Design decision:** Decide whether correctness requires replay, deduplication, bounded state, event-time ordering or transactional writes. Spark checkpoint plus Delta transaction semantics for replay-safe ingestion.

## Simple Explanation

Imagine an ongoing feed of records. For exactly-once, the important idea is: Exactly-once means each event has one logical effect within a defined processing and sink boundary, even after retries.

## Why It Matters

Spark checkpoint plus Delta transaction semantics for replay-safe ingestion.

## How It Works Internally

1. Identify the source event, timestamp, key and delivery contract.
2. Requires coordinated checkpoint/offset commits and transactional or idempotent sink writes; end-to-end guarantees depend on every external side effect.
3. Persist progress or state as needed and make retries safe.
4. Check latency, completeness and duplicates against the business requirement.

## Visual Explanation

This diagram shows how **Exactly-once** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  RUN1["run 1 for date 2026-12-01"] --> W["overwrite partition / MERGE on key"]
  RUN2["re-run same date"] --> W
  W --> T[("table: same result, no duplicates")]
```

## Real-World Example

Spark checkpoint plus Delta transaction semantics for replay-safe ingestion.

## Common Mistakes

- Claiming exactly-once for an email or external API side effect without deduplication.
- Confusing a broker-level guarantee with an end-to-end business guarantee.

## Troubleshooting

When this scenario fails, first inspect the source offsets and timestamps, the consumer lag or state/checkpoint, and the sink results. **Specific failure to check:** Claiming exactly-once for an email or external API side effect without deduplication. Compare the input event IDs with sink IDs and reproduce one retry.

## Interview Questions

### Q: Exactly-once?
> level: Basic | type: Definition

Exactly-once means each event has one logical effect within a defined processing and sink boundary, even after retries.

### Q: How does it work internally?
> level: Intermediate | type: Definition

Requires coordinated checkpoint/offset commits and transactional or idempotent sink writes; end-to-end guarantees depend on every external side effect.

### Q: What would you do in production?
> level: Advanced | type: Scenario-based

Spark checkpoint plus Delta transaction semantics for replay-safe ingestion. Prevent this failure: Claiming exactly-once for an email or external API side effect without deduplication.

## Check Your Understanding

<details>
<summary>What is the main failure mode to prevent for exactly-once?</summary>

**Answer:** Claiming exactly-once for an email or external API side effect without deduplication.

</details>

## Practice

1. Draw the input, state, output and failure-recovery path for exactly-once.
2. Explain how you would test this case: Spark checkpoint plus Delta transaction semantics for replay-safe ingestion.

## Summary

- Exactly-once means each event has one logical effect within a defined processing and sink boundary, even after retries.
- Requires coordinated checkpoint/offset commits and transactional or idempotent sink writes; end-to-end guarantees depend on every external side effect.
- **Watch out:** Claiming exactly-once for an email or external API side effect without deduplication.
