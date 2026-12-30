---
id: c26-t003
title: "Event-driven architecture"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [streaming, event-driven-architecture]
objectives:
  - "Explain Event-driven architecture in an interview."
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

**Event-driven architecture**

## Short Interview Definition

Event-driven architecture connects producers and consumers through events rather than direct synchronous calls.

## Technical Definition

A producer publishes a durable event to a broker; independent subscribers react, retry and recover using offsets or acknowledgements.

## Detailed Explanation

Event-driven architecture connects producers and consumers through events rather than direct synchronous calls.

**Internal mechanism:** A producer publishes a durable event to a broker; independent subscribers react, retry and recover using offsets or acknowledgements.

**Design decision:** Decide whether correctness requires replay, deduplication, bounded state, event-time ordering or transactional writes. An order-created event triggers inventory, notification and analytics independently.

## Simple Explanation

Imagine an ongoing feed of records. For event-driven architecture, the important idea is: Event-driven architecture connects producers and consumers through events rather than direct synchronous calls.

## Why It Matters

An order-created event triggers inventory, notification and analytics independently.

## How It Works Internally

1. Identify the source event, timestamp, key and delivery contract.
2. A producer publishes a durable event to a broker; independent subscribers react, retry and recover using offsets or acknowledgements.
3. Persist progress or state as needed and make retries safe.
4. Check latency, completeness and duplicates against the business requirement.

## Visual Explanation

This diagram shows how **Event-driven architecture** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  PR["producers: apps, IoT, clicks"] --> BR[("event broker<br/>Kafka / Event Hubs")]
  BR --> SP["stream processor<br/>Spark / Flink / ASA"]
  SP --> SK[("Delta / database")]
  SP --> AL["real-time alerts"]
  SK --> DB["live dashboard"]
```

## Real-World Example

An order-created event triggers inventory, notification and analytics independently.

## Common Mistakes

- No event schema/version policy, leading to broken downstream consumers.
- Confusing a broker-level guarantee with an end-to-end business guarantee.

## Troubleshooting

When this scenario fails, first inspect the source offsets and timestamps, the consumer lag or state/checkpoint, and the sink results. **Specific failure to check:** No event schema/version policy, leading to broken downstream consumers. Compare the input event IDs with sink IDs and reproduce one retry.

## Interview Questions

### Q: Event-driven architecture?
> level: Basic | type: Definition

Event-driven architecture connects producers and consumers through events rather than direct synchronous calls.

### Q: How does it work internally?
> level: Intermediate | type: Definition

A producer publishes a durable event to a broker; independent subscribers react, retry and recover using offsets or acknowledgements.

### Q: What would you do in production?
> level: Advanced | type: Scenario-based

An order-created event triggers inventory, notification and analytics independently. Prevent this failure: No event schema/version policy, leading to broken downstream consumers.

## Check Your Understanding

<details>
<summary>What is the main failure mode to prevent for event-driven architecture?</summary>

**Answer:** No event schema/version policy, leading to broken downstream consumers.

</details>

## Practice

1. Draw the input, state, output and failure-recovery path for event-driven architecture.
2. Explain how you would test this case: An order-created event triggers inventory, notification and analytics independently.

## Summary

- Event-driven architecture connects producers and consumers through events rather than direct synchronous calls.
- A producer publishes a durable event to a broker; independent subscribers react, retry and recover using offsets or acknowledgements.
- **Watch out:** No event schema/version policy, leading to broken downstream consumers.
