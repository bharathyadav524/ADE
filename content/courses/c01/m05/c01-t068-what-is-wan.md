---
id: c01-t068
title: What is WAN?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- networking-fundamentals
- what-is-wan
objectives:
- Define what is wan in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t067
related:
- c01-t069
glossary:
- term: What is WAN
  definition: A wide area network (WAN) connects networks across larger geographic distances.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is WAN?**

## Technical Definition

A wide area network (WAN) connects networks across larger geographic distances.

## Detailed Explanation

Routers carry packets over provider links between sites.

**Important distinction:** WAN links often have more latency than a local LAN.

## Simple Explanation

Think about this example: Two offices communicate through leased lines or a provider network. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

Two offices communicate through leased lines or a provider network. Understanding the mechanism helps explain why the system behaves this way: Routers carry packets over provider links between sites.

## How It Works Internally

1. **Identify the system or input.** Two offices communicate through leased lines or a provider network.
2. **Understand the mechanism.** Routers carry packets over provider links between sites.
3. **Check the result and limitations.** WAN links often have more latency than a local LAN.

## Visual Explanation

This diagram shows how **What is WAN?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

Two offices communicate through leased lines or a provider network.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is WAN** | A wide area network (WAN) connects networks across larger geographic distances. |
| **Important limitation or related concept** | WAN links often have more latency than a local LAN. |

## Common Mistakes

- WAN links often have more latency than a local LAN.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is WAN?
> level: Basic | type: Definition | exp: Fresher

A wide area network (WAN) connects networks across larger geographic distances.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

Routers carry packets over provider links between sites.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

WAN links often have more latency than a local LAN. For example, Two offices communicate through leased lines or a provider network.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: Routers carry packets over provider links between sites.
3. Describe why this example is useful: Two offices communicate through leased lines or a provider network.

## Summary

- A wide area network (WAN) connects networks across larger geographic distances.
- WAN links often have more latency than a local LAN.
