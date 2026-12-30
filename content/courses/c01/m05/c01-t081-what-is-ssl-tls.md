---
id: c01-t081
title: What is SSL/TLS?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- networking-fundamentals
- what-is-ssl-tls
objectives:
- Define what is ssl/tls in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t080
related:
- c01-t082
glossary:
- term: What is SSL/TLS
  definition: TLS is a protocol that provides encryption, integrity and authentication for network connections;
    SSL is its obsolete predecessor.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is SSL/TLS?**

## Technical Definition

TLS is a protocol that provides encryption, integrity and authentication for network connections; SSL is its obsolete predecessor.

## Detailed Explanation

A handshake negotiates keys and verifies identity before protected application data flows.

**Important distinction:** Do not enable obsolete SSL versions for modern applications.

## Simple Explanation

Think about this example: An API client verifies the server certificate before sending a token. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

An API client verifies the server certificate before sending a token. Understanding the mechanism helps explain why the system behaves this way: A handshake negotiates keys and verifies identity before protected application data flows.

## How It Works Internally

1. **Identify the system or input.** An API client verifies the server certificate before sending a token.
2. **Understand the mechanism.** A handshake negotiates keys and verifies identity before protected application data flows.
3. **Check the result and limitations.** Do not enable obsolete SSL versions for modern applications.

## Visual Explanation

Concept map for **What is SSL/TLS?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Computer Science & Programming<br/>Foundations<br/>module: Networking Fundamentals"] --> T(["What is SSL/TLS?"])
  T --> D["What it is<br/>TLS is a protocol that provides<br/>encryption, integrity and<br/>authentication for network<br/>connections, SSL is its obsolete<br/>..."]
  T --> W["Why it matters<br/>An API client verifies the server<br/>certificate before sending a<br/>token."]
  D --> E["Real example<br/>An API client verifies the server<br/>certificate before sending a<br/>token."]
  D --> M["Watch out<br/>Do not enable obsolete SSL<br/>versions for modern applications."]
```

## Real-World Example

An API client verifies the server certificate before sending a token.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is SSL/TLS** | TLS is a protocol that provides encryption, integrity and authentication for network connections; SSL is its obsolete predecessor. |
| **Important limitation or related concept** | Do not enable obsolete SSL versions for modern applications. |

## Common Mistakes

- Do not enable obsolete SSL versions for modern applications.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is SSL/TLS?
> level: Basic | type: Definition | exp: Fresher

TLS is a protocol that provides encryption, integrity and authentication for network connections; SSL is its obsolete predecessor.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

A handshake negotiates keys and verifies identity before protected application data flows.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

Do not enable obsolete SSL versions for modern applications. For example, An API client verifies the server certificate before sending a token.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: A handshake negotiates keys and verifies identity before protected application data flows.
3. Describe why this example is useful: An API client verifies the server certificate before sending a token.

## Summary

- TLS is a protocol that provides encryption, integrity and authentication for network connections; SSL is its obsolete predecessor.
- Do not enable obsolete SSL versions for modern applications.
