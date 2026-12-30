---
id: c26-t013
title: "At-least-once"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [streaming, at-least-once]
objectives:
  - "Explain At-least-once in an interview."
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

**At-least-once**

## Short Interview Definition

At-least-once processing retries until success, reducing loss but permitting duplicate effects.

## Technical Definition

Offsets are committed after processing; a crash between sink write and offset commit causes replay.

## Detailed Explanation

At-least-once processing retries until success, reducing loss but permitting duplicate effects.

**Internal mechanism:** Offsets are committed after processing; a crash between sink write and offset commit causes replay.

**Design decision:** Decide whether correctness requires replay, deduplication, bounded state, event-time ordering or transactional writes. Use with an idempotent upsert sink keyed by event_id.

## Simple Explanation

Imagine an ongoing feed of records. For at-least-once, the important idea is: At-least-once processing retries until success, reducing loss but permitting duplicate effects.

## Why It Matters

Use with an idempotent upsert sink keyed by event_id.

## How It Works Internally

1. Identify the source event, timestamp, key and delivery contract.
2. Offsets are committed after processing; a crash between sink write and offset commit causes replay.
3. Persist progress or state as needed and make retries safe.
4. Check latency, completeness and duplicates against the business requirement.

## Visual Explanation

This diagram shows how **At-least-once** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  AMO["at-most-once<br/>commit offset before processing<br/>crash -> data lost"]
  ALO["at-least-once<br/>process then commit<br/>crash -> duplicates"]
  EO["exactly-once effect<br/>checkpoint + idempotent / transactional sink"]
  AMO --> ALO --> EO
```

## Real-World Example

Use with an idempotent upsert sink keyed by event_id.

## Common Mistakes

- Assuming at-least-once means the destination has no duplicates.
- Confusing a broker-level guarantee with an end-to-end business guarantee.

## Troubleshooting

When this scenario fails, first inspect the source offsets and timestamps, the consumer lag or state/checkpoint, and the sink results. **Specific failure to check:** Assuming at-least-once means the destination has no duplicates. Compare the input event IDs with sink IDs and reproduce one retry.

## Interview Questions

### Q: At-least-once?
> level: Basic | type: Definition

At-least-once processing retries until success, reducing loss but permitting duplicate effects.

### Q: How does it work internally?
> level: Intermediate | type: Definition

Offsets are committed after processing; a crash between sink write and offset commit causes replay.

### Q: What would you do in production?
> level: Advanced | type: Scenario-based

Use with an idempotent upsert sink keyed by event_id. Prevent this failure: Assuming at-least-once means the destination has no duplicates.

## Check Your Understanding

<details>
<summary>What is the main failure mode to prevent for at-least-once?</summary>

**Answer:** Assuming at-least-once means the destination has no duplicates.

</details>

## Practice

1. Draw the input, state, output and failure-recovery path for at-least-once.
2. Explain how you would test this case: Use with an idempotent upsert sink keyed by event_id.

## Summary

- At-least-once processing retries until success, reducing loss but permitting duplicate effects.
- Offsets are committed after processing; a crash between sink write and offset commit causes replay.
- **Watch out:** Assuming at-least-once means the destination has no duplicates.
