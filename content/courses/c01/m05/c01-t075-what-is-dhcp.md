---
id: c01-t075
title: What is DHCP?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- networking-fundamentals
- what-is-dhcp
objectives:
- Define what is dhcp in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t074
related:
- c01-t076
glossary:
- term: What is DHCP
  definition: Dynamic Host Configuration Protocol (DHCP) automatically supplies network configuration.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is DHCP?**

## Technical Definition

Dynamic Host Configuration Protocol (DHCP) automatically supplies network configuration.

## Detailed Explanation

A client requests a lease and a DHCP server offers configuration for a period.

**Important distinction:** DHCP assigns configuration; DNS resolves names.

## Simple Explanation

Think about this example: A new laptop receives an IP address, subnet mask, gateway and DNS servers. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

A new laptop receives an IP address, subnet mask, gateway and DNS servers. Understanding the mechanism helps explain why the system behaves this way: A client requests a lease and a DHCP server offers configuration for a period.

## How It Works Internally

1. **Identify the system or input.** A new laptop receives an IP address, subnet mask, gateway and DNS servers.
2. **Understand the mechanism.** A client requests a lease and a DHCP server offers configuration for a period.
3. **Check the result and limitations.** DHCP assigns configuration; DNS resolves names.

## Visual Explanation

```mermaid
sequenceDiagram
  participant C as Client
  participant S as DHCP server
  C->>S: Discover
  S-->>C: Offer
  C->>S: Request
  S-->>C: Acknowledge lease
```

## Real-World Example

A new laptop receives an IP address, subnet mask, gateway and DNS servers.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is DHCP** | Dynamic Host Configuration Protocol (DHCP) automatically supplies network configuration. |
| **Important limitation or related concept** | DHCP assigns configuration; DNS resolves names. |

## Common Mistakes

- DHCP assigns configuration; DNS resolves names.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is DHCP?
> level: Basic | type: Definition | exp: Fresher

Dynamic Host Configuration Protocol (DHCP) automatically supplies network configuration.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

A client requests a lease and a DHCP server offers configuration for a period.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

DHCP assigns configuration; DNS resolves names. For example, A new laptop receives an IP address, subnet mask, gateway and DNS servers.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: A client requests a lease and a DHCP server offers configuration for a period.
3. Describe why this example is useful: A new laptop receives an IP address, subnet mask, gateway and DNS servers.

## Summary

- Dynamic Host Configuration Protocol (DHCP) automatically supplies network configuration.
- DHCP assigns configuration; DNS resolves names.
