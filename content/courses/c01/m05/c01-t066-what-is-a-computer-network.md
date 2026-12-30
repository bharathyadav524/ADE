---
id: c01-t066
title: What is a Computer Network?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- networking-fundamentals
- what-is-a-computer-network
objectives:
- Define what is a computer network in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t065
related:
- c01-t067
glossary:
- term: What is a Computer Network
  definition: A computer network connects devices so they can exchange data and share services.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is a Computer Network?**

## Technical Definition

A computer network connects devices so they can exchange data and share services.

## Detailed Explanation

Network interfaces frame data, switches and routers forward it, and protocols define communication.

**Important distinction:** A network can exist without internet access.

## Simple Explanation

Think about this example: A laptop accesses a database server over a corporate network. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

A laptop accesses a database server over a corporate network. Understanding the mechanism helps explain why the system behaves this way: Network interfaces frame data, switches and routers forward it, and protocols define communication.

## How It Works Internally

1. **Identify the system or input.** A laptop accesses a database server over a corporate network.
2. **Understand the mechanism.** Network interfaces frame data, switches and routers forward it, and protocols define communication.
3. **Check the result and limitations.** A network can exist without internet access.

## Visual Explanation

This diagram shows how **What is a Computer Network?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

A laptop accesses a database server over a corporate network.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is a Computer Network** | A computer network connects devices so they can exchange data and share services. |
| **Important limitation or related concept** | A network can exist without internet access. |

## Common Mistakes

- A network can exist without internet access.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is a Computer Network?
> level: Basic | type: Definition | exp: Fresher

A computer network connects devices so they can exchange data and share services.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

Network interfaces frame data, switches and routers forward it, and protocols define communication.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

A network can exist without internet access. For example, A laptop accesses a database server over a corporate network.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: Network interfaces frame data, switches and routers forward it, and protocols define communication.
3. Describe why this example is useful: A laptop accesses a database server over a corporate network.

## Summary

- A computer network connects devices so they can exchange data and share services.
- A network can exist without internet access.
