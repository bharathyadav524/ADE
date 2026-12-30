---
id: c01-t067
title: What is LAN?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- networking-fundamentals
- what-is-lan
objectives:
- Define what is lan in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t066
related:
- c01-t068
glossary:
- term: What is LAN
  definition: A local area network (LAN) connects devices within a limited location or administrative area.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is LAN?**

## Technical Definition

A local area network (LAN) connects devices within a limited location or administrative area.

## Detailed Explanation

Ethernet switches forward frames using MAC addresses inside the LAN.

**Important distinction:** A LAN describes scope; a VLAN describes a logical broadcast domain.

## Simple Explanation

Think about this example: Office laptops connect to a local switch and Wi-Fi access point. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

Office laptops connect to a local switch and Wi-Fi access point. Understanding the mechanism helps explain why the system behaves this way: Ethernet switches forward frames using MAC addresses inside the LAN.

## How It Works Internally

1. **Identify the system or input.** Office laptops connect to a local switch and Wi-Fi access point.
2. **Understand the mechanism.** Ethernet switches forward frames using MAC addresses inside the LAN.
3. **Check the result and limitations.** A LAN describes scope; a VLAN describes a logical broadcast domain.

## Visual Explanation

This diagram shows how **What is LAN?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  subgraph LAN1["Office LAN"]
    PC1["Laptop"] --- SW["Switch"]
    PC2["Printer"] --- SW
  end
  SW --- R1["Router"]
  R1 ---|"WAN / Internet"| R2["Router"]
  subgraph LAN2["Data center LAN"]
    R2 --- S["Servers"]
  end
```

## Real-World Example

Office laptops connect to a local switch and Wi-Fi access point.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is LAN** | A local area network (LAN) connects devices within a limited location or administrative area. |
| **Important limitation or related concept** | A LAN describes scope; a VLAN describes a logical broadcast domain. |

## Common Mistakes

- A LAN describes scope; a VLAN describes a logical broadcast domain.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is LAN?
> level: Basic | type: Definition | exp: Fresher

A local area network (LAN) connects devices within a limited location or administrative area.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

Ethernet switches forward frames using MAC addresses inside the LAN.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

A LAN describes scope; a VLAN describes a logical broadcast domain. For example, Office laptops connect to a local switch and Wi-Fi access point.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: Ethernet switches forward frames using MAC addresses inside the LAN.
3. Describe why this example is useful: Office laptops connect to a local switch and Wi-Fi access point.

## Summary

- A local area network (LAN) connects devices within a limited location or administrative area.
- A LAN describes scope; a VLAN describes a logical broadcast domain.
