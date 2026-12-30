---
id: c29-t033
title: "Request units"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-storage, databases, request-units]
objectives:
  - "Explain Request units clearly in an interview."
  - "Choose the right Azure service and validate it in production."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Topic-specific course review draft.
---
## Interview Question

**Request units**

## Short Interview Definition

Cosmos DB Request Units (RUs) measure normalized cost of reads, writes and queries; throughput is provisioned or serverless depending on mode.

## Technical Definition

A point read by id+partition key is usually cheap; scans, large documents and cross-partition queries consume more RUs.

## Detailed Explanation

**What it means:** Cosmos DB Request Units (RUs) measure normalized cost of reads, writes and queries; throughput is provisioned or serverless depending on mode.

**What happens under the hood:** A point read by id+partition key is usually cheap; scans, large documents and cross-partition queries consume more RUs.

**When to use it:** Optimize a profile lookup with point reads instead of a cross-partition query.

**Design trade-off:** Interpreting 429 throttling as data loss rather than insufficient throughput/backoff.

## Simple Explanation

Think about the job the service must do. Cosmos DB Request Units (RUs) measure normalized cost of reads, writes and queries; throughput is provisioned or serverless depending on mode. The important choice is whether its performance, access pattern and failure behavior match your application.

## Why It Matters

Optimize a profile lookup with point reads instead of a cross-partition query. A wrong storage or database choice can increase latency, costs or recovery risk.

## How It Works Internally

1. Select the service, region, tier and identity based on workload requirements.
2. A point read by id+partition key is usually cheap; scans, large documents and cross-partition queries consume more RUs.
3. Read or write data using the supported API and verify the access pattern.
4. Test failures, monitor performance/cost and confirm recovery behavior.

## Visual Explanation

This diagram shows how **Request units** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  APP["app"] --> C["Cosmos DB container<br/>partition key /customerId"]
  C --> P1["logical partition A"]
  C --> P2["logical partition B"]
  C --> RU["cost in Request Units"]
  C --> GEO["multi-region replicas<br/>Strong ... Session ... Eventual"]
```

## Real-World Example

Optimize a profile lookup with point reads instead of a cross-partition query.

## Platform Syntax Reference

```text
Read response header x-ms-request-charge; compare point reads and cross-partition queries
```

**Reference only, not executed:** Adapt account names, endpoints, permissions and versions.

## Common Mistakes

- Interpreting 429 throttling as data loss rather than insufficient throughput/backoff.
- Ignoring service limits, recovery objectives or least-privilege access.

## Troubleshooting

**Symptom to investigate:** Interpreting 429 throttling as data loss rather than insufficient throughput/backoff.

Check the selected SKU/region, effective RBAC and network access, request error/status, and service metrics. Reproduce with a minimal request, then compare the result with expected data and recovery behavior.

## Interview Questions

### Q: Request units?
> level: Basic | type: Definition

Cosmos DB Request Units (RUs) measure normalized cost of reads, writes and queries; throughput is provisioned or serverless depending on mode.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

A point read by id+partition key is usually cheap; scans, large documents and cross-partition queries consume more RUs.

### Q: When would you use it and what could go wrong?
> level: Advanced | type: Scenario-based

Optimize a profile lookup with point reads instead of a cross-partition query. **Risk:** Interpreting 429 throttling as data loss rather than insufficient throughput/backoff.

## Check Your Understanding

<details>
<summary>What is the key pitfall with request units?</summary>

**Answer:** Interpreting 429 throttling as data loss rather than insufficient throughput/backoff.

</details>

## Practice

1. Compare RU charge for point read versus query using response headers.
2. Describe how to validate security, performance and failure recovery for this scenario.

## Summary

- Cosmos DB Request Units (RUs) measure normalized cost of reads, writes and queries; throughput is provisioned or serverless depending on mode.
- A point read by id+partition key is usually cheap; scans, large documents and cross-partition queries consume more RUs.
- **Avoid:** Interpreting 429 throttling as data loss rather than insufficient throughput/backoff.
