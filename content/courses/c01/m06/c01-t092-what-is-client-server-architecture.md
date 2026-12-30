---
id: c01-t092
title: What is Client-Server Architecture?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- web-api-fundamentals
- what-is-client-server-architecture
objectives:
- Define what is client-server architecture in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t091
related:
- c01-t093
glossary:
- term: What is Client-Server Architecture
  definition: Client-server architecture separates a requester (client) from a provider (server).
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What is Client-Server Architecture?**

## Technical Definition

Client-server architecture separates a requester (client) from a provider (server).

## Detailed Explanation

The client sends a request; the server processes it and returns a response.

**Important distinction:** A client can also be another server, not only a browser.

## Simple Explanation

Think about this example: A browser asks an API for course progress. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

A browser asks an API for course progress. Understanding the mechanism helps explain why the system behaves this way: The client sends a request; the server processes it and returns a response.

## How It Works Internally

1. **Identify the system or input.** A browser asks an API for course progress.
2. **Understand the mechanism.** The client sends a request; the server processes it and returns a response.
3. **Check the result and limitations.** A client can also be another server, not only a browser.

## Visual Explanation

This diagram shows how **What is Client-Server Architecture?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  U["User"] --> FE["Frontend<br/>HTML, CSS, JS in browser"]
  FE -->|"HTTP / JSON"| BE["Backend API<br/>business logic, auth"]
  BE --> DB[("Database")]
  BE --> EXT["External services"]
```

## Real-World Example

A browser asks an API for course progress.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What is Client-Server Architecture** | Client-server architecture separates a requester (client) from a provider (server). |
| **Important limitation or related concept** | A client can also be another server, not only a browser. |

## Common Mistakes

- A client can also be another server, not only a browser.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What is Client-Server Architecture?
> level: Basic | type: Definition | exp: Fresher

Client-server architecture separates a requester (client) from a provider (server).

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

The client sends a request; the server processes it and returns a response.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

A client can also be another server, not only a browser. For example, A browser asks an API for course progress.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: The client sends a request; the server processes it and returns a response.
3. Describe why this example is useful: A browser asks an API for course progress.

## Summary

- Client-server architecture separates a requester (client) from a provider (server).
- A client can also be another server, not only a browser.
