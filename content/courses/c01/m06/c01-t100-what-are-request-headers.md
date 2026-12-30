---
id: c01-t100
title: What are Request Headers?
status: review
sample: false
difficulty: Intermediate
version: 0.9.1
updated: '2026-12-09'
tags:
- computer-science
- web-api-fundamentals
- what-are-request-headers
objectives:
- Define what are request headers in interview-ready language.
- Explain its internal behavior using a realistic scenario.
- Identify a limitation or common mistake.
prerequisites:
- c01-t099
related:
- c01-t101
glossary:
- term: What are Request Headers
  definition: Request headers carry metadata about a request.
changelog:
- version: 0.9.1
  date: '2026-12-09'
  note: Rewritten using topic-specific definition, mechanism and example; pending independent accuracy and presentation
    review.
---

## Interview Question

**What are Request Headers?**

## Technical Definition

Request headers carry metadata about a request.

## Detailed Explanation

The server parses headers to determine content format, authentication and caching behavior.

**Important distinction:** Sensitive headers should not be logged indiscriminately.

## Simple Explanation

Think about this example: Authorization: Bearer token conveys credentials; Content-Type describes a JSON body. The definition tells us what the concept means. The internal behavior above explains what the system actually does, and the distinction shows where beginners commonly get confused.

## Why It Matters

Authorization: Bearer token conveys credentials; Content-Type describes a JSON body. Understanding the mechanism helps explain why the system behaves this way: The server parses headers to determine content format, authentication and caching behavior.

## How It Works Internally

1. **Identify the system or input.** Authorization: Bearer token conveys credentials; Content-Type describes a JSON body.
2. **Understand the mechanism.** The server parses headers to determine content format, authentication and caching behavior.
3. **Check the result and limitations.** Sensitive headers should not be logged indiscriminately.

## Visual Explanation

Concept map for **What are Request Headers?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Computer Science & Programming<br/>Foundations<br/>module: Web & API Fundamentals"] --> T(["What are Request Headers?"])
  T --> D["What it is<br/>Request headers carry metadata<br/>about a request."]
  T --> W["Why it matters<br/>Authorization: Bearer token<br/>conveys credentials, Content-Type<br/>describes a JSON body."]
  D --> E["Real example<br/>Authorization: Bearer token<br/>conveys credentials, Content-Type<br/>describes a JSON body."]
  D --> M["Watch out<br/>Sensitive headers should not be<br/>logged indiscriminately."]
```

## Real-World Example

Authorization: Bearer token conveys credentials; Content-Type describes a JSON body.

## Comparisons

| Concept | Technical distinction |
|---|---|
| **What are Request Headers** | Request headers carry metadata about a request. |
| **Important limitation or related concept** | Sensitive headers should not be logged indiscriminately. |

## Common Mistakes

- Sensitive headers should not be logged indiscriminately.
- Do not confuse the definition with the implementation; explain the mechanism and a relevant example.

## Troubleshooting

If a system using this concept fails, first reproduce the problem and identify the actual input and output. Check the relevant configuration, permissions, data format or resource behavior described above. Collect error details and verify a single change before assuming the issue is fixed.

## Interview Questions

### Q: What are Request Headers?
> level: Basic | type: Definition | exp: Fresher

Request headers carry metadata about a request.

### Q: How does this concept work internally?
> level: Intermediate | type: Internal working | exp: 1–2 years

The server parses headers to determine content format, authentication and caching behavior.

### Q: What important distinction should an engineer remember?
> level: Advanced | type: Comparison | exp: 3–4 years

Sensitive headers should not be logged indiscriminately. For example, Authorization: Bearer token conveys credentials; Content-Type describes a JSON body.

## Practice

1. Explain the definition in two sentences.
2. Walk through the mechanism: The server parses headers to determine content format, authentication and caching behavior.
3. Describe why this example is useful: Authorization: Bearer token conveys credentials; Content-Type describes a JSON body.

## Summary

- Request headers carry metadata about a request.
- Sensitive headers should not be logged indiscriminately.
