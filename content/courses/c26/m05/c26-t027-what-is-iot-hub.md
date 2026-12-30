---
id: c26-t027
title: "What is IoT Hub?"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [streaming, what-is-iot-hub]
objectives:
  - "Explain What is IoT Hub? in an interview."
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

**What is IoT Hub?**

## Short Interview Definition

Azure IoT Hub provides device identity, secure device-to-cloud messaging and device management.

## Technical Definition

Devices authenticate individually; routes forward telemetry to built-in endpoints, Event Hubs or storage; device twins support state.

## Detailed Explanation

Azure IoT Hub provides device identity, secure device-to-cloud messaging and device management.

**Internal mechanism:** Devices authenticate individually; routes forward telemetry to built-in endpoints, Event Hubs or storage; device twins support state.

**Design decision:** Decide whether correctness requires replay, deduplication, bounded state, event-time ordering or transactional writes. Manage thousands of factory sensors and route telemetry to analytics.

## Simple Explanation

Imagine an ongoing feed of records. For what is iot hub?, the important idea is: Azure IoT Hub provides device identity, secure device-to-cloud messaging and device management.

## Why It Matters

Manage thousands of factory sensors and route telemetry to analytics.

## How It Works Internally

1. Identify the source event, timestamp, key and delivery contract.
2. Devices authenticate individually; routes forward telemetry to built-in endpoints, Event Hubs or storage; device twins support state.
3. Persist progress or state as needed and make retries safe.
4. Check latency, completeness and duplicates against the business requirement.

## Visual Explanation

This diagram shows how **What is IoT Hub?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  DEV["devices / apps"] --> EH["Azure Event Hubs<br/>partitions, consumer groups"]
  EH --> ASA["Stream Analytics / Databricks"]
  ASA --> SQL[("Azure SQL / Delta")]
  ASA --> PBI["Power BI real-time"]
  EH --> CAP[("Capture to ADLS")]
```

## Real-World Example

Manage thousands of factory sensors and route telemetry to analytics.

## Common Mistakes

- Using plain Event Hubs when device identity and command/control are required.
- Confusing a broker-level guarantee with an end-to-end business guarantee.

## Troubleshooting

When this scenario fails, first inspect the source offsets and timestamps, the consumer lag or state/checkpoint, and the sink results. **Specific failure to check:** Using plain Event Hubs when device identity and command/control are required. Compare the input event IDs with sink IDs and reproduce one retry.

## Interview Questions

### Q: What is IoT Hub??
> level: Basic | type: Definition

Azure IoT Hub provides device identity, secure device-to-cloud messaging and device management.

### Q: How does it work internally?
> level: Intermediate | type: Definition

Devices authenticate individually; routes forward telemetry to built-in endpoints, Event Hubs or storage; device twins support state.

### Q: What would you do in production?
> level: Advanced | type: Scenario-based

Manage thousands of factory sensors and route telemetry to analytics. Prevent this failure: Using plain Event Hubs when device identity and command/control are required.

## Check Your Understanding

<details>
<summary>What is the main failure mode to prevent for what is iot hub??</summary>

**Answer:** Using plain Event Hubs when device identity and command/control are required.

</details>

## Practice

1. Draw the input, state, output and failure-recovery path for what is iot hub?.
2. Explain how you would test this case: Manage thousands of factory sensors and route telemetry to analytics.

## Summary

- Azure IoT Hub provides device identity, secure device-to-cloud messaging and device management.
- Devices authenticate individually; routes forward telemetry to built-in endpoints, Event Hubs or storage; device twins support state.
- **Watch out:** Using plain Event Hubs when device identity and command/control are required.
