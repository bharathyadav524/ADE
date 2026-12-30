---
id: c01-t080
title: What is HTTPS?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- networking-fundamentals
- what-is-https
objectives:
- Define what is https in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t079
related:
- c01-t081
glossary:
- term: What is HTTPS
  definition: HTTPS is HTTP carried over a secure TLS connection.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is HTTPS?**

## Technical Definition

HTTPS is HTTP carried over a secure TLS connection.

## Detailed Explanation

TLS authenticates the server and encrypts HTTP data in transit.

**Important distinction:** HTTPS does not guarantee that the website itself is trustworthy.

## Simple Explanation

Think about this example: A browser displays a secure connection to a bank website. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

A browser displays a secure connection to a bank website. Understanding the mechanism helps explain why the system behaves this way: TLS authenticates the server and encrypts HTTP data in transit.

## How It Works Internally

1. **Identify the system or input.** A browser displays a secure connection to a bank website.
2. **Understand the mechanism.** TLS authenticates the server and encrypts HTTP data in transit.
3. **Check the result and limitations.** HTTPS does not guarantee that the website itself is trustworthy.

## Visual Explanation

This diagram shows how **What is HTTPS?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
sequenceDiagram
  participant C as Client (browser / app)
  participant S as Web server / API
  C->>S: GET /api/orders/42 HTTP/1.1<br/>Headers: Host, Authorization
  S->>S: Route, authenticate, run handler
  S-->>C: 200 OK + JSON body
  Note over C,S: HTTPS = same messages encrypted with TLS
```

## Real-World Example

A browser displays a secure connection to a bank website.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is HTTPS** | HTTPS is HTTP carried over a secure TLS connection. |
| **Important limitation or related concept** | HTTPS does not guarantee that the website itself is trustworthy. |

## Common Mistakes

- HTTPS does not guarantee that the website itself is trustworthy.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is HTTPS?
> level: Basic | type: Definition | exp: Fresher

HTTPS is HTTP carried over a secure TLS connection.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

TLS authenticates the server and encrypts HTTP data in transit.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

HTTPS does not guarantee that the website itself is trustworthy. For example, A browser displays a secure connection to a bank website.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: TLS authenticates the server and encrypts HTTP data in transit.
3. Describe why this example is useful: A browser displays a secure connection to a bank website.

## Summary

- HTTPS is HTTP carried over a secure TLS connection.
- HTTPS does not guarantee that the website itself is trustworthy.
