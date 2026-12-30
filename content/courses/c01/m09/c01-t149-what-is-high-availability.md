---
id: c01-t149
title: What is High Availability?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- cloud-infrastructure-foundations
- what-is-high-availability
objectives:
- Define what is high availability in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t148
related:
- c01-t150
glossary:
- term: What is High Availability
  definition: High availability is designing a service to remain accessible despite component failures.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is High Availability?**

## Technical Definition

High availability is designing a service to remain accessible despite component failures.

## Detailed Explanation

Redundancy, health checks, failover and recovery reduce single points of failure.

**Important distinction:** High availability is not the same as zero downtime or disaster recovery.

## Simple Explanation

Think about this example: An API runs across multiple availability zones. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

An API runs across multiple availability zones. Understanding the mechanism helps explain why the system behaves this way: Redundancy, health checks, failover and recovery reduce single points of failure.

## How It Works Internally

1. **Identify the system or input.** An API runs across multiple availability zones.
2. **Understand the mechanism.** Redundancy, health checks, failover and recovery reduce single points of failure.
3. **Check the result and limitations.** High availability is not the same as zero downtime or disaster recovery.

## Visual Explanation

This diagram shows how **What is High Availability?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SLI["SLI: % successful requests < 300 ms"] --> SLO["SLO: 99.9% per 30 days"]
  SLO --> EB["error budget: 43 min downtime/month"]
  SLO --> SLA["SLA: contract with penalties (looser than SLO)"]
```

## Real-World Example

An API runs across multiple availability zones.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is High Availability** | High availability is designing a service to remain accessible despite component failures. |
| **Important limitation or related concept** | High availability is not the same as zero downtime or disaster recovery. |

## Common Mistakes

- High availability is not the same as zero downtime or disaster recovery.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is High Availability?
> level: Basic | type: Definition | exp: Fresher

High availability is designing a service to remain accessible despite component failures.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

Redundancy, health checks, failover and recovery reduce single points of failure.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

High availability is not the same as zero downtime or disaster recovery. For example, An API runs across multiple availability zones.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: Redundancy, health checks, failover and recovery reduce single points of failure.
3. Describe why this example is useful: An API runs across multiple availability zones.

## Summary

- High availability is designing a service to remain accessible despite component failures.
- High availability is not the same as zero downtime or disaster recovery.
