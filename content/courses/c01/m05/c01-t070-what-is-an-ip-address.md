---
id: c01-t070
title: What is an IP Address?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- networking-fundamentals
- what-is-an-ip-address
objectives:
- Define what is an ip address in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t069
related:
- c01-t071
glossary:
- term: What is an IP Address
  definition: An IP address identifies a network interface or endpoint within an IP network for routing.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is an IP Address?**

## Technical Definition

An IP address identifies a network interface or endpoint within an IP network for routing.

## Detailed Explanation

IP headers carry source and destination addresses so routers can forward packets.

**Important distinction:** An IP address is not a permanent identity of a person or device.

## Simple Explanation

Think about this example: A server listens on 10.0.1.20 inside a private subnet. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

A server listens on 10.0.1.20 inside a private subnet. Understanding the mechanism helps explain why the system behaves this way: IP headers carry source and destination addresses so routers can forward packets.

## How It Works Internally

1. **Identify the system or input.** A server listens on 10.0.1.20 inside a private subnet.
2. **Understand the mechanism.** IP headers carry source and destination addresses so routers can forward packets.
3. **Check the result and limitations.** An IP address is not a permanent identity of a person or device.

## Visual Explanation

This diagram shows how **What is an IP Address?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  NET["VNet / LAN 10.0.0.0/16<br/>65,536 addresses"] --> S1["Subnet A 10.0.1.0/24<br/>256 addresses"]
  NET --> S2["Subnet B 10.0.2.0/24"]
  S1 --> H1["Host 10.0.1.4"]
  S1 --> H2["Host 10.0.1.5"]
  S2 --> H3["Host 10.0.2.10"]
  RT["Router / route table"] --- S1
  RT --- S2
```

## Real-World Example

A server listens on 10.0.1.20 inside a private subnet.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is an IP Address** | An IP address identifies a network interface or endpoint within an IP network for routing. |
| **Important limitation or related concept** | An IP address is not a permanent identity of a person or device. |

## Common Mistakes

- An IP address is not a permanent identity of a person or device.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is an IP Address?
> level: Basic | type: Definition | exp: Fresher

An IP address identifies a network interface or endpoint within an IP network for routing.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

IP headers carry source and destination addresses so routers can forward packets.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

An IP address is not a permanent identity of a person or device. For example, A server listens on 10.0.1.20 inside a private subnet.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: IP headers carry source and destination addresses so routers can forward packets.
3. Describe why this example is useful: A server listens on 10.0.1.20 inside a private subnet.

## Summary

- An IP address identifies a network interface or endpoint within an IP network for routing.
- An IP address is not a permanent identity of a person or device.
