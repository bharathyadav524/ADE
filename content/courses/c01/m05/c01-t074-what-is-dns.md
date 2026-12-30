---
id: c01-t074
title: What is DNS?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- networking-fundamentals
- what-is-dns
objectives:
- Define what is dns in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t073
related:
- c01-t075
glossary:
- term: What is DNS
  definition: Domain Name System (DNS) translates domain names into records such as IP addresses.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is DNS?**

## Technical Definition

Domain Name System (DNS) translates domain names into records such as IP addresses.

## Detailed Explanation

A resolver checks cache, then queries DNS servers for the requested record.

**Important distinction:** DNS resolves names; it does not deliver the website content.

## Simple Explanation

Think about this example: A browser resolves example.com before opening a connection. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

A browser resolves example.com before opening a connection. Understanding the mechanism helps explain why the system behaves this way: A resolver checks cache, then queries DNS servers for the requested record.

## How It Works Internally

1. **Identify the system or input.** A browser resolves example.com before opening a connection.
2. **Understand the mechanism.** A resolver checks cache, then queries DNS servers for the requested record.
3. **Check the result and limitations.** DNS resolves names; it does not deliver the website content.

## Visual Explanation

This diagram shows how **What is DNS?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
sequenceDiagram
  participant B as Browser
  participant R as DNS resolver
  participant Root as Root server
  participant TLD as .com server
  participant A as Authoritative DNS
  B->>R: Where is example.com?
  R->>Root: example.com?
  Root-->>R: Ask .com server
  R->>TLD: example.com?
  TLD-->>R: Ask authoritative server
  R->>A: example.com?
  A-->>R: 93.184.216.34
  R-->>B: 93.184.216.34 (cached with TTL)
```

## Real-World Example

A browser resolves example.com before opening a connection.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is DNS** | Domain Name System (DNS) translates domain names into records such as IP addresses. |
| **Important limitation or related concept** | DNS resolves names; it does not deliver the website content. |

## Common Mistakes

- DNS resolves names; it does not deliver the website content.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is DNS?
> level: Basic | type: Definition | exp: Fresher

Domain Name System (DNS) translates domain names into records such as IP addresses.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

A resolver checks cache, then queries DNS servers for the requested record.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

DNS resolves names; it does not deliver the website content. For example, A browser resolves example.com before opening a connection.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: A resolver checks cache, then queries DNS servers for the requested record.
3. Describe why this example is useful: A browser resolves example.com before opening a connection.

## Summary

- Domain Name System (DNS) translates domain names into records such as IP addresses.
- DNS resolves names; it does not deliver the website content.
