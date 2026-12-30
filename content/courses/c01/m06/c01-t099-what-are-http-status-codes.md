---
id: c01-t099
title: What are HTTP Status Codes?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- web-api-fundamentals
- what-are-http-status-codes
objectives:
- Define what are http status codes in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t098
related:
- c01-t100
glossary:
- term: What are HTTP Status Codes
  definition: HTTP status codes categorize outcomes of requests.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What are HTTP Status Codes?**

## Technical Definition

HTTP status codes categorize outcomes of requests.

## Detailed Explanation

1xx informational, 2xx success, 3xx redirect, 4xx client error, 5xx server error.

**Important distinction:** 403 means forbidden, which differs from 401 unauthenticated.

## Simple Explanation

Think about this example: 404 means a resource was not found and 401 means authentication is required. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

404 means a resource was not found and 401 means authentication is required. Understanding the mechanism helps explain why the system behaves this way: 1xx informational, 2xx success, 3xx redirect, 4xx client error, 5xx server error.

## How It Works Internally

1. **Identify the system or input.** 404 means a resource was not found and 401 means authentication is required.
2. **Understand the mechanism.** 1xx informational, 2xx success, 3xx redirect, 4xx client error, 5xx server error.
3. **Check the result and limitations.** 403 means forbidden, which differs from 401 unauthenticated.

## Visual Explanation

This diagram shows how **What are HTTP Status Codes?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

404 means a resource was not found and 401 means authentication is required.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What are HTTP Status Codes** | HTTP status codes categorize outcomes of requests. |
| **Important limitation or related concept** | 403 means forbidden, which differs from 401 unauthenticated. |

## Common Mistakes

- 403 means forbidden, which differs from 401 unauthenticated.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What are HTTP Status Codes?
> level: Basic | type: Definition | exp: Fresher

HTTP status codes categorize outcomes of requests.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

1xx informational, 2xx success, 3xx redirect, 4xx client error, 5xx server error.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

403 means forbidden, which differs from 401 unauthenticated. For example, 404 means a resource was not found and 401 means authentication is required.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: 1xx informational, 2xx success, 3xx redirect, 4xx client error, 5xx server error.
3. Describe why this example is useful: 404 means a resource was not found and 401 means authentication is required.

## Summary

- HTTP status codes categorize outcomes of requests.
- 403 means forbidden, which differs from 401 unauthenticated.
