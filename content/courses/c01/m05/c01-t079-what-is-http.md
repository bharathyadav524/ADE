---
id: c01-t079
title: What is HTTP?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- networking-fundamentals
- what-is-http
objectives:
- Define what is http in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t078
related:
- c01-t080
glossary:
- term: What is HTTP
  definition: Hypertext Transfer Protocol (HTTP) defines requests and responses for web resources and APIs.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is HTTP?**

## Technical Definition

Hypertext Transfer Protocol (HTTP) defines requests and responses for web resources and APIs.

## Detailed Explanation

A client sends method, target, headers and optional body; a server returns status, headers and body.

**Important distinction:** HTTP describes application messages, not the underlying network connection.

## Simple Explanation

Think about this example: A browser sends GET /products to a server. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

A browser sends GET /products to a server. Understanding the mechanism helps explain why the system behaves this way: A client sends method, target, headers and optional body; a server returns status, headers and body.

## How It Works Internally

1. **Identify the system or input.** A browser sends GET /products to a server.
2. **Understand the mechanism.** A client sends method, target, headers and optional body; a server returns status, headers and body.
3. **Check the result and limitations.** HTTP describes application messages, not the underlying network connection.

## Visual Explanation

This diagram shows how **What is HTTP?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

A browser sends GET /products to a server.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is HTTP** | Hypertext Transfer Protocol (HTTP) defines requests and responses for web resources and APIs. |
| **Important limitation or related concept** | HTTP describes application messages, not the underlying network connection. |

## Common Mistakes

- HTTP describes application messages, not the underlying network connection.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is HTTP?
> level: Basic | type: Definition | exp: Fresher

Hypertext Transfer Protocol (HTTP) defines requests and responses for web resources and APIs.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

A client sends method, target, headers and optional body; a server returns status, headers and body.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

HTTP describes application messages, not the underlying network connection. For example, A browser sends GET /products to a server.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: A client sends method, target, headers and optional body; a server returns status, headers and body.
3. Describe why this example is useful: A browser sends GET /products to a server.

## Summary

- Hypertext Transfer Protocol (HTTP) defines requests and responses for web resources and APIs.
- HTTP describes application messages, not the underlying network connection.
