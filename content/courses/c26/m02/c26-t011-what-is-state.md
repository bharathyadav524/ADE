---
id: c26-t011
title: "What is state?"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [streaming, what-is-state]
objectives:
  - "Explain What is state? in an interview."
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

**What is state?**

## Short Interview Definition

State is information retained across events, such as running counts, deduplication keys or join buffers.

## Technical Definition

Stateful operators persist keyed/windowed data in a state store; checkpoints and watermarks control recovery and eviction.

## Detailed Explanation

State is information retained across events, such as running counts, deduplication keys or join buffers.

**Internal mechanism:** Stateful operators persist keyed/windowed data in a state store; checkpoints and watermarks control recovery and eviction.

**Design decision:** Decide whether correctness requires replay, deduplication, bounded state, event-time ordering or transactional writes. Keep rolling five-minute failed-login counts by account.

## Simple Explanation

Imagine an ongoing feed of records. For what is state?, the important idea is: State is information retained across events, such as running counts, deduplication keys or join buffers.

## Why It Matters

Keep rolling five-minute failed-login counts by account.

## How It Works Internally

1. Identify the source event, timestamp, key and delivery contract.
2. Stateful operators persist keyed/windowed data in a state store; checkpoints and watermarks control recovery and eviction.
3. Persist progress or state as needed and make retries safe.
4. Check latency, completeness and duplicates against the business requirement.

## Visual Explanation

Concept map for **What is state?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Streaming Data Engineering<br/>module: Streaming Concepts"] --> T(["What is state?"])
  T --> D["What it is<br/>Stateful operators persist<br/>keyed/windowed data in a state<br/>store, checkpoints and watermarks<br/>control recovery and ..."]
  T --> W["Why it matters<br/>Keep rolling five-minute<br/>failed-login counts by account."]
  D --> E["Real example<br/>Keep rolling five-minute<br/>failed-login counts by account."]
  D --> M["Watch out<br/>Unbounded keys or no eviction<br/>policy exhausting state-store<br/>memory."]
```

## Real-World Example

Keep rolling five-minute failed-login counts by account.

## Common Mistakes

- Unbounded keys or no eviction policy exhausting state-store memory.
- Confusing a broker-level guarantee with an end-to-end business guarantee.

## Troubleshooting

When this scenario fails, first inspect the source offsets and timestamps, the consumer lag or state/checkpoint, and the sink results. **Specific failure to check:** Unbounded keys or no eviction policy exhausting state-store memory. Compare the input event IDs with sink IDs and reproduce one retry.

## Interview Questions

### Q: What is state??
> level: Basic | type: Definition

State is information retained across events, such as running counts, deduplication keys or join buffers.

### Q: How does it work internally?
> level: Intermediate | type: Definition

Stateful operators persist keyed/windowed data in a state store; checkpoints and watermarks control recovery and eviction.

### Q: What would you do in production?
> level: Advanced | type: Scenario-based

Keep rolling five-minute failed-login counts by account. Prevent this failure: Unbounded keys or no eviction policy exhausting state-store memory.

## Check Your Understanding

<details>
<summary>What is the main failure mode to prevent for what is state??</summary>

**Answer:** Unbounded keys or no eviction policy exhausting state-store memory.

</details>

## Practice

1. Draw the input, state, output and failure-recovery path for what is state?.
2. Explain how you would test this case: Keep rolling five-minute failed-login counts by account.

## Summary

- State is information retained across events, such as running counts, deduplication keys or join buffers.
- Stateful operators persist keyed/windowed data in a state store; checkpoints and watermarks control recovery and eviction.
- **Watch out:** Unbounded keys or no eviction policy exhausting state-store memory.
