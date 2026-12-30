---
id: c26-t005
title: "What is an event?"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [streaming, what-is-an-event]
objectives:
  - "Explain What is an event? in an interview."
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

**What is an event?**

## Short Interview Definition

An event is an immutable record of something that happened, usually with an identifier, type, event timestamp, key and payload.

## Technical Definition

Producers serialize event envelopes; keys support partitioning, IDs support deduplication and schemas support evolution.

## Detailed Explanation

An event is an immutable record of something that happened, usually with an identifier, type, event timestamp, key and payload.

**Internal mechanism:** Producers serialize event envelopes; keys support partitioning, IDs support deduplication and schemas support evolution.

**Design decision:** Decide whether correctness requires replay, deduplication, bounded state, event-time ordering or transactional writes. OrderPlaced event: event_id, order_id, event_time, amount, currency.

## Simple Explanation

Imagine an ongoing feed of records. For what is an event?, the important idea is: An event is an immutable record of something that happened, usually with an identifier, type, event timestamp, key and payload.

## Why It Matters

OrderPlaced event: event_id, order_id, event_time, amount, currency.

## How It Works Internally

1. Identify the source event, timestamp, key and delivery contract.
2. Producers serialize event envelopes; keys support partitioning, IDs support deduplication and schemas support evolution.
3. Persist progress or state as needed and make retries safe.
4. Check latency, completeness and duplicates against the business requirement.

## Visual Explanation

Concept map for **What is an event?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Streaming Data Engineering<br/>module: Streaming Concepts"] --> T(["What is an event?"])
  T --> D["What it is<br/>Producers serialize event<br/>envelopes, keys support<br/>partitioning, IDs support<br/>deduplication and schemas support<br/>evolution."]
  T --> W["Why it matters<br/>OrderPlaced event: event_id,<br/>order_id, event_time, amount,<br/>currency."]
  D --> E["Real example<br/>OrderPlaced event: event_id,<br/>order_id, event_time, amount,<br/>currency."]
  D --> M["Watch out<br/>Using arrival time as the business<br/>event time or omitting stable<br/>event IDs."]
```

## Real-World Example

OrderPlaced event: event_id, order_id, event_time, amount, currency.

## Common Mistakes

- Using arrival time as the business event time or omitting stable event IDs.
- Confusing a broker-level guarantee with an end-to-end business guarantee.

## Troubleshooting

When this scenario fails, first inspect the source offsets and timestamps, the consumer lag or state/checkpoint, and the sink results. **Specific failure to check:** Using arrival time as the business event time or omitting stable event IDs. Compare the input event IDs with sink IDs and reproduce one retry.

## Interview Questions

### Q: What is an event??
> level: Basic | type: Definition

An event is an immutable record of something that happened, usually with an identifier, type, event timestamp, key and payload.

### Q: How does it work internally?
> level: Intermediate | type: Definition

Producers serialize event envelopes; keys support partitioning, IDs support deduplication and schemas support evolution.

### Q: What would you do in production?
> level: Advanced | type: Scenario-based

OrderPlaced event: event_id, order_id, event_time, amount, currency. Prevent this failure: Using arrival time as the business event time or omitting stable event IDs.

## Check Your Understanding

<details>
<summary>What is the main failure mode to prevent for what is an event??</summary>

**Answer:** Using arrival time as the business event time or omitting stable event IDs.

</details>

## Practice

1. Draw the input, state, output and failure-recovery path for what is an event?.
2. Explain how you would test this case: OrderPlaced event: event_id, order_id, event_time, amount, currency.

## Summary

- An event is an immutable record of something that happened, usually with an identifier, type, event timestamp, key and payload.
- Producers serialize event envelopes; keys support partitioning, IDs support deduplication and schemas support evolution.
- **Watch out:** Using arrival time as the business event time or omitting stable event IDs.
