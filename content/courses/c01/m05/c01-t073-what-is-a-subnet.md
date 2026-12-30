---
id: c01-t073
title: What is a Subnet?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- networking-fundamentals
- what-is-a-subnet
objectives:
- Define what is a subnet in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t072
related:
- c01-t074
glossary:
- term: What is a Subnet
  definition: A subnet is a logical portion of an IP network defined by a prefix length.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is a Subnet?**

## Technical Definition

A subnet is a logical portion of an IP network defined by a prefix length.

## Detailed Explanation

A subnet mask or prefix identifies the network bits used for route matching.

**Important distinction:** Two hosts in different subnets typically need a router to communicate.

## Simple Explanation

Think about this example: 10.0.1.0/24 contains addresses in one IPv4 prefix. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

10.0.1.0/24 contains addresses in one IPv4 prefix. Understanding the mechanism helps explain why the system behaves this way: A subnet mask or prefix identifies the network bits used for route matching.

## How It Works Internally

1. **Identify the system or input.** 10.0.1.0/24 contains addresses in one IPv4 prefix.
2. **Understand the mechanism.** A subnet mask or prefix identifies the network bits used for route matching.
3. **Check the result and limitations.** Two hosts in different subnets typically need a router to communicate.

## Visual Explanation

This diagram shows how **What is a Subnet?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

10.0.1.0/24 contains addresses in one IPv4 prefix.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is a Subnet** | A subnet is a logical portion of an IP network defined by a prefix length. |
| **Important limitation or related concept** | Two hosts in different subnets typically need a router to communicate. |

## Common Mistakes

- Two hosts in different subnets typically need a router to communicate.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is a Subnet?
> level: Basic | type: Definition | exp: Fresher

A subnet is a logical portion of an IP network defined by a prefix length.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

A subnet mask or prefix identifies the network bits used for route matching.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

Two hosts in different subnets typically need a router to communicate. For example, 10.0.1.0/24 contains addresses in one IPv4 prefix.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: A subnet mask or prefix identifies the network bits used for route matching.
3. Describe why this example is useful: 10.0.1.0/24 contains addresses in one IPv4 prefix.

## Summary

- A subnet is a logical portion of an IP network defined by a prefix length.
- Two hosts in different subnets typically need a router to communicate.
