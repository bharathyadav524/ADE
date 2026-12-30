---
id: c01-t096
title: What is an HTTP Request?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- web-api-fundamentals
- what-is-an-http-request
objectives:
- Define what is an http request in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t095
related:
- c01-t097
glossary:
- term: What is an HTTP Request
  definition: An HTTP request is a message sent by a client asking a server to perform an operation.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is an HTTP Request?**

## Technical Definition

An HTTP request is a message sent by a client asking a server to perform an operation.

## Detailed Explanation

The request contains a method, target, headers and optional body.

**Important distinction:** GET requests should not be used to perform unsafe state changes.

## Simple Explanation

Think about this example: POST /tickets sends a JSON body to create a ticket. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

POST /tickets sends a JSON body to create a ticket. Understanding the mechanism helps explain why the system behaves this way: The request contains a method, target, headers and optional body.

## How It Works Internally

1. **Identify the system or input.** POST /tickets sends a JSON body to create a ticket.
2. **Understand the mechanism.** The request contains a method, target, headers and optional body.
3. **Check the result and limitations.** GET requests should not be used to perform unsafe state changes.

## Visual Explanation

This diagram shows how **What is an HTTP Request?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

POST /tickets sends a JSON body to create a ticket.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is an HTTP Request** | An HTTP request is a message sent by a client asking a server to perform an operation. |
| **Important limitation or related concept** | GET requests should not be used to perform unsafe state changes. |

## Common Mistakes

- GET requests should not be used to perform unsafe state changes.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is an HTTP Request?
> level: Basic | type: Definition | exp: Fresher

An HTTP request is a message sent by a client asking a server to perform an operation.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

The request contains a method, target, headers and optional body.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

GET requests should not be used to perform unsafe state changes. For example, POST /tickets sends a JSON body to create a ticket.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: The request contains a method, target, headers and optional body.
3. Describe why this example is useful: POST /tickets sends a JSON body to create a ticket.

## Summary

- An HTTP request is a message sent by a client asking a server to perform an operation.
- GET requests should not be used to perform unsafe state changes.
