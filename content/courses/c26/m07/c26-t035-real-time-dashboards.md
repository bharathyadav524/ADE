---
id: c26-t035
title: "Real-time dashboards"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [streaming, real-time-dashboards]
objectives:
  - "Explain Real-time dashboards in an interview."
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

**Real-time dashboards**

## Short Interview Definition

Real-time dashboards serve frequently updated aggregates with explicit freshness targets.

## Technical Definition

Stream processor updates a serving table/cache; SQL warehouse or dashboard queries it on a cadence; monitor end-to-end delay.

## Detailed Explanation

Real-time dashboards serve frequently updated aggregates with explicit freshness targets.

**Internal mechanism:** Stream processor updates a serving table/cache; SQL warehouse or dashboard queries it on a cadence; monitor end-to-end delay.

**Design decision:** Decide whether correctness requires replay, deduplication, bounded state, event-time ordering or transactional writes. Display five-minute checkout failures by region to operations staff.

## Simple Explanation

Imagine an ongoing feed of records. For real-time dashboards, the important idea is: Real-time dashboards serve frequently updated aggregates with explicit freshness targets.

## Why It Matters

Display five-minute checkout failures by region to operations staff.

## How It Works Internally

1. Identify the source event, timestamp, key and delivery contract.
2. Stream processor updates a serving table/cache; SQL warehouse or dashboard queries it on a cadence; monitor end-to-end delay.
3. Persist progress or state as needed and make retries safe.
4. Check latency, completeness and duplicates against the business requirement.

## Visual Explanation

Concept map for **Real-time dashboards**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Streaming Data Engineering<br/>module: Streaming Architecture"] --> T(["Real-time dashboards"])
  T --> D["What it is<br/>Stream processor updates a serving<br/>table/cache, SQL warehouse or<br/>dashboard queries it on a cadence,<br/>monitor end-to-end ..."]
  T --> W["Why it matters<br/>Display five-minute checkout<br/>failures by region to operations<br/>staff."]
  D --> E["Real example<br/>Display five-minute checkout<br/>failures by region to operations<br/>staff."]
  D --> M["Watch out<br/>Calling a dashboard real-time when<br/>refresh happens only every hour."]
```

## Real-World Example

Display five-minute checkout failures by region to operations staff.

## Common Mistakes

- Calling a dashboard real-time when refresh happens only every hour.
- Confusing a broker-level guarantee with an end-to-end business guarantee.

## Troubleshooting

When this scenario fails, first inspect the source offsets and timestamps, the consumer lag or state/checkpoint, and the sink results. **Specific failure to check:** Calling a dashboard real-time when refresh happens only every hour. Compare the input event IDs with sink IDs and reproduce one retry.

## Interview Questions

### Q: Real-time dashboards?
> level: Basic | type: Definition

Real-time dashboards serve frequently updated aggregates with explicit freshness targets.

### Q: How does it work internally?
> level: Intermediate | type: Definition

Stream processor updates a serving table/cache; SQL warehouse or dashboard queries it on a cadence; monitor end-to-end delay.

### Q: What would you do in production?
> level: Advanced | type: Scenario-based

Display five-minute checkout failures by region to operations staff. Prevent this failure: Calling a dashboard real-time when refresh happens only every hour.

## Check Your Understanding

<details>
<summary>What is the main failure mode to prevent for real-time dashboards?</summary>

**Answer:** Calling a dashboard real-time when refresh happens only every hour.

</details>

## Practice

1. Draw the input, state, output and failure-recovery path for real-time dashboards.
2. Explain how you would test this case: Display five-minute checkout failures by region to operations staff.

## Summary

- Real-time dashboards serve frequently updated aggregates with explicit freshness targets.
- Stream processor updates a serving table/cache; SQL warehouse or dashboard queries it on a cadence; monitor end-to-end delay.
- **Watch out:** Calling a dashboard real-time when refresh happens only every hour.
