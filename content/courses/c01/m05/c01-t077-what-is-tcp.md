---
id: c01-t077
title: What is TCP?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- networking-fundamentals
- what-is-tcp
objectives:
- Define what is tcp in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t076
related:
- c01-t078
glossary:
- term: What is TCP
  definition: Transmission Control Protocol (TCP) provides an ordered reliable byte stream between endpoints.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is TCP?**

## Technical Definition

Transmission Control Protocol (TCP) provides an ordered reliable byte stream between endpoints.

## Detailed Explanation

TCP establishes a connection, numbers bytes, acknowledges receipt and retransmits lost segments.

**Important distinction:** TCP does not encrypt data by itself.

## Simple Explanation

Think about this example: A browser uses TCP to fetch a webpage over HTTP/1.1. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

A browser uses TCP to fetch a webpage over HTTP/1.1. Understanding the mechanism helps explain why the system behaves this way: TCP establishes a connection, numbers bytes, acknowledges receipt and retransmits lost segments.

## How It Works Internally

1. **Identify the system or input.** A browser uses TCP to fetch a webpage over HTTP/1.1.
2. **Understand the mechanism.** TCP establishes a connection, numbers bytes, acknowledges receipt and retransmits lost segments.
3. **Check the result and limitations.** TCP does not encrypt data by itself.

## Visual Explanation

This diagram shows how **What is TCP?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
sequenceDiagram
  participant C as Client
  participant S as Server
  C->>S: SYN
  S-->>C: SYN-ACK
  C->>S: ACK (connection open)
  C->>S: Data segments
  S-->>C: ACK
  C->>S: FIN (close)
```

## Real-World Example

A browser uses TCP to fetch a webpage over HTTP/1.1.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is TCP** | Transmission Control Protocol (TCP) provides an ordered reliable byte stream between endpoints. |
| **Important limitation or related concept** | TCP does not encrypt data by itself. |

## Common Mistakes

- TCP does not encrypt data by itself.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is TCP?
> level: Basic | type: Definition | exp: Fresher

Transmission Control Protocol (TCP) provides an ordered reliable byte stream between endpoints.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

TCP establishes a connection, numbers bytes, acknowledges receipt and retransmits lost segments.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

TCP does not encrypt data by itself. For example, A browser uses TCP to fetch a webpage over HTTP/1.1.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: TCP establishes a connection, numbers bytes, acknowledges receipt and retransmits lost segments.
3. Describe why this example is useful: A browser uses TCP to fetch a webpage over HTTP/1.1.

## Summary

- Transmission Control Protocol (TCP) provides an ordered reliable byte stream between endpoints.
- TCP does not encrypt data by itself.
