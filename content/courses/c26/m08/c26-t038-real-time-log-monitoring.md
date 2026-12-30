---
id: c26-t038
title: "Real-time log monitoring"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [streaming, real-time-log-monitoring]
objectives:
  - "Explain Real-time log monitoring in an interview."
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

**Real-time log monitoring**

## Short Interview Definition

Real-time log monitoring streams application logs into a processor that detects errors and raises alerts.

## Technical Definition

Parse log level, service, timestamp and correlation ID; aggregate errors in windows; route alerts and archive raw logs.

## Detailed Explanation

Real-time log monitoring streams application logs into a processor that detects errors and raises alerts.

**Internal mechanism:** Parse log level, service, timestamp and correlation ID; aggregate errors in windows; route alerts and archive raw logs.

**Design decision:** Decide whether correctness requires replay, deduplication, bounded state, event-time ordering or transactional writes. Alert on a 5x spike in HTTP 500 errors within five minutes.

## Simple Explanation

Imagine an ongoing feed of records. For real-time log monitoring, the important idea is: Real-time log monitoring streams application logs into a processor that detects errors and raises alerts.

## Why It Matters

Alert on a 5x spike in HTTP 500 errors within five minutes.

## How It Works Internally

1. Identify the source event, timestamp, key and delivery contract.
2. Parse log level, service, timestamp and correlation ID; aggregate errors in windows; route alerts and archive raw logs.
3. Persist progress or state as needed and make retries safe.
4. Check latency, completeness and duplicates against the business requirement.

## Visual Explanation

Concept map for **Real-time log monitoring**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Streaming Data Engineering<br/>module: Streaming Projects"] --> T(["Real-time log monitoring"])
  T --> D["What it is<br/>Parse log level, service,<br/>timestamp and correlation ID,<br/>aggregate errors in windows, route<br/>alerts and archive raw logs."]
  T --> W["Why it matters<br/>Alert on a 5x spike in HTTP 500<br/>errors within five minutes."]
  D --> E["Real example<br/>Alert on a 5x spike in HTTP 500<br/>errors within five minutes."]
  D --> M["Watch out<br/>Alert storms caused by no<br/>grouping, cooldown or baseline."]
```

## Real-World Example

Alert on a 5x spike in HTTP 500 errors within five minutes.

## Platform Syntax Reference

```python
logs.withWatermark("event_time", "10 minutes").filter("status >= 500").groupBy(window("event_time", "5 minutes"), "service").count()
```

**Not executed:** Reference syntax; test with your Spark/Kafka/Azure version, schemas and permissions.

## Common Mistakes

- Alert storms caused by no grouping, cooldown or baseline.
- Confusing a broker-level guarantee with an end-to-end business guarantee.

## Troubleshooting

When this scenario fails, first inspect the source offsets and timestamps, the consumer lag or state/checkpoint, and the sink results. **Specific failure to check:** Alert storms caused by no grouping, cooldown or baseline. Compare the input event IDs with sink IDs and reproduce one retry.

## Interview Questions

### Q: Real-time log monitoring?
> level: Basic | type: Definition

Real-time log monitoring streams application logs into a processor that detects errors and raises alerts.

### Q: How does it work internally?
> level: Intermediate | type: Definition

Parse log level, service, timestamp and correlation ID; aggregate errors in windows; route alerts and archive raw logs.

### Q: What would you do in production?
> level: Advanced | type: Scenario-based

Alert on a 5x spike in HTTP 500 errors within five minutes. Prevent this failure: Alert storms caused by no grouping, cooldown or baseline.

## Check Your Understanding

<details>
<summary>What is the main failure mode to prevent for real-time log monitoring?</summary>

**Answer:** Alert storms caused by no grouping, cooldown or baseline.

</details>

## Practice

1. Draw the input, state, output and failure-recovery path for real-time log monitoring.
2. Explain how you would test this case: Alert on a 5x spike in HTTP 500 errors within five minutes.

## Summary

- Real-time log monitoring streams application logs into a processor that detects errors and raises alerts.
- Parse log level, service, timestamp and correlation ID; aggregate errors in windows; route alerts and archive raw logs.
- **Watch out:** Alert storms caused by no grouping, cooldown or baseline.
