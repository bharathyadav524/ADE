---
id: c01-t150
title: What is Load Balancing?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- cloud-infrastructure-foundations
- what-is-load-balancing
objectives:
- Define what is load balancing in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t149
related:
- c01-t151
glossary:
- term: What is Load Balancing
  definition: Load balancing distributes incoming work across multiple healthy service instances.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is Load Balancing?**

## Technical Definition

Load balancing distributes incoming work across multiple healthy service instances.

## Detailed Explanation

It receives traffic, checks target health and selects a backend according to policy.

**Important distinction:** Load balancing alone does not guarantee application state consistency.

## Simple Explanation

Think about this example: A load balancer routes web requests to three API servers. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

A load balancer routes web requests to three API servers. Understanding the mechanism helps explain why the system behaves this way: It receives traffic, checks target health and selects a backend according to policy.

## How It Works Internally

1. **Identify the system or input.** A load balancer routes web requests to three API servers.
2. **Understand the mechanism.** It receives traffic, checks target health and selects a backend according to policy.
3. **Check the result and limitations.** Load balancing alone does not guarantee application state consistency.

## Visual Explanation

This diagram shows how **What is Load Balancing?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  C["clients"] --> LB["load balancer<br/>round robin / least connections<br/>health checks"]
  LB --> S1["server 1"]
  LB --> S2["server 2"]
  LB -.-x S3["server 3 (unhealthy)"]
```

## Real-World Example

A load balancer routes web requests to three API servers.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is Load Balancing** | Load balancing distributes incoming work across multiple healthy service instances. |
| **Important limitation or related concept** | Load balancing alone does not guarantee application state consistency. |

## Common Mistakes

- Load balancing alone does not guarantee application state consistency.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is Load Balancing?
> level: Basic | type: Definition | exp: Fresher

Load balancing distributes incoming work across multiple healthy service instances.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

It receives traffic, checks target health and selects a backend according to policy.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

Load balancing alone does not guarantee application state consistency. For example, A load balancer routes web requests to three API servers.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: It receives traffic, checks target health and selects a backend according to policy.
3. Describe why this example is useful: A load balancer routes web requests to three API servers.

## Summary

- Load balancing distributes incoming work across multiple healthy service instances.
- Load balancing alone does not guarantee application state consistency.
