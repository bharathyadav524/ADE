---
id: c01-t084
title: What is a VPN?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- networking-fundamentals
- what-is-a-vpn
objectives:
- Define what is a vpn in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t083
related:
- c01-t085
glossary:
- term: What is a VPN
  definition: A virtual private network (VPN) creates a protected logical connection across another network.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is a VPN?**

## Technical Definition

A virtual private network (VPN) creates a protected logical connection across another network.

## Detailed Explanation

The client authenticates and encapsulates traffic through an encrypted tunnel to a gateway.

**Important distinction:** VPN access does not automatically authorize every internal resource.

## Simple Explanation

Think about this example: A remote employee accesses internal services through a VPN client. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

A remote employee accesses internal services through a VPN client. Understanding the mechanism helps explain why the system behaves this way: The client authenticates and encapsulates traffic through an encrypted tunnel to a gateway.

## How It Works Internally

1. **Identify the system or input.** A remote employee accesses internal services through a VPN client.
2. **Understand the mechanism.** The client authenticates and encapsulates traffic through an encrypted tunnel to a gateway.
3. **Check the result and limitations.** VPN access does not automatically authorize every internal resource.

## Visual Explanation

This diagram shows how **What is a VPN?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  ON["on-premises network"] -->|"IPsec over internet"| VPN["VPN Gateway"]
  ON -->|"private dedicated circuit"| ER["ExpressRoute"]
  VPN --> VNET["Azure VNet"]
  ER --> VNET
```

## Real-World Example

A remote employee accesses internal services through a VPN client.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is a VPN** | A virtual private network (VPN) creates a protected logical connection across another network. |
| **Important limitation or related concept** | VPN access does not automatically authorize every internal resource. |

## Common Mistakes

- VPN access does not automatically authorize every internal resource.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is a VPN?
> level: Basic | type: Definition | exp: Fresher

A virtual private network (VPN) creates a protected logical connection across another network.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

The client authenticates and encapsulates traffic through an encrypted tunnel to a gateway.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

VPN access does not automatically authorize every internal resource. For example, A remote employee accesses internal services through a VPN client.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: The client authenticates and encapsulates traffic through an encrypted tunnel to a gateway.
3. Describe why this example is useful: A remote employee accesses internal services through a VPN client.

## Summary

- A virtual private network (VPN) creates a protected logical connection across another network.
- VPN access does not automatically authorize every internal resource.
